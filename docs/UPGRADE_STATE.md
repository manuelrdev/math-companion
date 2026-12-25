# Upgrade to 0.3.0

The brief called this version 0.2.0. That number was already released, so it became 0.3.0.

| Part | Scope | Status |
|---|---|---|
| 0 | Audit, repository `manuelrdev/math-companion`, book chapters, solution manual registered, version 0.3.0 | Done |
| 1 | OpenStax credit in README, Guide and Settings; guided reading in all 107 lessons | Done |
| 2 | Pre-Calculus Path (35 lessons, 4 milestones) and readiness test | Done |
| 3 | Calculus 1 to Thomas chapter 7, both editions cited; chapter badges | Done |
| 4 | `preferredSubject` accepts `precalc`, checked in Rust, also on import | Done |
| 5 | Welcome, Guide, Home, sidebar, quick jump, Settings, styles | Done |
| 6 | Tests | Done |
| 7 | 16 screenshots, README, CHANGELOG, GUI.md, ARCHITECTURE.md | Done |
| 8 | Final checks | Done, see below |

## Decisions

- Partial fractions is in OpenStax chapter 11, not 6. The milestone badge says "ch. 6 and 11".
- Milestone 5 has no lessons of its own. It opens Thomas chapter 1, Calculus 1 Unit 1 and the readiness test.
- The readiness test is stored like a unit test, with the id `precalc`. Its problems come from the lesson generators, so every attempt is new.
- "In the spirit of Spivak" notes are original text. They are not quotes. The solution manual is registered so that students can open it; its text was not read.
- The Settings list shows 15 books, because the solution manual was added.
- Updates are signed since this version. See [BUILD.md](../BUILD.md).

## Final checks (2026-12-25, macOS on Apple silicon)

| Check | Result |
|---|---|
| `npx tsc --noEmit`, `npx eslint .` | 0 errors |
| `npx vitest run` | 403/403 |
| `npx playwright test` | 63/63: 36 lesson runs and 27 others, 4 of them with real books. Three units and one new test failed at first and passed after a fix; they were rerun on their own, not with the whole suite |
| `cargo check`, `cargo clippy` | 0 errors |
| `cargo test` | 19/19; the live GitHub check was not run |
| `npm run build` | Clean, apart from a chunk size notice |
| `npm run screenshots` | 16 images |

The signed macOS app was built and opened. CI builds, tests and signs on macOS, Windows and Linux; the Windows and Linux apps were not opened by hand.
