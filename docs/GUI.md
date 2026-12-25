# The interface: screens, guides and the code behind them

This describes everything a student sees in Math Companion and which file draws it. For the design decisions, see [ARCHITECTURE.md](ARCHITECTURE.md). For what each lesson teaches, see the [unit specs](specs).

**Contents**

1. [How it fits together](#1-how-it-fits-together)
2. [The window](#2-the-window)
3. [Screens](#3-screens)
4. [The side panel](#4-the-side-panel)
5. [The book reader](#5-the-book-reader)
6. [Interactive pictures](#6-interactive-pictures)
7. [Formulas and typing math](#7-formulas-and-typing-math)
8. [The guides: lesson content](#8-the-guides-lesson-content)
9. [Colors, themes and layout](#9-colors-themes-and-layout)
10. [Keyboard](#10-keyboard)
11. [Saving data](#11-saving-data)
12. [Tests](#12-tests)
13. [Where to change things](#13-where-to-change-things)

## 1. How it fits together

The interface is written in React and TypeScript. It runs inside a desktop window made by Tauri, a small Rust program that also saves data and reads the PDFs.

```
src/main.tsx            starts the app, or the book reader in its own window
└─ src/App.tsx          top bar, sidebar, current screen, side panel
   ├─ src/components/   every screen and control
   │   ├─ src/engine/   draws and animates the pictures
   │   ├─ src/math/     reads, compares and grades answers
   │   └─ src/theme/    colors
   ├─ src/curriculum/   the lessons, as data
   └─ src/platform/     addresses, shared state, calls to Rust
src-tauri/              Rust: database, books, windows
```

The lessons are **data, not screens**. One lesson screen shows all 107 lessons, so a layout fix applies everywhere.

## 2. The window

| File | What it does |
|---|---|
| [main.tsx](../src/main.tsx) | Loads settings and progress before drawing anything, so the window never flashes the wrong theme. Follows the system's dark or light mode if asked to. |
| [App.tsx](../src/App.tsx) | Top bar, sidebar, main area and side panel. Picks the screen from the address. Heavier screens load when first opened. |
| [route.ts](../src/platform/route.ts) | Addresses such as `#/lesson/calc1.u4.first-derivative/2`, where the last number is the lesson stage. |
| [store.ts](../src/platform/store.ts) | State shared by all screens: settings, progress, skills, messages, and whether notes are locked. |
| [Navigation.tsx](../src/components/Navigation.tsx) | The sidebar: the Pre-Calculus Path, three subjects, 18 units, their lessons and unit tests. |
| [ProgressRing.tsx](../src/components/ProgressRing.tsx) | The small ring showing the share of lessons completed. |
| [Notice.tsx](../src/components/Notice.tsx) | Messages at the bottom, such as "Progress exported" or an error. |
| [Modal.tsx](../src/components/Modal.tsx) | The frame for dialogs. `Esc` closes it, and the keyboard focus goes back to where it was. |
| [Boundary.tsx](../src/components/Boundary.tsx) | If one screen fails, shows the error and a reload button instead of a blank window. |

## 3. Screens

The screenshots use sample data. `npm run build && npm run screenshots` takes them again.

### Welcome

[WelcomeView.tsx](../src/components/WelcomeView.tsx). Appears the first time the app starts. Explains how lessons work, then lets you choose the Pre-Calculus Path (recommended) or a subject, a theme and your books folder. You can skip it, and open it again from Settings.

![Welcome screen](screenshots/01-welcome.png)

### Study guide

[GuideView.tsx](../src/components/GuideView.tsx). How to use the five stages, what the colors and shapes mean, when to take the path or the full courses, how to solve like Spivak, how to type math with a box to try it in, and the keyboard shortcuts. A test checks that the app can read every example.

![Study guide](screenshots/05-step-guide.png)

### Home

[Home.tsx](../src/components/Home.tsx). Offers your next lesson, the Pre-Calculus Path, the review and the study guide, then all units with the number of lessons you have completed. The subject you chose on the welcome screen comes first.

![Home screen](screenshots/02-dashboard.png)

### Pre-Calculus Path

[PreCalcPathView.tsx](../src/components/PreCalcPathView.tsx). The 35 lessons Calculus 1 needs, in four milestones, and the readiness test. [precalcPath.ts](../src/curriculum/precalcPath.ts) lists the lessons by id, so progress is shared with the full courses. The last card also opens chapter 1 of Thomas' Calculus.

![Pre-Calculus Path](screenshots/03-precalc-path.png)

The readiness test uses the same test screen as the units. [readiness.ts](../src/curriculum/readiness.ts) takes 20 different lessons (5, 5, 4 and 6 from the four milestones) and makes one new problem from each.

### Unit

[UnitView.tsx](../src/components/UnitView.tsx). Lists the lessons with their status and mastery, then the unit test. [MasteryBar.tsx](../src/components/MasteryBar.tsx) draws the bars.

![Unit screen with the References panel](screenshots/09-unit.png)

### Lesson

[LessonView.tsx](../src/components/LessonView.tsx). Four tabs, always in the same order. The fifth stage is the unit test.

**See it.** The picture with all its controls, next to a formula. Point at a colored term to light up its part of the picture, or the other way round.

![See it](screenshots/04-visual-lab.png)

**Understand it.** The idea in numbered steps. Each step moves the picture to match. Below are the rule (what must hold, what follows), a method for solving problems, why Calculus 1 needs it, and the common mistakes: wrong, right, why, and a case that proves it.

![Understand it](screenshots/10-understand-it.png)

**Worked examples.** Basic, intermediate and exam level. Steps appear one at a time, each with "Why this step?", and the picture grows along.

![Worked examples](screenshots/11-worked-examples.png)

**Practice.** [Practice.tsx](../src/components/Practice.tsx) shows 13 problems: 4 warm-up, 6 core and 3 without notes.

![Practice](screenshots/06-practice-scratchpad.png)

- [ExerciseRunner.tsx](../src/components/ExerciseRunner.tsx) runs one problem. Help comes in three steps: hint, first step, full solution.
- [AnswerInput.tsx](../src/components/AnswerInput.tsx) picks the right kind of answer box: typed math, multiple choice, or putting the steps of a proof in order.
- **Generate similar problem** makes a new version with other numbers. It appears only on problems that have one.
- The lesson is complete once 10 of the 13 were last answered correctly without opening the solution.
- During the no-notes problems, the side panel is locked.
- **Scratchpad** is a page for rough work, one per problem. It is not graded, and it is gone when you leave the lesson.

### Unit test

[ExamView.tsx](../src/components/ExamView.tsx). 17 to 20 mixed problems, depending on the unit, timed or not, with the side panel locked. You can visit other screens without losing your answers, but closing the app discards an unfinished test. When time runs out, it hands in what is there.

![Unit test](screenshots/12-unit-test.png)

The report gives a score, a study plan and the solution to every problem. [diagnose.ts](../src/curriculum/diagnose.ts) builds the plan. It lists only lessons with weak skills, worst first, each with book pages and a lecture.

![Unit test report](screenshots/13-test-report.png)

### Spiral review

[ReviewView.tsx](../src/components/ReviewView.tsx). Up to 10 new problems, about 15 minutes, from lessons you have completed. [review.ts](../src/curriculum/review.ts) picks the most overdue skills and mixes units. A skill you get right comes back after 1 day, then 4 days, then at growing intervals. A missed one starts over the next day.

![Spiral review with two skills due](screenshots/14-review.png)

### Progress

[StatsView.tsx](../src/components/StatsView.tsx). Problems answered, share correct, study time and days in a row, with a chart of the last 28 days. Below, each unit's completed lessons, mastery and best test.

![Progress](screenshots/15-progress.png)

[useStudySession.ts](../src/components/useStudySession.ts) measures study time, only while the window is visible.

### Studio

[Studio.tsx](../src/components/Studio.tsx) and [scenes.ts](../src/studio/scenes.ts). Free exploration: secant to tangent and area under a curve with your own function, the unit circle, polar roses, and a tool that checks whether two expressions are equal.

![Studio](screenshots/07-studio-light.png)

### Settings

[SettingsView.tsx](../src/components/SettingsView.tsx). Theme, books folder with the list of books found, export or import of your progress, whether to look for updates, and credits. [Attribution.tsx](../src/components/Attribution.tsx) holds the credit that the OpenStax license asks for. Importing replaces everything, so it asks first.

![Settings](screenshots/16-settings.png)

### Updates

[UpdateButton.tsx](../src/components/UpdateButton.tsx), in the top bar. Shows whether GitHub has a newer version and what changed. If releases are signed, it backs up your data, installs the update and restarts; otherwise it opens the download page. [BUILD.md](../BUILD.md) explains signing.

![Updates, with an example release](screenshots/08-github-updater.png)

### Jump to a lesson

[QuickJump.tsx](../src/components/QuickJump.tsx), with `Ctrl` or `⌘` + `K`. Searches lesson titles, topics, units and path milestones.

## 4. The side panel

[Drawer.tsx](../src/components/Drawer.tsx) appears on unit, lesson and test screens, with three tabs:

| Tab | Content |
|---|---|
| References | Pages to read for this lesson, which open in the book reader. Professor Leonard lectures, which open in your browser. You can bookmark a moment in a lecture. |
| Formulas | The unit's formula sheet, with the open lesson first. |
| Notes | [Notes.tsx](../src/components/Notes.tsx): write, edit and delete notes for a lesson. Lecture bookmarks appear here too. |

## 5. The book reader

[Reader.tsx](../src/components/Reader.tsx) opens in its own window at the cited page, with page and zoom controls. It uses the pdf.js library and loads only the parts of the file it needs, because some books are over 100 MB. It warns you if your PDF has a different number of pages from the one the references were checked against.

## 6. Interactive pictures

[ScenePlayer.tsx](../src/components/ScenePlayer.tsx) is the largest component. It shows a picture with drag handles, sliders, a timeline, playback speed, zoom and live values. The drawing itself is done in `src/engine/`, which was written for this app and doesn't depend on React:

| File | What it does |
|---|---|
| [controller.ts](../src/engine/controller.ts) | Play, pause, step, scrub and drag. When control passes between you and the animation, values glide instead of jumping. |
| [timeline.ts](../src/engine/timeline.ts) | Works out every value at a given time. |
| [viewport.ts](../src/engine/viewport.ts) | Converts between math coordinates and pixels; zoom and pan. |
| [planes.ts](../src/engine/planes.ts), [ticks.ts](../src/engine/ticks.ts) | Grids, axes and their numbers, including multiples of π. |
| [sample.ts](../src/engine/sample.ts) | Turns functions into smooth curves, broken correctly at jumps and asymptotes. |
| [primitives.ts](../src/engine/primitives.ts) | Shapes: points, lines, areas, strips, angles. Also finds what is under the pointer. |
| [markers.ts](../src/engine/markers.ts) | The point shape for each color. |
| [labels.ts](../src/engine/labels.ts) | Places labels so they do not overlap. |
| [canvasRenderer.ts](../src/engine/canvasRenderer.ts) | Paints the result, sharp on high-density screens. |
| [cueBus.ts](../src/engine/cueBus.ts) | Links the terms of a formula to parts of the picture. |

A picture is described as a function: given the slider values, it returns the shapes to draw. The same values always give the same picture.

## 7. Formulas and typing math

| File | What it does |
|---|---|
| [Formula.tsx](../src/components/Formula.tsx) | Typesets a formula with the KaTeX library and links its colored terms to the picture. |
| [Rich.tsx](../src/components/Rich.tsx) | Text with formulas inside it. |
| [MathInput.tsx](../src/components/MathInput.tsx) | The answer box: keypad, live preview, and a marked error if something can't be read. |
| [grader.ts](../src/math/grader.ts) | Decides whether an answer is right. It accepts any equivalent form, unless the problem asks for one, such as "factored". |

## 8. The guides: lesson content

| Content | Count |
|---|---|
| Units | 18 |
| Lessons, each with its own interactive picture | 107 |
| Concept steps | 538 |
| Common mistakes | 215 |
| Worked examples | 321 |
| Written exercises | 1,391 |
| Generators for new problem versions | 569 |
| Formula sheet entries | 244 |
| Rules with a solving method | 107 |
| Notes on why Calculus 1 needs it | 61 |
| Book references | 240 |
| Lecture references | 99 |

Each unit is a folder such as `src/curriculum/calc1/unit4/`:

| File | Content |
|---|---|
| `lessons.ts` | Summary, concept steps, common mistakes, formulas, skills |
| `visuals.ts` | The picture for each lesson |
| `reading.ts` | The rule, the solving method, and why Calculus 1 needs it |
| `examples.ts` | The three worked examples per lesson |
| `exercises.ts` | Problems, hints, solutions and generators |
| `test.ts` | Which problems make up the unit test |
| `references.ts` | Book pages and lectures |
| `index.ts` | Joins them into one unit |

A concept step is one line: formula, explanation, slider values, and what to light up.

```ts
[t`@m:up{f' > 0}`, 'One test value for each piece is enough, because the sign cannot change inside.', { x: -1.8 }, ['up', 'laser']],
```

Here `@m:up{…}` colors the term as a slope and links it to the part of the picture named `up`. The shorthand is explained in [cueTex.ts](../src/theme/cueTex.ts), and the helpers for writing lessons are in [authoring.ts](../src/curriculum/authoring.ts).

### All lessons

| Unit | Lessons |
|---|---|
| **Algebra 1.** Foundations, Exponents and Polynomials | Real Numbers and Intervals · Exponent Laws · Radicals and Rational Exponents · Polynomial Operations · Factoring · Rational Expressions |
| **Algebra 2.** Equations, Inequalities and Coordinate Geometry | Linear Equations · Absolute Value and Inequalities · Distance, Midpoint and Circles · Slope and Lines · Complex Numbers · Quadratic Equations |
| **Algebra 3.** Functions, Graphs and Transformations | What a Function Is · Domain and Range · Piecewise Functions · Average Rate of Change · Composition · Transformations · Inverse Functions |
| **Algebra 4.** Polynomial and Rational Functions | Quadratic Functions · End Behavior and Multiplicity · Polynomial Division · Rational Zeros · Complex Zeros · Rational Functions |
| **Algebra 5.** Exponential and Logarithmic Functions | Exponential Growth and e · Logarithms as Inverses · Logarithm Laws · Exponential and Logarithmic Equations · Exponential Models |
| **Algebra 6.** Systems, Matrices and Conic Sections | Linear and Nonlinear Systems · Gaussian Elimination · Matrices and Determinants · Partial Fractions · Parabolas · Ellipses · Hyperbolas |
| **Trigonometry 1.** Angles, Radians and Right Triangles | Angles in Standard Position · Radian Measure · Arc Length and Sector Area · Right-Triangle Ratios · Special Triangles · Angle of Inclination |
| **Trigonometry 2.** The Unit Circle and Six Functions | The Unit Circle · Symmetry and Quadrant Signs · Six Functions as Segments · Exact Values |
| **Trigonometry 3.** Graphs and Inverse Functions | Graphs of Sine and Cosine · Shaping Sinusoids · Graphs of the Other Four · Inverse Trigonometric Functions |
| **Trigonometry 4.** Identities and Equations | Fundamental Identities · Verifying Identities · Sum and Difference Formulas · Double, Half and Power-Reducing · Trigonometric Equations |
| **Trigonometry 5.** Oblique Triangles, Polar Form and Vectors | Law of Sines · Law of Cosines · Polar Coordinates and Curves · Complex Polar Form · Vectors and Dot Products |
| **Calculus 1.** Limits and Continuity | The Idea of a Limit · Limit Laws and 0/0 · The Squeeze Theorem · Limits and Infinity · Continuity and the IVT · The Precise Definition |
| **Calculus 2.** The Derivative and Its Rules | From Secant to Tangent · Differentiability · Power and Sum Rules · Product and Quotient Rules · Derivatives of Trig Functions · Derivatives of Exponentials and Logs |
| **Calculus 3.** Advanced Differentiation | The Chain Rule · Implicit Differentiation · Logarithmic Differentiation · Derivatives of Inverses · Linear Approximation · Related Rates |
| **Calculus 4.** Applications of Derivatives | Extreme Values · Rolle’s and Mean Value Theorems · First Derivative Test · Concavity and Inflection · L’Hôpital’s Rule · Curve Sketching · Optimization · Newton’s Method |
| **Calculus 5.** Integration and the Fundamental Theorem | Antiderivatives · Riemann Sums · The Definite Integral · The Fundamental Theorem · Net Change · Substitution |
| **Calculus 6.** Applications of Integration | Area Between Curves · Average Value · Volumes by Cross-Section · Disks and Washers · Cylindrical Shells · Arc Length · Surfaces of Revolution · Work, Fluid Force and Balance |
| **Calculus 7.** Transcendental Functions and Differential Equations | The Logarithm as an Integral · Exponentials and Inverse Functions · Separable Differential Equations · Integrals with Inverse Trig Functions · Hyperbolic Functions · Relative Rates of Growth |

The "Calculus" numbers are the units of the Calculus 1 course.

## 9. Colors, themes and layout

[cues.ts](../src/theme/cues.ts) defines each color once for pictures, formulas and text. A color always means the same thing:

| Color | Meaning | Lines | Closed points and handles |
|---|---|---|---|
| Cyan | Input, x or θ | Solid | Circle |
| Amber | Output, f(x) | Solid | Diamond |
| Emerald | Slope, derivative | Long dashes | Triangle |
| Violet | Area, integral | Solid | Square |
| Coral | Discontinuity, asymptote, error | Dots | Cross |
| Gray | Supporting geometry | Solid | Circle |

The patterns and shapes help people who can't tell the colors apart. Three exceptions:

- Helper lines use medium dashes, whatever their color.
- Open points are always round, because an open circle means "not included".
- Very short lines stay solid.

Cyan, amber and violet lines are all solid, so their labels and highlighting still matter. The point shapes come from [markers.ts](../src/engine/markers.ts).

[applyTheme.ts](../src/theme/applyTheme.ts) switches between dark and light.

All other styling is in [styles.css](../src/styles.css). Lesson layouts respond to the space left between the side panels, not to the size of the window.

## 10. Keyboard

| Key | Where | Action |
|---|---|---|
| `Space` | See it, Studio | Play or pause |
| `←` `→` | See it, Studio | Previous or next keyframe |
| `←` `→` | Understand it, Worked examples | Previous or next step |
| Arrow keys | On a drag handle | Move it; hold `Shift` for small moves |
| `H` | Practice, Review | Next hint |
| `Enter` | Answer box | Check; in a test, go to the next problem |
| `Ctrl` or `⌘` + `K` | Everywhere except the reader | Jump to a lesson |
| `Ctrl` or `⌘` + `B` | Everywhere except the reader | Show or hide the sidebar |
| `Ctrl` or `⌘` + `J` | Everywhere except the reader | Show or hide the side panel |
| `←` `→` `+` `−` | Book reader | Turn pages, zoom |

If the system asks for reduced motion, pictures step without animating.

## 11. Saving data

Screens never touch the database. They call [api.ts](../src/platform/api.ts), which calls Rust:

| File | What it does |
|---|---|
| [lib.rs](../src-tauri/src/lib.rs) | The commands the interface can call, and the reader window |
| [db.rs](../src-tauri/src/db.rs) | Settings, progress, attempts, mastery, review dates, notes, export and import |
| [updater.rs](../src-tauri/src/updater.rs) | Asks GitHub for the latest version, and backs up the data before an update |
| [books.rs](../src-tauri/src/books.rs) | Finds the PDFs and reads parts of them |

Everything stays in one file on the student's computer.

## 12. Tests

| File | What it checks |
|---|---|
| [lessons.spec.ts](../e2e/lessons.spec.ts) | Opens every lesson and problem, with side panels open and closed, and checks that everything fits |
| [learn.spec.ts](../e2e/learn.spec.ts) | A student finishes a lesson, reviews it, and takes a test |
| [app.spec.ts](../e2e/app.spec.ts) | Main screens in both themes, and the book reader |
| [studio.spec.ts](../e2e/studio.spec.ts) | Playback, dragging, zoom, keyboard and drawing speed |
| [screens.spec.ts](../e2e/screens.spec.ts) | Welcome, quick jump, updates, and that the top bar fits at every width |
| [src/components/*.test.tsx](../src/components) | Welcome, guide, Pre-Calculus Path and readiness test, practice, updates, and bugs that must not come back |
| [App.test.tsx](../src/App.test.tsx) | Quick checks of the window and its panels |
| [curriculum.test.ts](../src/curriculum/curriculum.test.ts) | Every answer is accepted by the grader, and every reference points to a real page |

## 13. Where to change things

| To change | Edit |
|---|---|
| The text of a lesson | `src/curriculum/<subject>/unit<N>/lessons.ts` |
| The rule and method of a lesson | `reading.ts` in the same folder |
| The Pre-Calculus Path | [precalcPath.ts](../src/curriculum/precalcPath.ts) |
| A picture | `visuals.ts` in the same folder |
| A problem, hint or solution | `exercises.ts` in the same folder |
| The lesson tabs | [LessonView.tsx](../src/components/LessonView.tsx) |
| Colors | [cues.ts](../src/theme/cues.ts) |
| Spacing, sizes and layout | [styles.css](../src/styles.css) |
| The top bar | [App.tsx](../src/App.tsx) |
| How answers are judged | [grader.ts](../src/math/grader.ts) |

After changing a lesson, run `sh scripts/check_unit.sh calc1/unit4` with your unit's name.
