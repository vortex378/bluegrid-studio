# Builds the ALTUS concept into the folder given as $1 (default: public).
set -e
O=${1:-public}
mkdir -p "$O/assets/fonts" "$O/assets/logos" "$O/assets/work"
VER=${VER:-dev} node src/build.mjs "$O"
cp dist/site.css dist/site.js dist/gl.js media/intro.mp4 media/og.jpg "$O/assets/"
curl -fsSL https://registry.npmjs.org/@fontsource-variable/mona-sans/-/mona-sans-5.3.1.tgz -o m.tgz
mkdir -p mf && tar xzf m.tgz -C mf
cp mf/package/files/mona-sans-latin-standard-normal.woff2 "$O/assets/fonts/mona.woff2"
B=https://altus.al/koncept/assets
L=$O/assets/logos
for f in altus lavender testela flumen crystal plaza lovtaxi eurotaxi mappa tirananews; do curl -fsSL "$B/logos/$f.png" -o "$L/$f.png"; done
curl -fsSL https://jeclaire.com/wp-content/uploads/2025/02/jeclaire-logo.png -o "$L/o-jeclaire.png"
curl -fsSL https://ledismile.com/wp-content/uploads/2025/12/logo-ledismile-1.png -o "$L/o-ledismile.png"
curl -fsSL https://hidrosanitarellaha.al/assets/llaha-logo-color.png -o "$L/o-llaha.png"
curl -fsSL https://evtech.group/wp-content/uploads/2025/10/logo50500.png -o "$L/o-evtech.png"
for f in jeclaire ledismile lavender mappa bujtina flumen selvia final plaza evtech testela llaha lovtaxi crystal eurotaxi tirananews; do curl -fsSL "$B/work/$f.webp" -o "$O/assets/work/$f.webp"; done
U=https://altus.al/wp-content/uploads/2026/09
curl -fsSL "$U/cropped-10-192x192.png" -o "$L/icon.png" || curl -fsSL "$U/cropped-7.png" -o "$L/icon.png" || cp "$L/altus.png" "$L/icon.png"
find "$O" -name "*.html" | sort | xargs sha1sum
sha1sum "$O/assets/site.css" "$O/assets/site.js" "$O/assets/gl.js" "$O/assets/intro.mp4" "$O/assets/og.jpg"
cat "$O/robots.txt"
ls -la "$O/assets/fonts" "$L" "$O/assets/work"
