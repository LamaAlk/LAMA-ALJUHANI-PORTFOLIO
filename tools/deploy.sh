#!/bin/bash
# Pull latest code, copy dashboards to both Firebase sites, patch main home pages, deploy both.
cd ~/src && git checkout -- . && git pull -q
for f in Dashboard_RUH_H/v4.html chapters/Dashboard_MED_H.html chapters/Dashboard_MED_C.html; do cp ~/src/$f ~/site/public/$f; cp ~/src/$f ~/site2/public/$f; done
python3 ~/src/tools/patch_home.py ~/site/public/index.html ~/site/public/site.html ~/site2/public/index.html ~/site2/public/site.html
python3 ~/src/tools/patch_dashicon.py ~/site/public/index.html ~/site/public/site.html ~/site2/public/index.html ~/site2/public/site.html
python3 ~/src/tools/patch_fill.py ~/site/public/index.html ~/site/public/site.html ~/site2/public/index.html ~/site2/public/site.html
python3 ~/src/tools/patch_pbi.py ~/site/public/index.html ~/site/public/site.html ~/site2/public/index.html ~/site2/public/site.html
python3 ~/src/tools/patch_gallery.py ~/site/public/index.html ~/site/public/site.html ~/site2/public/index.html ~/site2/public/site.html
for g in ~/src/projects/alula/gal-*.webp; do cp $g ~/site/public/projects/alula/; cp $g ~/site2/public/projects/alula/; done
for f in chapters/powerbi-gis.html projects/powerbi-gis.mp4 projects/powerbi-gis-poster.jpg; do mkdir -p ~/site/public/$(dirname $f) ~/site2/public/$(dirname $f); cp ~/src/$f ~/site/public/$f; cp ~/src/$f ~/site2/public/$f; done
cd ~/site && firebase deploy --only hosting --project lama-alkalbi-portfolio 2>&1 | tail -3
cd ~/site2 && firebase deploy --only hosting --project lama-portfolio-gis 2>&1 | tail -3
echo ALLDONE
