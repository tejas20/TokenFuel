# TokenFuel and Claude Code Usage Monitor: Windows distribution

Inspected on 2026-10-07. This compares the published reference 2.18.1 and TokenFuel 0.2.0. The office's exact block has not been confirmed.

| Detail | Claude Code Usage Monitor | TokenFuel before this WinGet work | TokenFuel WinGet submission |
|---|---|---|---|
| Public WinGet package | `CodeZeno.ClaudeCodeUsageMonitor` is listed | No listing | `tejas20.TokenFuel`, PR #448125 pending acceptance |
| WinGet installation | Direct portable executable | Generated but unsubmitted NSIS manifest | Direct portable executable |
| Installer/launcher | WinGet copies and registers the app | Browser-run NSIS installer, or a PowerShell download/cache/launch script | WinGet copies and registers the app |
| UI/runtime | Rust with eframe/egui and native rendering | Tauri with React and Microsoft's WebView2 | Same app, with a declared WebView2 dependency |
| Embedded signing | The inspected 2.18.1 EXE has no certificate table | Office diagnostics report `NotSigned` | Same unsigned 0.2.0 executable |
| Launch command | `claude-code-usage-monitor` | Start menu or `Start-TokenFuel.cmd` | `tokenfuel` |

Sources: the [reference WinGet manifest](https://github.com/microsoft/winget-pkgs/blob/master/manifests/c/CodeZeno/ClaudeCodeUsageMonitor/2.18.1/CodeZeno.ClaudeCodeUsageMonitor.installer.yaml), [reference Cargo configuration](https://github.com/CodeZeno/Claude-Code-Usage-Monitor/blob/main/Cargo.toml), and [reference release workflow](https://github.com/CodeZeno/Claude-Code-Usage-Monitor/blob/main/.github/workflows/release.yml). The inspected reference executable's SHA-256 matched its WinGet manifest (`D18AE992AF130067B3878540A756AEF9B8B987525AF4E2B2E8C52812EA6C2D34`); the PE security directory offset and size were both zero. No signing step appears in the inspected release workflow. This does not establish the signature status of every historical version.

The observed installer dialog is a SmartScreen reputation warning. It is not itself evidence that antivirus detected malware. An unsigned browser download can have unknown reputation. WinGet's hash-verification and trusted-source metadata path differs: its source marks a matched installer from a trusted source as trusted and applies trusted-zone download metadata; other downloads undergo attachment/security checks. This provides a plausible explanation for a browser warning versus a successful WinGet installation, but does not prove the office's precise decision. See [WinGet's download implementation](https://github.com/microsoft/winget-cli/blob/master/src/AppInstallerCLICore/Workflows/DownloadFlow.cpp).

The command-line `Access is denied` is a separate launch refusal. The office report confirms the executable is readable, matches the official release, has no detected Internet-zone stream, and WebView2 is present. It does not identify a blocking AppLocker/App Control/antivirus rule. Policy may treat the download origin, binary hash, launch path, parent process, or reputation differently. These are hypotheses until a fresh launch error and policy/endpoint logs identify the cause. A native rewrite or a code-signing certificate should not be presented as a proven fix for this specific error.

The WinGet route deliberately changes distribution to match the reference's portable approach while preserving TokenFuel's app behavior. Code signing remains worthwhile for publisher identity and future direct downloads. It is not a prerequisite for portable WinGet packaging, and even signed new files may show SmartScreen reputation warnings. [Microsoft's signing/reputation guidance](https://learn.microsoft.com/en-us/windows/apps/package-and-deploy/smartscreen-reputation).
