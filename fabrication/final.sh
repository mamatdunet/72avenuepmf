#!/bin/bash
# rendus definitifs : mission annee calage niveau [couleur]
: "${TRAVAIL:?dossier de travail}"
R="$(cd "$(dirname "$0")/.." && pwd)/tiles"
one(){ export M=$1; python3 radio.py $3 >/dev/null 2>&1; COL=$5 MINGCP=0 NZ=$4 NT=3 OUT=$R/$2 python3 render.py $3 2>&1 | tail -1; }
one m34 1934 ba1.pkl 5 ""
one m85 1985 ba2.pkl 5 1
one m50 1950 ba2.pkl 6 ""
one m60 1960 ba1.pkl 6 ""
one m97 1997 ba2.pkl 6 ""
one m73 1973 ba1.pkl 7 ""
one m92 1992 ba2.pkl 7 ""
echo FIN
