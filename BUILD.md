# Building and releasing

You need Node 24, a current stable Rust, and the [Tauri prerequisites](https://v2.tauri.app/start/prerequisites/) for your system. Then:

```bash
npm ci
npm run tauri dev
```

## Installers

Each system builds its own. The files end up in `src-tauri/target/release/bundle/`.

| System | Before the first build | Command |
|---|---|---|
| macOS | `xcode-select --install` | `CI=true npm run tauri build -- --bundles app,dmg` |
| Linux | `sudo apt-get install libwebkit2gtk-4.1-dev libappindicator3-dev librsvg2-dev patchelf` | `npm run tauri build -- --bundles appimage,deb` |
| Windows | Microsoft C++ Build Tools | `npm run tauri build -- --bundles msi,nsis` |

On macOS, `CI=true` skips a step that asks for permission to control Finder.

## Releasing a version

1. Set the version in `package.json` (`npm version 0.3.0 --no-git-tag-version`) and in `src-tauri/Cargo.toml`. Tauri reads it from `package.json`.
2. Describe it in `CHANGELOG.md`. That section becomes the release notes.
3. Commit, then push a tag:

```bash
git tag v0.3.0 && git push origin main v0.3.0
```

The [Release workflow](.github/workflows/release.yml) runs every test, builds all installers, and **publishes them as soon as everything passes**.

## Updates that install themselves

Release builds are signed with a private key. Installed apps have the public half and accept only updates signed with that key.

| Part | Where it is |
|---|---|
| Private key | `~/.tauri/math-companion.key` on the maintainer's computer, and the GitHub secret `TAURI_SIGNING_PRIVATE_KEY` |
| Public key | `plugins.updater.pubkey` in `src-tauri/tauri.conf.json` |

- **Keep a backup of the private key.** If you lose it, everyone has to download the next version by hand. Never commit it. It has no password, so treat the file itself as the secret.
- Versions up to 0.2.0 have no public key. They open the download page, so students install 0.3.0 by hand once. Every later version can install itself.
- Builds without a version tag never use the real key. They sign with a key that is thrown away, to test signing on macOS, Windows and Linux.
- In a fork, make your own key with `npx tauri signer generate -w ~/.tauri/math-companion.key --ci`, store it with `gh secret set TAURI_SIGNING_PRIVATE_KEY < ~/.tauri/math-companion.key`, and put the contents of the `.pub` file in `tauri.conf.json`.

This key only proves that an update comes from you. It does not remove the warning macOS and Windows show the first time the app is opened; that takes a paid developer certificate.
