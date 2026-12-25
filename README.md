<div align="center">

# Math Companion

**Learn Algebra, Trigonometry and Calculus 1 by moving things.**

[![Download for macOS, Windows or Linux](https://img.shields.io/badge/Download-macOS%20%C2%B7%20Windows%20%C2%B7%20Linux-087AAE?style=for-the-badge)](https://github.com/manuelrdev/math-companion/releases/latest)

[![Latest release](https://img.shields.io/github/v/release/manuelrdev/math-companion?style=flat-square&label=Release&color=FDC504)](https://github.com/manuelrdev/math-companion/releases/latest)
[![CI](https://img.shields.io/github/actions/workflow/status/manuelrdev/math-companion/ci.yml?branch=main&style=flat-square&label=Tests)](https://github.com/manuelrdev/math-companion/actions/workflows/ci.yml)
[![MIT license](https://img.shields.io/badge/License-MIT-109E79?style=flat-square)](LICENSE)

<img src="docs/screenshots/03-visual-lab.png" alt="A lesson: an interactive graph next to its formula, with matching colors" width="100%" />

</div>

Math Companion is a free desktop app with 96 lessons. Every one opens with a picture you can drag, linked term by term to its formula. Then come the explanation, worked examples, practice with hints, and a test that tells you what to study next.

It works offline, and your progress stays on your computer.

## Tour

| Welcome | Home |
| :---: | :---: |
| ![Welcome screen](docs/screenshots/01-welcome.png) | ![Home screen](docs/screenshots/02-dashboard.png) |
| Choose a subject, a theme and your books folder | Your next lesson, reviews that are due, and your progress |

| Study guide | Practice |
| :---: | :---: |
| ![Study guide](docs/screenshots/04-step-guide.png) | ![Practice with keypad and scratchpad](docs/screenshots/05-practice-scratchpad.png) |
| How to study, type math, and read the colors | 13 problems per lesson, with a keypad and a scratchpad |

| Studio, in the light theme | Updates |
| :---: | :---: |
| ![Studio](docs/screenshots/06-studio-light.png) | ![Updates dialog with an example release](docs/screenshots/07-github-updater.png) |
| Explore with your own functions | Find new versions (this one is an example) |

## What it does

- **Five stages:** see it, understand it, worked examples, practice, and a unit test.
- **Pictures built for this app:** drag points, move sliders, play, step and zoom. Each color has its own meaning, and most have their own point shape or line pattern too.
- **Answers judged by meaning:** any equivalent form counts, unless the problem asks for one, such as "factored".
- **New versions of most problems**, with hints and full solutions.
- **Tests without notes**, followed by a study plan that covers only what you missed.
- **Spiral review:** about 15 minutes of older skills, at growing intervals.
- **Your textbooks:** choose the folder with your own PDFs, and lessons open the page they cite.
- **Jump to any lesson** with `Ctrl` or `⌘` + `K`.

| Subject | Units | Lessons |
| :--- | :--- | :---: |
| **Algebra** | Foundations, exponents and polynomials · Equations, inequalities and coordinate geometry · Functions, graphs and transformations · Polynomial and rational functions · Exponential and logarithmic functions · Systems, matrices and conic sections | 37 |
| **Trigonometry** | Angles, radians and right triangles · The unit circle and six functions · Graphs and inverse functions · Identities and equations · Oblique triangles, polar form and vectors | 24 |
| **Calculus 1** | Limits and continuity · The derivative and its rules · Advanced differentiation · Applications of derivatives · Integration and the Fundamental Theorem · Applications of integration | 35 |

## Install

Download the installer for your system from the [latest release](https://github.com/manuelrdev/math-companion/releases/latest): `.dmg` for macOS, `.exe` or `.msi` for Windows, `.AppImage` or `.deb` for Linux.

The app has no paid developer signature, so macOS and Windows warn you the first time you open it. On macOS, try to open it once, then go to **System Settings → Privacy & Security** and choose **Open Anyway**.

**Textbooks are not included.** Everything except the page links works without them.

**When it uses the internet:** to look for a new version on GitHub when it starts, which you can turn off in Settings, and to open video lectures in your browser. It never sends your progress or notes anywhere.

## Develop

You need Node 24, a current stable Rust, and the [Tauri prerequisites](https://v2.tauri.app/start/prerequisites/).

```bash
git clone https://github.com/manuelrdev/math-companion.git
cd math-companion
npm ci
npm run tauri dev
```

| Check | Command |
|---|---|
| Types and code rules | `npm run typecheck && npm run lint` |
| Math, lessons and screens | `npm test` |
| In a real browser engine | `npx playwright install webkit`, then `npm run build && npm run e2e` |
| Rust | `cd src-tauri && cargo test && cargo clippy --all-targets -- -D warnings` |
| Retake the screenshots | `npm run build && npm run screenshots` |

- [Building and releasing](BUILD.md)
- [Changelog](CHANGELOG.md)
- [Every screen and the code behind it](docs/GUI.md)
- [How the app is built](docs/ARCHITECTURE.md)
- [What each lesson teaches](docs/specs)

## License

[MIT](LICENSE). The textbooks and lectures that the lessons cite belong to their owners and are not part of this project.
