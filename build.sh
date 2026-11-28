#!/bin/sh
# build.sh — gabungkan modul CSS menjadi css/ds.css (satu <link> untuk mockup). Jalankan dari folder design-system.
set -e
cd "$(dirname "$0")/css"
{
  echo "/*! ds.css — bundle lengkap: tokens + base + components + dashboard + restaurant + static. Satu <link> untuk mockup. */"
  for x in tokens base components dashboard restaurant static; do
    echo
    echo "/* ---------- $x.css ---------- */"
    tail -n +2 "$x.css"
  done
} > ds.css
echo "css/ds.css: $(wc -c < ds.css) bytes"
