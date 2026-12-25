#!/usr/bin/env python3
"""Local textbook indexer and page-range extractor.

  index    Bookmarks / printed contents, page counts and PDF<->printed page maps
           for the 15 registered books. Never dumps body text.
  extract  Clean text for one book and at most 25 PDF pages.
  resolve  Convert a printed page number to a PDF page number.

Calculus on Manifolds and FME-5 are absent from the registry, so no subcommand
can open them. The manifolds solution manual is registered so the app can open
it, but its text is never read.
"""
import argparse
import json
import re
import sys
import unicodedata
from collections import Counter
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
MAX_EXTRACT_PAGES = 25

# The app reads the same registry, so both always agree on which file is which book.
BOOKS = {b["id"]: b for b in json.loads((ROOT / "shared/books.json").read_text("utf-8"))}

# PDF pages of the printed contents, for books whose bookmarks are missing or useless.
CONTENTS_PAGES = {"FME_1": (6, 8), "FME_2": (7, 8), "FME_3": (7, 9), "FME_4": (7, 8), "FME_6": (7, 8),
                  "FME_7": (7, 8), "FME_8": (7, 8), "MC_MATEM": (3, 7)}

# Only the page count is taken from these. They have no bookmarks either.
CLOSED = {"SPIVAK_MANIFOLDS_SM"}

# Spivak's scan has one meaningless bookmark per page and garbled OCR on the
# contents pages, so this table was read by eye from PDF pages 17-18.
SPIVAK_TOC = [
    (1, "1 Basic Properties of Numbers", 3), (1, "2 Numbers of Various Sorts", 21),
    (1, "3 Functions", 39), (2, "Appendix. Ordered Pairs", 54), (1, "4 Graphs", 56),
    (2, "Appendix 1. Vectors", 75), (2, "Appendix 2. The Conic Sections", 80),
    (2, "Appendix 3. Polar Coordinates", 84), (1, "5 Limits", 90),
    (1, "6 Continuous Functions", 115), (1, "7 Three Hard Theorems", 122),
    (1, "8 Least Upper Bounds", 133), (2, "Appendix. Uniform Continuity", 144),
    (1, "9 Derivatives", 149), (1, "10 Differentiation", 168),
    (1, "11 Significance of the Derivative", 188), (2, "Appendix. Convexity and Concavity", 219),
    (1, "12 Inverse Functions", 230), (2, "Appendix. Parametric Representation of Curves", 244),
    (1, "13 Integrals", 253), (2, "Appendix. Riemann Sums", 282),
    (1, "14 The Fundamental Theorem of Calculus", 285), (1, "15 The Trigonometric Functions", 303),
    (1, "18 The Logarithm and Exponential Functions", 339), (1, "19 Integration in Elementary Terms", 363),
    (1, "Answers to selected problems", 619), (1, "Index", 669),
]


class Pdf:
    """Minimal reader over PyMuPDF, falling back to pypdf."""

    def __init__(self, path):
        try:
            import fitz
            self.doc, self.engine = fitz.open(path), "pymupdf"
            self.pages = self.doc.page_count
        except ImportError:
            from pypdf import PdfReader
            self.doc, self.engine = PdfReader(path), "pypdf"
            self.pages = len(self.doc.pages)

    def text(self, page):  # 1-based
        if self.engine == "pymupdf":
            return self.doc[page - 1].get_text()
        return self.doc.pages[page - 1].extract_text() or ""

    def bookmarks(self):
        if self.engine == "pymupdf":
            return [(lvl, clean(t), p) for lvl, t, p in self.doc.get_toc() if p > 0]
        out = []

        def walk(items, lvl):
            for it in items:
                if isinstance(it, list):
                    walk(it, lvl + 1)
                else:
                    out.append((lvl, clean(it.title), self.doc.get_destination_page_number(it) + 1))
        walk(self.doc.outline, 1)
        return out


def clean(s):
    return re.sub(r"\s+", " ", "".join(c for c in s if c.isprintable() or c.isspace())).strip()


def resolve_paths(books_dir):
    files = sorted(p for p in Path(books_dir).expanduser().iterdir() if p.suffix.lower() == ".pdf")
    out = {}
    for bid, book in BOOKS.items():
        pattern = re.escape(book["match"]) + r"(?!\d)"
        hits = [p for p in files if re.search(pattern, unicodedata.normalize("NFC", p.name), re.I)]
        if len(hits) != 1:
            sys.exit(f"{bid}: expected exactly 1 file matching /{pattern}/, found {[h.name for h in hits]}")
        out[bid] = str(hits[0])
    return out


def page_candidates(page, text):
    """(prefix, offset) pairs suggested by numbers in the header/footer lines."""
    lines = [l.strip() for l in text.splitlines() if l.strip()]
    out = set()
    for line in lines[:5] + lines[-5:]:
        for prefix, num in re.findall(r"(?<![\w.,-])(A-|AP-|)(\d{1,4})(?![\w.,]*\d)", line):
            if int(num) > 0:
                out.add((prefix, page - int(num)))
    return out


def build_page_map(texts):
    """Piecewise-constant offsets by Viterbi: offset = pdfPage - printedPage.

    One offset per book is not enough: Lang's scan drops blank divider pages and
    Stewart restarts numbering every chapter.
    """
    cands = [page_candidates(i + 1, t) for i, t in enumerate(texts)]
    votes = Counter(c for cs in cands for c in cs)
    states = [s for s, n in votes.most_common(80) if n >= 4]
    switch = 3.0
    score, back = {s: 0.0 for s in states}, []
    for cs in cands:
        best = max(score, key=score.get)
        new, ptr = {}, {}
        for s in states:
            stay, jump = score[s], score[best] - switch
            new[s], ptr[s] = (stay, s) if stay >= jump else (jump, best)
            new[s] += 1.0 if s in cs else 0.0
        score = new
        back.append(ptr)
    s = max(score, key=score.get)
    path = []
    for ptr in reversed(back):
        path.append(s)
        s = ptr[s]
    path.reverse()
    segs = []
    for i, (prefix, off) in enumerate(path):
        page = i + 1
        if page - off < 1:
            continue  # front matter before printed page 1
        if segs and (segs[-1]["prefix"], segs[-1]["offset"]) == (prefix, off):
            segs[-1]["pdfEnd"] = page
        else:
            segs.append({"pdfStart": page, "pdfEnd": page, "prefix": prefix, "offset": off, "confirmed": 0})
        segs[-1]["confirmed"] += (prefix, off) in cands[i]
    # Appendices without readable numbers attract chance matches: report those
    # pages as unknown instead of guessing.
    return [s for s in segs if s["confirmed"] / (s["pdfEnd"] - s["pdfStart"] + 1) >= 0.5]


def printed_label(segs, pdf_page):
    for s in segs:
        if s["pdfStart"] <= pdf_page <= s["pdfEnd"]:
            return f"{s['prefix']}{pdf_page - s['offset']}"
    return None


def printed_to_pdf(segs, printed):
    return [printed + s["offset"] for s in segs
            if not s["prefix"] and s["pdfStart"] <= printed + s["offset"] <= s["pdfEnd"]]


def parse_printed_toc(pages):
    """Parse 'title ..... page' entries out of printed contents pages."""
    text = "\n".join(pages)
    text = re.sub(r"(?im)^\s*sum[áa]rio\s*$", "", text)
    parts = re.split(r"[.…](?:\s*[.…]){3,}\s*(\d{1,4})(?!\d)", text)
    out = []
    for title, num in zip(parts[0::2], parts[1::2]):
        title = clean(title).replace("ﬁ ", "fi").replace("ﬂ ", "fl").replace("ﬁ", "fi").replace("ﬂ", "fl")
        sub = re.match(r"(?:[IVXL]+|\d+)\.\s", title)
        out.append((2 if sub or title.startswith("Leitura") or title.startswith("Teste seu") else 1, title, int(num)))
    return out


def norm(s):
    s = unicodedata.normalize("NFKD", s).lower()
    return re.sub(r"[^a-z0-9]+", " ", "".join(c for c in s if not unicodedata.combining(c))).strip()


def heading_on_page(title, text):
    core = re.sub(r"^(cap[íi]tulo\s+\w+|chapter\s+\d+:?|ap[êe]ndice\s*\w*|appendix\s*\d*|§?\d+(\.\d+)*|[ivxl]+)[\s.:—–-]*", "", title, flags=re.I)
    want, have = norm(core or title), norm(text)
    if not want:
        return False
    if want.replace(" ", "") in have.replace(" ", ""):
        return True
    words = [w for w in want.split() if len(w) > 2] or want.split()
    return sum(w in have for w in words) / len(words) >= 0.7


def closed_entry(book):
    return {"title": book["title"], "language": book["language"], "pdfPages": book["pdfPages"], "tocSource": "none", "pageMap": [],
            "toc": [{"level": 1, "title": "Solution manual", "pdfPage": 1, "printed": None, "headingVerified": False}]}


def index_book(job):
    bid, path = job
    book, contents = BOOKS[bid], CONTENTS_PAGES.get(bid)
    pdf = Pdf(path)
    if pdf.pages != book["pdfPages"]:
        sys.exit(f"{bid}: PDF has {pdf.pages} pages but shared/books.json says {book['pdfPages']}")
    if bid in CLOSED:
        return bid, closed_entry(book), []
    texts = [pdf.text(i + 1) for i in range(pdf.pages)]
    segs = build_page_map(texts)
    if bid == "SPIVAK_CALC4":
        source, raw = "curated", SPIVAK_TOC
    elif contents:
        source, raw = "printed-contents", parse_printed_toc([texts[p - 1] for p in range(contents[0], contents[1] + 1)])
    else:
        source, raw = "bookmarks", pdf.bookmarks()
    toc, unresolved = [], []
    for lvl, t, p in raw:
        if source == "bookmarks":
            page = p
        else:
            hits = printed_to_pdf(segs, p)
            if len(hits) != 1:
                unresolved.append([t, p, hits])
                continue
            page = hits[0]
        toc.append({"level": lvl, "title": t, "pdfPage": page, "printed": printed_label(segs, page),
                    "headingVerified": heading_on_page(t, texts[page - 1])})
    return bid, {"title": book["title"], "language": book["language"], "pdfPages": pdf.pages, "tocSource": source,
                 "pageMap": segs, "toc": toc}, unresolved


def cmd_index(a):
    paths = resolve_paths(a.dir)
    docs = Path(a.out).resolve().parent
    docs.mkdir(parents=True, exist_ok=True)
    (docs / "BOOK_PATHS.json").write_text(json.dumps(
        {"booksDir": str(Path(a.dir).expanduser()), "books": paths}, indent=2, ensure_ascii=False) + "\n", "utf-8")
    books, bad = {}, 0
    with ProcessPoolExecutor(max_workers=a.jobs) as pool:
        for bid, data, unresolved in pool.map(index_book, paths.items()):
            books[bid] = data
            ok = sum(e["headingVerified"] for e in data["toc"])
            covered = sum(s["confirmed"] for s in data["pageMap"])
            print(f"{bid:14} pages={data['pdfPages']:<5} toc={len(data['toc']):<4} headings verified={ok:<4} "
                  f"page numbers confirmed={covered:<5} segments={len(data['pageMap'])}")
            for u in unresolved:
                bad += 1
                print("   UNRESOLVED", u)
    Path(a.out).write_text(json.dumps({"schemaVersion": 1, "books": books}, indent=1, ensure_ascii=False) + "\n", "utf-8")
    sys.exit(1 if bad else 0)


def load(name):
    p = ROOT / "docs" / name
    if not p.exists():
        sys.exit(f"{p} missing: run the index command first")
    return json.loads(p.read_text("utf-8"))


def cmd_extract(a):
    m = re.fullmatch(r"(\d+)(?:-(\d+))?", a.pages)
    if not m:
        sys.exit("--pages must be N or N-M (PDF page numbers)")
    lo, hi = int(m[1]), int(m[2] or m[1])
    if a.book in CLOSED:
        sys.exit(f"{a.book} is closed: the app may open it, but its text is not read")
    pdf = Pdf(load("BOOK_PATHS.json")["books"][a.book])
    if not 1 <= lo <= hi <= pdf.pages:
        sys.exit(f"pages out of range 1-{pdf.pages}")
    if hi - lo + 1 > MAX_EXTRACT_PAGES:
        sys.exit(f"refusing {hi - lo + 1} pages; the limit is {MAX_EXTRACT_PAGES} per extract")
    segs = load("BOOK_INDEX.json")["books"][a.book]["pageMap"]
    out = [f"===== {a.book} pdf {p} / printed {printed_label(segs, p)} =====\n"
           + re.sub(r"\n{3,}", "\n\n", pdf.text(p)).strip() for p in range(lo, hi + 1)]
    Path(a.out).parent.mkdir(parents=True, exist_ok=True)
    Path(a.out).write_text("\n\n".join(out) + "\n", "utf-8")
    print(f"wrote {hi - lo + 1} pages to {a.out}")


def cmd_resolve(a):
    print(printed_to_pdf(load("BOOK_INDEX.json")["books"][a.book]["pageMap"], a.printed))


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(required=True)
    p = sub.add_parser("index")
    p.add_argument("--dir", required=True)
    p.add_argument("--out", default="docs/BOOK_INDEX.json")
    p.add_argument("--jobs", type=int, default=4)
    p.set_defaults(fn=cmd_index)
    p = sub.add_parser("extract")
    p.add_argument("--book", required=True, choices=BOOKS)
    p.add_argument("--pages", required=True)
    p.add_argument("--out", default="tmp/extract.txt")
    p.set_defaults(fn=cmd_extract)
    p = sub.add_parser("resolve")
    p.add_argument("--book", required=True, choices=BOOKS)
    p.add_argument("--printed", required=True, type=int)
    p.set_defaults(fn=cmd_resolve)
    a = ap.parse_args()
    a.fn(a)


if __name__ == "__main__":
    main()
