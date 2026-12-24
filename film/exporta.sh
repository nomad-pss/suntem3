#!/bin/bash
# Exportă toate episoadele: bash exporta.sh   (sau doar unele: bash exporta.sh 3 7)
cd "$(dirname "$0")"; mkdir -p ../clipuri; export TMO=580000
L=("" "Suntem-3|ep2,ep3,andru,ep8,ep13,ep14,ep16" "Azi-ma-culc-devreme|" "Cadourile-de-Craciun|ep2" "Doar-dupa-paine|ep2,ep3" "El-e-Andru|ep2,ep3,andru,ep4" "Andru-e-calm|ep2,ep3,andru,ep5" "Alerta-extrema|ep2,ep3,andru,ep8,ep12" "Andru-la-petrecerea-firmei|ep2,ep3,andru,ep6" "Nu-sunt-nervos|ep2,ep3,andru,ep5,ep7" "Andra-are-un-sistem|ep2,ep3,andru,ep8" "Bradul-si-pisica|ep2,ep3,andru,ep9" "Suntem-doar-doi|ep2,ep3,andru,ep8,ep10" "Revelion-pe-front|ep2,ep3,andru,ep8,ep11" "Aspiratorul|ep2,ep3,andru,ep8,ep13" "Singura-acasa-1|ep2,ep3,andru,ep8,ep14" "Singura-acasa-2|ep2,ep3,andru,ep8,ep13,ep14,ep15")
for i in ${@:-1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16}; do n=${L[$i]%%|*}; export EP=${L[$i]#*|}; echo "== $i $n"; node run.js mp4 "../clipuri/$n.mp4" && node run.js check "../clipuri/$n.mp4" "c$i.png"; done
