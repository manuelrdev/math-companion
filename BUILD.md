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

Without a signing key, the Updates button finds new versions and opens the download page. To let the app download and install them itself, set up a key once:

1. Create the key. It asks for a password.

   ```bash
   npx tauri signer generate -w ~/.tauri/math-companion.key
   ```

2. Give the private key and its password to GitHub:

   ```bash
   gh secret set TAURI_SIGNING_PRIVATE_KEY < ~/.tauri/math-companion.key
   ```

   ```bash
   gh secret set TAURI_SIGNING_PRIVATE_KEY_PASSWORD
   ```

3. Put the contents of `~/.tauri/math-companion.key.pub` in `src-tauri/tauri.conf.json`, as `plugins.updater.pubkey`. This half is public.
4. Release a version. Students install that one by hand; every later one can install itself.

**Keep a backup of the private key and its password.** Installed apps accept only updates signed with it. If you lose it, everyone has to download the next version by hand. Never commit it.

This key only proves that an update comes from you. It does not remove the warning macOS and Windows show the first time the app is opened; that takes a paid developer certificate.
