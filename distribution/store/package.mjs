// Run from the project root. Identity values come from Partner Center.
import {
  copyFileSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  writeFileSync,
} from "node:fs";
import { execFileSync } from "node:child_process";
import { join } from "node:path";

const [exe, name, publisher, display, mode] = process.argv.slice(2);
if (
  !exe ||
  !/^[a-zA-Z0-9.-]{3,50}$/.test(name ?? "") ||
  !publisher?.startsWith("CN=") ||
  !display?.trim() ||
  (mode && mode !== "--stage")
) {
  throw Error(
    "Usage: node distribution/store/package.mjs <exe> <Identity.Name> <Identity.Publisher> <PublisherDisplayName> [--stage]",
  );
}
const binary = readFileSync(exe);
const pe = binary.readUInt32LE(0x3c);
if (
  binary.toString("ascii", 0, 2) !== "MZ" ||
  binary.readUInt32LE(pe) !== 0x4550 ||
  binary.readUInt16LE(pe + 4) !== 0x8664
) {
  throw Error("Expected a Windows x64 executable");
}
const version =
  JSON.parse(readFileSync("src-tauri/tauri.conf.json", "utf8")).version + ".0";
if (
  !/^\d+\.\d+\.\d+\.0$/.test(version) ||
  version.split(".").some((n) => Number(n) > 65535)
)
  throw Error("Invalid Store version");
const xml = (value) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const output = "artifacts/store";
mkdirSync(output, { recursive: true });
const stage = mkdtempSync(join(output, "stage-"));
mkdirSync(join(stage, "Assets"));
for (const file of [
  "StoreLogo.png",
  "Square44x44Logo.png",
  "Square150x150Logo.png",
]) {
  copyFileSync(join("src-tauri/icons", file), join(stage, "Assets", file));
}
for (const file of ["LICENSE", "THIRD_PARTY_NOTICES.md"])
  copyFileSync(file, join(stage, file));
copyFileSync(exe, join(stage, "TokenFuel.exe"));
writeFileSync(
  join(stage, "AppxManifest.xml"),
  String.raw`<?xml version="1.0" encoding="utf-8"?>
<Package xmlns="http://schemas.microsoft.com/appx/manifest/foundation/windows10"
 xmlns:uap="http://schemas.microsoft.com/appx/manifest/uap/windows10"
 xmlns:rescap="http://schemas.microsoft.com/appx/manifest/foundation/windows10/restrictedcapabilities"
 IgnorableNamespaces="uap rescap">
 <Identity Name="${name}" Publisher="${xml(publisher)}" Version="${version}" ProcessorArchitecture="x64"/>
 <Properties>
  <DisplayName>TokenFuel</DisplayName>
  <PublisherDisplayName>${xml(display)}</PublisherDisplayName>
  <Logo>Assets\StoreLogo.png</Logo>
 </Properties>
 <Dependencies><TargetDeviceFamily Name="Windows.Desktop" MinVersion="10.0.19041.0" MaxVersionTested="10.0.26100.0"/></Dependencies>
 <Resources><Resource Language="en-us"/></Resources>
 <Applications>
  <Application Id="TokenFuel" Executable="TokenFuel.exe" EntryPoint="Windows.FullTrustApplication">
   <uap:VisualElements DisplayName="TokenFuel" Description="Track remaining AI subscription allowances" BackgroundColor="transparent"
    Square150x150Logo="Assets\Square150x150Logo.png" Square44x44Logo="Assets\Square44x44Logo.png"/>
  </Application>
 </Applications>
 <Capabilities><rescap:Capability Name="runFullTrust"/></Capabilities>
</Package>`,
);
console.log(stage);
if (!mode)
  execFileSync(
    "makeappx.exe",
    [
      "pack",
      "/d",
      stage,
      "/p",
      join(output, `TokenFuel_${version}_x64.msix`),
      "/o",
    ],
    { stdio: "inherit" },
  );
