#!/usr/bin/env python3
"""Generate docs/READING_PLAN.md and src/curriculum/readings.json from BOOK_INDEX.json."""
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DOCS = ROOT / "docs"
OS, TH, TS, ST, LG, SP, SM, MC = "OPENSTAX_AT2E", "THOMAS_ET15", "THOMAS_STD15", "STEWART_SM", "LANG_BM", "SPIVAK_CALC4", "SPIVAK_MANIFOLDS_SM", "MC_MATEM"

SUBJECTS = {"Algebra": "algebra", "Trig": "trig", "Calc": "calc1"}

# Each entry is (book, title prefix of a contents entry).
PLAN = {
    "Algebra 1: Foundations, Exponents & Polynomials": [
        *[(OS, f"1.{i} ") for i in range(1, 7)], ("FME_1", "CAPÍTULO III "), ("FME_2", "CAPÍTULO I "),
        (LG, "1 Numbers"), (LG, "3 Real Numbers"), *[(ST, f"1.{i} ") for i in range(1, 5)]],
    "Algebra 2: Equations, Inequalities & Coordinate Geometry": [
        *[(OS, f"2.{i} ") for i in range(1, 8)], (OS, "4.1 "), ("FME_7", "CAPÍTULO I "), ("FME_7", "CAPÍTULO II "),
        ("FME_7", "CAPÍTULO III "), ("FME_7", "CAPÍTULO V "), ("FME_1", "CAPÍTULO VIII "), ("FME_6", "II. Forma alg"),
        (LG, "2 Linear Equations"), (LG, "4 Quadratic Equations"), *[(ST, f"1.{i} ") for i in (5, 6, 8, 9, 10)],
        (MC, "Capítulo 3 "), (MC, "Capítulo 15 ")],
    "Algebra 3: Functions, Graphs & Transformations": [
        *[(OS, f"3.{i} ") for i in range(1, 8)], ("FME_1", "CAPÍTULO V "), ("FME_1", "CAPÍTULO X "),
        (LG, "13 Functions"), *[(ST, f"2.{i} ") for i in (1, 2, 4, 6, 7, 8)]],
    "Algebra 4: Polynomial & Rational Functions": [
        *[(OS, f"5.{i} ") for i in range(1, 7)], ("FME_1", "CAPÍTULO VII "), ("FME_6", "CAPÍTULO II "),
        ("FME_6", "CAPÍTULO III "), *[(ST, f"3.{i} ") for i in range(1, 7)], (MC, "Capítulo 2 "), (MC, "Capítulo 14 ")],
    "Algebra 5: Exponential & Logarithmic Functions": [
        *[(OS, f"6.{i} ") for i in range(1, 8)], ("FME_2", "CAPÍTULO II "), ("FME_2", "CAPÍTULO III "),
        ("FME_2", "CAPÍTULO IV "), ("FME_2", "CAPÍTULO V "), *[(ST, f"4.{i} ") for i in range(1, 7)],
        (MC, "Capítulo 4 "), (MC, "Capítulo 5 ")],
    "Algebra 6: Systems, Matrices & Conics": [
        *[(OS, f"11.{i} ") for i in range(1, 9)], *[(OS, f"12.{i} ") for i in range(1, 4)], ("FME_4", "CAPÍTULO IV "),
        ("FME_4", "CAPÍTULO V "), ("FME_4", "CAPÍTULO VI "), ("FME_7", "CAPÍTULO VII "), (LG, "17 Determinants"),
        *[(ST, f"9.{i} ") for i in (1, 3, 6, 7, 8)], *[(ST, f"10.{i} ") for i in (1, 2, 3)]],
    "Trig 1: Angles, Radians & Right Triangles": [
        (OS, "7.1 "), (OS, "7.2 "), ("FME_3", "CAPÍTULO II "), ("FME_3", "CAPÍTULO III "), (LG, "§1. RADIAN MEASURE"),
        (ST, "6.1 "), (ST, "6.2 ")],
    "Trig 2: Unit Circle & Six Functions": [
        (OS, "7.3 "), (OS, "7.4 "), ("FME_3", "CAPÍTULO IV "), ("FME_3", "CAPÍTULO V "), ("FME_3", "CAPÍTULO VI "),
        ("FME_3", "CAPÍTULO VII "), (LG, "§2. SINE AND COSINE"), (ST, "5.1 "), (ST, "5.2 ")],
    "Trig 3: Graphs & Inverse Functions": [
        (OS, "8.1 "), (OS, "8.2 "), (OS, "8.3 "), ("FME_3", "CAPÍTULO VIII "), ("FME_3", "CAPÍTULO XIII "),
        (LG, "§3. THE GRAPHS"), (ST, "5.3 "), (ST, "5.4 "), (ST, "5.5 ")],
    "Trig 4: Identities & Equations": [
        *[(OS, f"9.{i} ") for i in range(1, 6)], ("FME_3", "CAPÍTULO IX "), ("FME_3", "CAPÍTULO X "),
        ("FME_3", "CAPÍTULO XI "), (LG, "§5. ADDITION FORMULAS"), *[(ST, f"7.{i} ") for i in range(1, 6)]],
    "Trig 5: Oblique Triangles, Polar & Vectors": [
        *[(OS, f"10.{i} ") for i in (1, 2, 3, 4, 5, 8)], ("FME_3", "APÊNDICE B"), ("FME_6", "III. Forma trig"),
        ("FME_6", "IV. Potenciação"), (LG, "§2. POLAR FORM"), *[(ST, f"6.{i} ") for i in (5, 6)],
        *[(ST, f"8.{i} ") for i in (1, 2, 3, 5, 6)]],
    "Calc 1: Limits & Continuity": [
        *[(TH, f"1.{i} ") for i in (1, 2, 3, 5, 6)], *[(TS, f"1.{i} ") for i in (1, 2, 3)],
        *[(b, f"2.{i} ") for b in (TH, TS) for i in range(1, 7)], ("FME_8", "CAPÍTULO II "), ("FME_8", "CAPÍTULO III "),
        ("FME_8", "CAPÍTULO IV "), ("FME_8", "CAPÍTULO V "), (SP, "5 Limits"), (SP, "6 Continuous"), (SP, "7 Three Hard"),
        (SM, "Solution manual")],
    "Calc 2: Derivative Concept & Rules": [
        *[(b, f"3.{i} ") for b in (TH, TS) for i in range(1, 6)], (TS, "7.3 "), ("FME_8", "CAPÍTULO VI "), ("FME_8", "CAPÍTULO VII "),
        (SP, "9 Derivatives"), (SP, "10 Differentiation")],
    "Calc 3: Chain, Implicit, Inverse & Related Rates": [
        *[(TH, f"3.{i} ") for i in range(6, 12)], *[(TS, f"3.{i} ") for i in range(6, 10)],
        *[(TS, f"7.{i} ") for i in (1, 2, 6)], ("FME_8", "IV. Derivada de uma função composta"),
        ("FME_8", "V. Derivada da função inversa"), (SP, "12 Inverse")],
    "Calc 4: Applications of Derivatives": [
        *[(TH, f"4.{i} ") for i in range(1, 8)], *[(TS, f"4.{i} ") for i in range(1, 7)], (TS, "7.5 "),
        ("FME_8", "CAPÍTULO VIII "), (SP, "11 Significance")],
    "Calc 5: Integration & FTC": [
        (TH, "4.8 "), (TS, "4.7 "), *[(b, f"5.{i} ") for b in (TH, TS) for i in range(1, 7)], ("FME_8", "CAPÍTULO IX "), (SP, "13 Integrals"),
        (SP, "14 The Fundamental")],
    "Calc 6: Applications of Integration": [
        *[(b, s) for b in (TH, TS) for s in ("5.3 ", "5.6 ", *(f"6.{i} " for i in range(1, 7)))],
        ("FME_8", "V. Uma aplicação geométrica"), (SP, "13 Integrals")],
    "Calc 7: Transcendental Functions & Differential Equations": [
        (TH, "1.5 "), (TH, "1.6 "), (TH, "3.8 "), (TH, "3.9 "), (TH, "4.5 "), *[(TH, f"7.{i} ") for i in range(1, 5)],
        *[(TS, f"7.{i} ") for i in range(1, 9)], (SP, "12 Inverse"), (SP, "18 The Logarithm")],
}


def main():
    books = json.loads((DOCS / "BOOK_INDEX.json").read_text("utf-8"))["books"]
    out = ["# Reading plan (generated by scripts/reading_plan.py, do not edit)", "",
           "PDF page ranges come from `BOOK_INDEX.json`. Extract at most 25 pages per call.", ""]
    errors, readings = 0, {}
    for unit, items in PLAN.items():
        subject, number = unit.split(":")[0].split()
        rows = readings[f"{SUBJECTS[subject]}.u{number}"] = []
        out += [f"## {unit}", "", "| Book | Section | PDF pages | Printed from |", "|---|---|---|---|"]
        for bid, prefix in items:
            toc = books[bid]["toc"]
            hits = [i for i, e in enumerate(toc) if e["title"].startswith(prefix)]
            if len(hits) != 1:
                errors += 1
                print(f"{unit}: {bid} {prefix!r} matched {[toc[i]['title'] for i in hits]}", file=sys.stderr)
                continue
            e = toc[hits[0]]
            nxt = next((n["pdfPage"] for n in toc[hits[0] + 1:] if n["level"] <= e["level"]), books[bid]["pdfPages"] + 1)
            end = max(e["pdfPage"], nxt - 1)
            rows.append({"bookId": bid, "section": e["title"], "pdfPageStart": e["pdfPage"], "pdfPageEnd": end,
                         "printedStart": e["printed"]})
            out.append(f"| {bid} | {e['title']} | {e['pdfPage']}–{end} | {e['printed']} |")
        out.append("")
    if errors:
        sys.exit(f"{errors} unresolved entries; nothing written")
    (DOCS / "READING_PLAN.md").write_text("\n".join(out), "utf-8")
    (ROOT / "src/curriculum/readings.json").write_text(
        json.dumps(readings, indent=1, ensure_ascii=False) + "\n", "utf-8")
    print(f"{len(PLAN)} units, {sum(map(len, PLAN.values()))} sections resolved")


if __name__ == "__main__":
    main()
