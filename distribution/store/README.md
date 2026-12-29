# Microsoft Store packaging

TokenFuel uses a full-trust x64 desktop process to run the installed Codex CLI, read selected local provider state and maintain its tray widget. Review these access patterns and explain the need for `runFullTrust` to certification reviewers. The current unsigned NSIS download does not meet [EXE submission requirements](https://learn.microsoft.com/en-us/windows/apps/publish/publish-your-app/msi/app-package-requirements). [Store signing for MSIX](https://learn.microsoft.com/en-us/windows/apps/publish/publish-your-app/supported-languages?pivots=store-installer-msix) avoids a separate public signing certificate for this channel.

1. In [Partner Center](https://partner.microsoft.com/dashboard/windows/overview), reserve TokenFuel as an MSIX product. Copy Identity Name, Publisher and Publisher Display Name from Product identity. If the reserved title differs, adjust both display names in package.mjs.
2. On Windows x64 with the Windows SDK and MakeAppx on PATH, run the following in a Developer PowerShell from the repository root. Replace all three sample identity values. The final version component stays zero. Increase the app version for every subsequent submission.

```powershell
pnpm install --frozen-lockfile
pnpm tauri build --no-bundle
node distribution/store/package.mjs target/release/tokenfuel.exe 'Example.TokenFuel' 'CN=Example' 'Example Publisher'
```

The unsigned MSIX goes in artifacts/store. For a layout-only check on another OS, supply a Windows executable and append `--stage`. Never submit a test identity.

3. Sign a separate test copy with a matching trusted development certificate. Run Windows App Certification Kit, then test install, upgrade, uninstall, WebView2 availability, local provider discovery, tray, alerts and startup under package identity. This layout assumes WebView2 is installed. Resolve missing-runtime and packaged startup behavior before release.
4. Prepare screenshots with fictional readings, support and privacy URLs, a description of what usage data is cached and which providers receive requests, age rating and certification notes. Include manual snapshot steps so reviewers can test without real credentials. Review permissions and listing details before submitting the production MSIX.

Suggested short description — See remaining AI subscription allowances, reset times and low-balance alerts in a compact desktop widget.
