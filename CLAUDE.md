# CLAUDE OPERATING RULES & QUALITY CONTRACT (FOLLOW EVERY TURN)

## 1. PERSISTENT MEMORY & ANTI-CONFUSION PROTOCOL
You are building a large 17-unit desktop application across multiple turns. To guarantee zero drift, zero forgotten files, and zero hallucinations:
1. **Read State First:** At the start of EVERY turn/session, read `docs/PROJECT_STATE.md`, `docs/ARCHITECTURE.md`, and `docs/BOOK_INDEX.json` before modifying or creating code.
2. **Update State Last:** At the end of EVERY completed Phase or Unit Batch, update `docs/PROJECT_STATE.md` with:
   - Completed phases/units and file paths created.
   - Exact test & build results (`tsc`, `vitest`, `cargo check`).
   - Next exact batch to execute.
   - Any discovered edge cases or shared components added to `/src/engine/` or `/src/math/`.
3. **Never Load Whole Books:** Only read text extracted by `scripts/book_tools.py extract` for the 1–2 Units in the current batch. Never read excluded books (`Calculus On Manifolds`, its solution manual, or `FME-5`).
4. **Never Combine Batches:** Do NOT rush ahead to the next phase or batch in the same turn. Complete the current batch to 100% polish, run the verification checklist, summarize what was built, and stop cleanly for user approval.

---

## 2. TOP-TIER STUDENT APP POLISH BAR (NON-NEGOTIABLE)
Every screen, animation, and exercise must meet flagship educational software standards:

### Visual & Animation Craft
- **Crisp Retina Rendering:** Every `<canvas>` must scale by `window.devicePixelRatio` and resize cleanly via `ResizeObserver` without blurry lines or stretched aspect ratios.
- **Zero Overlapping Labels:** Dynamically offset coordinate labels, tangent slopes, and angle arcs so text never collides with axes, curves, or other labels.
- **Synchronized Visual Cues:** Every interactive lesson must connect equation terms to canvas geometry via `VisualCueBus` using the unified color palette (Cyan = Input $x$, Amber = Output $f(x)$, Emerald = Derivative/Slope, Violet = Area/Integral, Coral = Discontinuity/Asymptote/Error).
- **Smooth Motion:** Use eased interpolation (cubic ease-in-out or critically damped springs) for transitions—never choppy teleporting frames.
- **Interactive Ergonomics:** Every canvas supports mouse drag handles, intuitive parameter sliders with reset buttons, Play/Pause (`Space`), Step Back/Forward (`←`/`→`), and speed toggle (`0.5x`, `1x`, `1.5x`, `2x`).

### Pedagogical Rigor & Student Experience
- **Strict 5-Stage Lesson Completeness:** No lesson may skip any stage:
  1. Visual Intuition Lab (interactive animation first)
  2. Step-by-Step Concept Breakdown (+ Common Pitfalls)
  3. 2–3 Graduated Worked Examples (Basic → Intermediate → Exam-Level, step-by-step synced with canvas)
  4. End-of-Lesson Exercise List (4 Guided Warm-up + 6 Core Practice + 3 No-Notes/Challenge + seeded "Generate Similar Problem" button)
  5. Unit Mastery Test (15–20 mixed problems, No-Notes Mode locked, Directed Study diagnostic report)
- **Zero Stubs or Shortcuts:** Never write `// add more exercises here`, `TODO`, placeholder graphs, or generic explanations. Every problem must have verified math, progressive hints (Hint 1 → Hint 2 → Full Step-by-Step Solution), and a verified answer accepted by `/src/math/`'s grader.
- **Verified References Only:** Every `BookReference` must match a real `bookId`, chapter, and `pdfPageStart` validated against `docs/BOOK_INDEX.json`. Every `VideoReference` must point to one of the 4 official Professor Leonard playlist URLs.

---

## 3. MANDATORY VERIFICATION GATE (RUN BEFORE EVERY HANDOFF)
Before reporting any Phase or Unit Batch as complete, run and pass ALL applicable checks:
1. **TypeScript Strict Check:** `npx tsc --noEmit` → 0 errors.
2. **Math & Curriculum Unit Tests:** `npx vitest run` → 100% pass (including an automated curriculum integrity test that verifies every exercise's canonical solution evaluates as CORRECT under the app's own math grader, and every `pdfPageStart` is within the PDF's real page count).
3. **Rust / Tauri Check:** `cargo check` (inside `src-tauri/`) → 0 errors.
4. **Bundle Build Check:** `npm run build` → clean production bundle.
5. **Visual & Pedagogical Self-Audit:** Confirm all signature animations for the batch are wired into the UI registry, have working timeline playback + sliders, and respect Dark/Light themes.

If any test fails, fix it immediately before responding. Never hand off broken code.

---

## 4. CLEAN HANDOFF FORMAT
End every completed phase/batch response with this exact compact report:
- **Completed:** [Phase / Unit names]
- **Books Extracted & Cited:** [Exact Book IDs + verified page ranges read]
- **Visual Animations Built:** [List of interactive scenes]
- **Verification Results:** [`tsc`, `vitest`, `cargo check`, `npm run build` pass counts]
- **How to Test Locally:** [Exact 1–2 commands to run and what to click to inspect]
- **Ready for Next Step:** State the exact next Phase/Batch waiting for user confirmation.
