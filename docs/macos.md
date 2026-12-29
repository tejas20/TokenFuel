# TokenFuel for macOS

The Apple Silicon preview runs the same React widget and Rust quota engine as Windows. It is a floating desktop app with a menu bar icon. Use that icon to show or hide the window, refresh readings or quit. Settings includes Open at login. This build uses Tauri's macOS private API for window transparency and targets direct distribution. A WidgetKit extension or iOS app would require separate work.

## Local build

Use the Xcode Command Line Tools, Node 24 (also tested locally with 23.10), pnpm 11.19.0 and rustup. The repository pins Rust 1.99.0.

```sh
pnpm install --frozen-lockfile
pnpm test
pnpm build
cargo test --workspace --locked
pnpm tauri build --bundles app
open target/release/bundle/macos/TokenFuel.app
```

Move the app to Applications before enabling Open at login so the path stays stable. Settings and cached readings live under `~/Library/Application Support/com.tejas20.tokenfuel`. Saved account secrets use Keychain.

## Connections and release checks

The app automatically enables supported local sources it detects. Review Settings after first launch. For Codex, discovery checks the bundled ChatGPT and Codex CLIs, Homebrew, PATH and ~/.local/bin. Set an absolute path to a working executable named codex to override discovery. Cursor uses the read-only SQLite adapter under Library/Application Support. File and environment sources require their corresponding credentials. Finder launches may not inherit shell variables.

Windows Credential Manager discovery does not transfer to the Mac. For GitHub Copilot use the account secret field or a supported local file. Claude Code installations with Keychain-only sessions need an alternative such as isolated browser capture or a manual snapshot. Browser sign-in and live provider behavior need account-specific testing.

Before a public release, test login, multiple displays, notifications, Keychain persistence, restarts and upgrades on a clean Mac. Sign with Developer ID Application, notarize and staple the app, verify Gatekeeper acceptance and publish checksums. Local ad-hoc builds have no Apple developer identity.
