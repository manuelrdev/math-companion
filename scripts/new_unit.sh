#!/bin/sh
# Creates the entry file of a unit: new_unit.sh algebra 1
d=src/curriculum/$1/unit$2; mkdir -p "$d"
sed "s/calc1.u1/$1.u$2/" src/curriculum/calc1/unit1/index.ts > "$d/index.ts"
