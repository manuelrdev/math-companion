# Math Companion

A desktop app for learning Algebra, Trigonometry and Calculus 1 by moving things. It works offline on macOS, Windows and Linux.

There are 17 units. Every lesson has the same five stages:

1. **See it:** an interactive picture, linked term by term to its formula
2. **Understand it:** the idea step by step, with common mistakes
3. **Worked examples:** basic, intermediate and exam level, each drawn as it is solved
4. **Practice:** 13 problems with hints and full solutions, plus new variants of most of them
5. **Unit test:** mixed problems, with a report on what to study next

The app also schedules a daily 15-minute review, shows your progress, and keeps your notes. You can export everything to one file and import it on another computer.

## Install

Download the installer for your system from the [latest release](https://github.com/manuelrdev/math-companion/releases/latest). They do not carry a paid developer signature, so macOS and Windows warn you the first time you open the app. On macOS, try to open it once, then go to System Settings, Privacy & Security, and choose Open Anyway.

## Textbooks

Lessons cite pages in textbooks, which are **not included**. If you own the PDFs, choose their folder in Settings and the app opens the cited page directly. Everything else works without them. The video links need an internet connection.

## Keyboard

| Key | Action |
|---|---|
| `Space` | Play or pause |
| `←` `→` | Previous or next step |
| `H` | Next hint |

## Develop

You need Node 24, a current stable Rust, and the [Tauri prerequisites](https://v2.tauri.app/start/prerequisites/).

```bash
npm ci
npm run tauri dev
```

```bash
npm run lint && npm test && npm run build && npx playwright install webkit && npm run e2e
```

```bash
cd src-tauri && cargo test && cargo clippy --all-targets -- -D warnings
```

[Interface guide](docs/GUI.md) shows every screen and the code behind it, [architecture](docs/ARCHITECTURE.md) explains how the app is built, [unit specs](docs/specs) list what each lesson teaches, and [project state](docs/PROJECT_STATE.md) records what has been checked.

To publish installers, push a tag such as `v0.1.0`. The workflow attaches them to a draft release.

## License

[MIT](LICENSE). The textbooks and lectures that the lessons cite belong to their owners and are not part of this project.
