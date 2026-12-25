#!/bin/sh
# Checks one unit's content: check_unit.sh algebra/unit1
npx tsc --noEmit | head -${2:-20}
UNIT="$1" npx vitest run src/curriculum/curriculum.test.ts 2>&1 | grep -E '^\+ |AssertionError|Error:|Tests|❯ src/curriculum/[a-z0-9/]*(exercises|examples|lessons|visuals)' | grep -v '^+ \[\|^+ \]\|Received' | cut -c1-420 | head -60
