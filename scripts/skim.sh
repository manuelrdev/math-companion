#!/bin/sh
# Lists definitions, theorems and example titles from up to 25 pages: skim.sh BOOK a-b
.venv/bin/python scripts/book_tools.py extract --book "$1" --pages "$2" --out tmp/extract.txt >/dev/null || exit 1
echo "== $1 $2"; grep -iE "^(DEFINITION|THEOREM|EXAMPLE|HOW TO|EXEMPLO|TEOREMA|DEFINI|PROPRIEDADE|[A-Z][A-Z ’]{14,}$)" tmp/extract.txt | cut -c1-90 | sort -u | head -${3:-22}
grep -A1 -E "^(EXAMPLE|HOW TO) ?[0-9]*$" tmp/extract.txt | grep -vE "^(EXAMPLE|HOW TO|--)" | cut -c1-80 | head -14
rm -f tmp/extract.txt
