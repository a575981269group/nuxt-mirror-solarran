# solarran 鈥?full static mirror

1:1 static copy of https://www.solarran.com/ with the original URL structure preserved.

- Pages: 700
- Assets: 1
- Every same-origin link is rewritten to /solarran/..., every image/css/js/font is stored locally
- Un-archived deep paths land on 404.html, which bounces to the closest archived section
- Pure static files: serve the repo root with any web server under the prefix /solarran/

Built with mirror_site.py (crawler: sitemap + navigation BFS + link backfill).
