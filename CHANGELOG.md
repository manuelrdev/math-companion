# Changelog

## 0.6.0 (2026-12-28)

**New**

- **Exact work in your books.** Every section in the References drawer now shows its pages, examples and exercises, such as "Exercises 1–68, p. 21". Click a number and your own copy opens on that page. The numbers were read from the books, for all 51 units.
- **Books beside your practice.** Practice and worked examples list the exercises to do in your textbooks. Solutions, reviews and the study plan after a test link them too. While the notes are locked, they stay hidden until you see the solution.
- **Tidier home screens.** Your next step comes first, then every subject in its own card with numbered units. Electronics now has a Continue card.

**Fixed**

- The lesson about AM detectors draws its curve with far fewer points, so its steps respond faster.

## 0.5.0 (2026-12-28)

**New**

- **Draw on the picture.** Every worked example has a pen, a line, points, holes and an eraser. Draw your answer, then reveal the steps on top of it. Marks stay on their values when you zoom.
- **Number lines.** Problems about intervals show one clean number line, without a vertical axis.
- **Graph Sketchpad** in Practice, next to the notes: a grid, a number line or a blank page.

**Fixed**

- The text of a worked example stands above its picture, also when both side panels are open.
- Math: every worked example shows its problem before the first step, such as the given curves, numbers or figure. 26 of them started with an empty grid.
- Math: points, handles and slope triangles no longer leave the picture in 11 animations and one example, and every colored term in a formula lights up its part of the picture.
- Electronics: every worked example shows its problem before the first step, such as the given circuit, wave or table. 34 of them started empty or with only a caption.
- Electronics: about 140 worked examples no longer show a result before you ask for it. A `?` or an empty box marks what to find.
- Electronics: labels and curves no longer leave the picture, and every colored term in a formula lights up its part of the picture.

## 0.4.0 (2026-12-26)

**New**

- **Electronics side.** A switch in the top bar changes between Math and Electronics. Electronics has its own dashboard and sidebar with 5 subjects, 33 units and 211 lessons. They follow the order of 13 textbooks and open the right pages in your own copies.
  - **DC Circuits**, 31 lessons: Ohm's law and color codes, dividers and ladders, multimeters, mesh and nodal analysis, Thévenin, bridges, capacitors and inductors over time, magnetic circuits.
  - **AC Circuits**, 28 lessons: phasors, impedance, AC networks, power factor, resonance, filters, coupled coils, real transformers, pulses and RC circuits with square waves.
  - **Electronic Devices**, 83 lessons, with a topic for every chapter of Floyd's book: diodes, rectifiers, transistors, amplifiers, MOSFETs, CMOS, op-amps and regulators, power amplifiers and heat sinks, Bode plots and frequency response, SCRs, triacs and dimmers, instrumentation amplifiers, oscillators and the 555, AM, FM, phase-locked loops and fiber optics.
  - **Logic Circuits**, 44 lessons: number systems, gates and K-maps, adders, multipliers and multiplexers, flip-flops and counters, state machines, memory, Verilog and a small processor, data sheets, clocks and converters, FPGAs, testbenches and program traces.
  - **Embedded C**, 25 lessons: types, pointers and structs, masks and registers, pins, state machines, interrupts and their priorities, timers, PWM, converters, serial buses, robust code, heap and function pointers, fixed-point numbers, low power and the first start of a board.
- Electronics lessons show a real part with its limits and how it fails, and what the topic means for embedded systems.
- **Electronics Studio.** Five tools to experiment with: circuits with moving current, an oscilloscope with phasors and filters, device curves with a Q-point you can drag, logic (gates, K-maps, flip-flop timing, counters, shift registers, state machines), and registers bit by bit, with a ring buffer to fill and a logic analyzer that decodes UART, SPI and I2C.
- **Logic Circuits Prep Path**: 56 lessons in five milestones, with the reason for each, and a readiness exam with 20 problems.
- **Embedded Engineer Roadmap**: all 33 units in the order of an embedded career, with what each one is good for at work.
- **Program code** in lessons and problems is shown as code, and answers in C are checked by what they do.
- **A second books folder** in Settings, for electronics. Without one, the app looks in the math folder.
- **Quick jump** searches both sides and marks each result as Math or Electronics.
- **Answers in engineering notation** can be checked: quantities with prefixes and units, phasors, Boolean expressions, binary and hexadecimal numbers, and C bit masks.
- **More ways to write an answer** in electronics: "15 milliamps", "5 V/V", "50 %", `8'h2F`, `2Fh`, `BIT(3)`, `_BV(PB3)` and others. Temperatures in °C, thermal resistances in °C/W and levels in dBm work too.
- **Floyd chapter numbers** on the pages of the Electronic Devices units, and chapter numbers beside the books in the side panel.
- **Own hints** for every fixed choice question, and full solutions for the hardest electronics problems. In electronics, the length of an option no longer gives the answer away.

**Fixed**

- Colored terms inside fractions react to the pointer, and every colored term lights something in the picture, on a slider or in a readout.
- Long names of sliders no longer run under their track.
- Readouts show a word such as "never" or "none" when there is no value.
- The check in the voltage-divider bias example uses the right resistance.

**Changed**

- In windows narrower than 1160 px, the switch replaces the Home link. In the smallest windows, the Curriculum button is a menu symbol.

## 0.3.1 (2026-12-25)

**Fixed**

- In a small window with both side panels open, lessons no longer run off the right edge.
- The four cards on Home and on the welcome screen stand in one row or two by two, so none is left alone.

## 0.3.0 (2026-12-25)

**New**

- The Pre-Calculus Path: the 35 algebra and trigonometry lessons that Calculus 1 uses, in order, with the reason for each. Your progress is shared with the full courses.
- A readiness test with 20 problems. At 85% you are ready for Calculus 1; below that, it lists the lessons to repeat.
- 11 more Calculus 1 lessons: Newton's method, cylindrical shells, arc length, surfaces of revolution, work and fluid force, and a new Unit 7 on logarithms as integrals, exponentials, separable differential equations, inverse trigonometric integrals, hyperbolic functions and rates of growth.
- Every lesson now states its rule (what must hold, what follows) and a method for solving problems. Algebra and Trigonometry lessons also say why Calculus 1 needs them.
- "How to solve like Spivak" in the study guide.
- Lessons show the matching OpenStax or Thomas section. Both editions of Thomas are cited.
- Answers can use sinh, cosh, tanh and their inverses, also from the keypad.
- The app can install later updates itself: open Updates and choose Install and restart. To get this version, download it once by hand.

**Fixed**

- Lecture references now use the real titles from Professor Leonard's playlists, and say so when a playlist does not cover the topic.


## 0.2.0 (2026-12-25)

**New**

- A welcome screen for the first start: choose a subject, a theme and your books folder.
- A study guide: how to use each stage, how to type math, what the colors and shapes mean, and the keyboard shortcuts.
- Jump to any lesson with Ctrl or ⌘ + K.
- A scratchpad for every practice problem, and a bar that shows how close the lesson is to complete.
- An Updates button that looks for a new version on GitHub. The app also looks when it starts; you can turn that off in Settings. It sends nothing about you or your progress.
- Home shows your next lesson, the reviews that are due, and how many lessons you have finished in each unit.

**Fixed**

- An answer given while the previous one was still being saved could be left out of the count for finishing a lesson.
- A timed test is handed in only once, even if time runs out while you are on another screen.

## 0.1.2 (2026-12-25)

- The macOS app has a complete (ad-hoc) signature.
- MIT license.

## 0.1.1 (2026-12-25)

- Line patterns and point shapes for each color, for students who cannot tell the colors apart.
- An illustrated guide to the interface.

## 0.1.0 (2026-12-25)

- First release: 17 units and 96 lessons in Algebra, Trigonometry and Calculus 1.
