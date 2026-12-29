<div align="center">

# Math Companion

**Learn Algebra, Trigonometry, Calculus 1 and Electronics by moving things.**

[![Download for macOS, Windows or Linux](https://img.shields.io/badge/Download-macOS%20%C2%B7%20Windows%20%C2%B7%20Linux-087AAE?style=for-the-badge)](https://github.com/manuelrdev/math-companion/releases/latest)

[![Latest release](https://img.shields.io/github/v/release/manuelrdev/math-companion?style=flat-square&label=Release&color=FDC504)](https://github.com/manuelrdev/math-companion/releases/latest)
[![MIT license](https://img.shields.io/badge/License-MIT-109E79?style=flat-square)](LICENSE)

<img src="docs/screenshots/04-visual-lab.png" alt="A lesson: an interactive graph next to its formula, with matching colors" width="100%" />

</div>

Math Companion is a free desktop app with 318 lessons: 107 in mathematics and 211 in electronics. Every one opens with a picture you can drag, linked term by term to its formula. Then come the explanation, worked examples, practice with hints, and a test that tells you what to study next.

It works offline, and your progress stays on your computer.

New to calculus? The **Pre-Calculus Path** picks the 35 algebra and trigonometry lessons that Calculus 1 uses, says why each one matters, and ends with a readiness test.

Heading for a Logic Circuits class, or a job with microcontrollers? The **Electronics side** goes from Ohm's law to interrupts and serial buses, with two paths of its own.

## Tour

### Mathematics

| Welcome | Home |
| :---: | :---: |
| ![Welcome screen](docs/screenshots/01-welcome.png) | ![Home screen](docs/screenshots/02-dashboard.png) |
| Choose a subject, a theme and your books folder | Your next lesson, reviews that are due, and your progress |

<img src="docs/screenshots/03-precalc-path.png" alt="The Pre-Calculus Path with progress, the next lesson and the first milestone" width="100%" />

The Pre-Calculus Path: four milestones and a readiness test.

| Study guide | Practice |
| :---: | :---: |
| ![Study guide](docs/screenshots/05-step-guide.png) | ![Practice with keypad and scratchpad](docs/screenshots/06-practice-scratchpad.png) |
| How to study, type math, and read the colors | 13 problems per lesson, with a keypad and a scratchpad |

| Draw your answer | Graph Sketchpad, in the light theme |
| :---: | :---: |
| ![An interval drawn on a number line](docs/screenshots/26-draw-on-number-line.png) | ![A parabola drawn by hand](docs/screenshots/27-graph-sketchpad.png) |
| Draw on the picture, then reveal the steps to compare | A page for drawings in every practice problem |

| Studio, in the light theme | Updates |
| :---: | :---: |
| ![Studio](docs/screenshots/07-studio-light.png) | ![Updates dialog with an example release](docs/screenshots/08-github-updater.png) |
| Explore with your own functions | Find new versions (this one is an example) |

### Electronics

<img src="docs/screenshots/17-electronics-dashboard.png" alt="The electronics dashboard with two paths, the studio and all units" width="100%" />

Five subjects, the Logic Circuits Prep Path with a readiness exam, and the Embedded Engineer Roadmap.

| Circuits | Transistor curves |
| :---: | :---: |
| ![A DC circuit with live values](docs/screenshots/18-dc-schematic-lab.png) | ![Transistor curves with a load line](docs/screenshots/19-bjt-load-line.png) |
| Change a part and see currents, voltages and power | Drag the Q-point along the load line |

| K-maps | Registers in C |
| :---: | :---: |
| ![A K-map with its groups](docs/screenshots/20-kmap-workbench.png) | ![A bit operation on a register](docs/screenshots/21-c-registers.png) |
| Find the shortest expression from a picture | Set, clear, toggle and read bits, step by step |

| Logic analyzer | Inside an ADC |
| :---: | :---: |
| ![UART, SPI and I2C frames with decoded bytes](docs/screenshots/22-logic-analyzer.png) | ![A converter finds a voltage bit by bit](docs/screenshots/23-adc-lab.png) |
| Read bytes from the signals on a bus | Four questions find the number |

| AM and its spectrum | Phase-locked loop |
| :---: | :---: |
| ![A modulated wave above its spectrum](docs/screenshots/24-am-spectrum.png) | ![An oscillator locks to its input](docs/screenshots/25-pll-lock.png) |
| Two new frequencies that nobody sent | Drag the input and watch the oscillator chase it |

## What it does

- **Pre-Calculus Path:** 35 lessons in order, then a 20-problem readiness test. At 85% you are ready for Calculus 1; below that, it lists the lessons to repeat.
- **Logic Circuits Prep Path:** 56 electronics lessons in five milestones, then a 20-problem readiness exam.
- **Electronics Studio:** circuits, an oscilloscope, device curves, logic and registers to experiment with.
- **Rules you can trust:** every lesson states what must hold, what follows, and how to attack a problem, in the careful spirit of Spivak and in our own words.
- **Five stages:** see it, understand it, worked examples, practice, and a unit test.
- **Pictures built for this app:** drag points, move sliders, play, step and zoom. Each color has its own meaning, and most have their own point shape or line pattern too.
- **Answers judged by meaning:** any equivalent form counts, unless the problem asks for one, such as "factored". Electronics answers can have prefixes and units (`4.7 kΩ`), or be phasors, Boolean expressions, hexadecimal numbers and C code.
- **New versions of most problems**, with hints and full solutions.
- **Tests without notes**, followed by a study plan that covers only what you missed.
- **Spiral review:** about 15 minutes of older skills, at growing intervals.
- **Your textbooks:** choose the folder with your own PDFs, and lessons open the page they cite.
- **Jump to any lesson** with `Ctrl` or `⌘` + `K`.

| Course | Contents | Lessons |
| :--- | :--- | :---: |
| **Pre-Calculus Path** | Algebra for limits and derivatives · Functions, graphs and asymptotes · Exponentials, logarithms and partial fractions · Trigonometry for calculus · Readiness test | 35, shared with Algebra and Trigonometry |
| **Algebra** | Foundations, exponents and polynomials · Equations, inequalities and coordinate geometry · Functions, graphs and transformations · Polynomial and rational functions · Exponential and logarithmic functions · Systems, matrices and conic sections | 37 |
| **Trigonometry** | Angles, radians and right triangles · The unit circle and six functions · Graphs and inverse functions · Identities and equations · Oblique triangles, polar form and vectors | 24 |
| **Calculus 1** | Limits and continuity · The derivative and its rules · Advanced differentiation · Applications of derivatives · Integration and the Fundamental Theorem · Applications of integration · Transcendental functions and differential equations | 46 |
| **DC Circuits** | Ohm's law, power and schematics · Series, parallel and dividers · Network methods · Capacitors and RC timing · Inductors, RL timing and magnetic circuits | 31 |
| **AC Circuits** | Sine waves, phasors and reactance · Impedance and admittance · Network methods · Power, resonance and filters · Transformers and pulses | 28 |
| **Electronic Devices** | Diodes · Rectifiers and Zeners · Bipolar transistors · Amplifiers · MOSFETs and CMOS · Op-amps, filters and regulators · Power amplifiers and heat · Frequency response · Thyristors · Special-purpose ICs · Oscillators and timers · Communication circuits | 83 |
| **Logic Circuits** | Number systems · Gates and K-maps · Adders and multiplexers · Flip-flops, counters and timing · State machines, memory and Verilog | 34 |
| **Embedded C** | C for small machines · Bits, registers and GPIO · Interrupts, timers and protocols · Memory, bus signals and bring-up | 25 |

## Which books it follows

| Course | Book | Chapters |
| :--- | :--- | :--- |
| Algebra and Trigonometry | OpenStax, Algebra and Trigonometry 2e | 1–12, the topics listed above |
| Calculus 1 | Thomas’ Calculus, 15th edition (Early Transcendentals and the regular edition) | 1–7; chapter 1 as review |
| Careful reasoning | Spivak, Calculus | Suggested reading |
| DC and AC Circuits | Boylestad, Introductory Circuit Analysis | Main order of topics |
| Electronic Devices | Floyd, Electronic Devices | Main order of topics |
| Logic Circuits | Tocci, Digital Systems; Harris & Harris, Digital Design and Computer Architecture (RISC-V); Mano, Digital Design | Main order of topics |
| Embedded C | Deitel, C How to Program; White, Making Embedded Systems | Main order of topics |
| Practice with real parts | Twomey, Scherz & Monk, Platt (three books), Gibilisco | Suggested reading |

Access for free at openstax.org — Algebra and Trigonometry 2e, OpenStax, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

The explanations and problems are original. For all other books, lessons only name the section and page to read in your own copy.

## Install

Download the installer for your system from the [latest release](https://github.com/manuelrdev/math-companion/releases/latest): `.dmg` for macOS, `.exe` or `.msi` for Windows, `.AppImage` or `.deb` for Linux.

The app has no paid developer signature, so macOS and Windows warn you the first time you open it. On macOS, try to open it once, then go to **System Settings → Privacy & Security** and choose **Open Anyway**.

**Textbooks are not included.** Everything except the page links works without them.

**When it uses the internet:** to look for a new version on GitHub when it starts, which you can turn off in Settings, and to open video lectures in your browser. It never sends your progress or notes anywhere.

## Help and ideas

Found a problem, or want to suggest something? [Open an issue](https://github.com/manuelrdev/math-companion/issues).

What changed in each version is in the [changelog](CHANGELOG.md).

## License

[MIT](LICENSE). The textbooks and lectures that the lessons cite belong to their owners and are not part of this project.
