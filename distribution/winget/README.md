# TokenFuel through WinGet

Status on 2026-10-16: [submission #448125](https://github.com/microsoft/winget-pkgs/pull/448125) is open and ready for review. All ten WinGet validation checks and the CLA check have passed, including security scanning and automated installation validation. One approving moderator review is still required. The public package is not available until Microsoft merges the submission and publishes its source index.

The checked-in `manifests/t/tejas20/TokenFuel/0.2.0/` set points to the official raw portable executable. Its SHA-256 is `719B93276A05809C866315CF04FB33B2A43E6FB61466516354EF48C75D4CEC1A`, matching the executable inside the original published 0.2.0 ZIP and the office diagnostic report. Existing installer/ZIP assets were not replaced. The executable is unsigned.

Each release uses the stable asset filename `TokenFuel.exe` under its version-specific URL. This keeps the installed filename stable across upgrades, including for Windows startup entries. The account owner's CLA agreement has been accepted; no further author action or requested code changes are currently recorded.

After public availability:

```powershell
winget install --id tejas20.TokenFuel --exact --source winget --scope user
tokenfuel
winget upgrade --id tejas20.TokenFuel --exact --source winget
winget uninstall --id tejas20.TokenFuel --exact
```

WinGet installs and registers the executable, adds the command alias, and manages upgrades/uninstallation. It does not run TokenFuel's NSIS installer or PowerShell launcher. `Microsoft.EdgeWebView2Runtime` is declared as a dependency. The app retains its existing application settings/credential storage; removing the executable does not mean removing provider credentials or settings. Quit TokenFuel before upgrades/uninstallation. An existing NSIS installation is separate; avoid keeping multiple app copies when switching distribution.

For development testing, validate the directory with `winget validate --manifest .\distribution\winget\manifests\t\tejas20\TokenFuel\0.2.0`. A local install uses `winget install --manifest <directory> --scope user`, but requires administrator-enabled `LocalManifestFiles`. Local installation/upgrade/uninstall and office-policy testing remain unverified; Microsoft's automated installation validation has passed. Do not change managed-office policy to enable local testing; use the public package after acceptance or an approved test machine.

Packaging generates future manifests from the final portable EXE. See [release instructions](../../docs/releasing.md#windows-signing-and-winget). Keep the existing submission's version and hashes immutable; use a new version when bytes change. Signing future releases improves publisher identity but does not guarantee acceptance by an office security policy.
