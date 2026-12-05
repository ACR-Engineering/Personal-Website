"""Smoke test for the static portfolio site.

Checks that every local file the page references exists and that config.js
still has the sections app.js reads. Run: python tests/smoke_test.py
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
failures = []


def check(cond, msg):
    print(("PASS " if cond else "FAIL ") + msg)
    if not cond:
        failures.append(msg)


html = (ROOT / "index.html").read_text(encoding="utf-8")
for ref in re.findall(r'(?:src|href)="(assets/[^"?]+)(?:\?v=[^"]*)?"', html):
    check((ROOT / ref).is_file(), f"index.html reference exists: {ref}")

for f in [".nojekyll", "README.md", "CHANGELOG.md"]:
    check((ROOT / f).is_file(), f"{f} present")

config = (ROOT / "assets/js/config.js").read_text(encoding="utf-8")
for key in ["profile:", "hero:", "background:", "tools:", "stats:", "projects:",
            "software:", "credentials:", "services:", "portfolio:", "about:"]:
    check(key in config, f"config.js has {key[:-1]}")

check(re.search(r'mode:\s*"(mesh|contour|grid)"', config) is not None, "background mode is valid")

code_only = re.sub(r"/\*.*?\*/|//[^\n]*", "", config, flags=re.S)
for img in re.findall(r'(?:photo|image):\s*"([^"]+)"', code_only):
    check((ROOT / img).is_file(), f"config image exists: {img}")

certs = re.findall(r'file:\s*"([^"]+)"', code_only)
check(len(certs) > 0, f"config lists {len(certs)} certificate images")
for f in certs:
    check((ROOT / "assets/img/certificates" / f).is_file(), f"certificate image exists: {f}")

app = (ROOT / "assets/js/app.js").read_text(encoding="utf-8")
pages = int(re.search(r"pages:\s*(\d+)", config.split("portfolio: {")[1]).group(1))
for n in range(1, pages + 1):
    check((ROOT / f"assets/img/portfolio/page-{n:02d}.webp").is_file(), f"portfolio page {n} image exists")

# v0.17.0 audit fixes: static text in step with config, cache-busting version, SEO files
html = (ROOT / "index.html").read_text(encoding="utf-8")
version = re.search(r'version: "([^"]+)"', config).group(1)
check(html.count(f"?v={version}") == 4, f"index.html asset links carry ?v={version}")
hero = re.search(r'hero: \{\s*title: "([^"]+)"', config).group(1)
check(f"<h1>{hero}</h1>" in html, "index.html static hero matches config hero.title")
intro = re.search(r'intro: "(.*?)",\n', config).group(1)
check(intro in html, "index.html static About text matches config about.intro")
for f in ["robots.txt", "404.html", "assets/img/og-card.jpg", "assets/img/favicon-32.png", "assets/img/apple-touch-icon.png"]:
    check((ROOT / f).is_file(), f"file exists: {f}")
for img in re.findall(r'image: "(assets/img/projects/[^"]+)\.webp"', config):
    check((ROOT / f"{img}-sm.webp").is_file(), f"project thumbnail exists: {img}-sm.webp")
check("pageMeta" in config, "config has pageMeta (per-page titles)")
# v0.17.1 live address: share and search tags must be absolute and agree
LIVE = re.search(r'<link rel="canonical" href="([^"]+)"', html)
check(bool(LIVE) and LIVE.group(1).startswith("https://"), "index.html has an absolute canonical URL")
if LIVE:
    live = LIVE.group(1)
    check(f'property="og:url" content="{live}"' in html, "og:url matches canonical")
    check(f'content="{live}assets/img/og-card.jpg"' in html, "og:image / twitter:image are absolute")
    check(f"<loc>{live}</loc>" in (ROOT / "sitemap.xml").read_text(encoding="utf-8"), "sitemap.xml lists the live URL")
    check(f"Sitemap: {live}sitemap.xml" in (ROOT / "robots.txt").read_text(encoding="utf-8"), "robots.txt points to the sitemap")
    cname = ROOT / "CNAME"
    host = live.split("/")[2]
    check(not cname.is_file() or cname.read_text(encoding="utf-8").strip() == host, f"CNAME matches the live host ({host})")

for photo in re.findall(r'photo: "([^"]+)"', config):
    check((ROOT / photo).is_file(), f"profile photo exists: {photo}")

for shot in re.findall(r'image: "(assets/img/software/[^"]+)"', config):
    check((ROOT / shot).is_file(), f"software screenshot exists: {shot}")

for logo in re.findall(r'logo: "(assets/[^"]+)"', config):
    check((ROOT / logo).is_file(), f"logo exists: {logo}")

for route in ["projects", "services", "software", "credentials", "portfolio", "about", "contact"]:
    check(f'["{route}"' in app and re.search(rf"\b{route}:", app) is not None, f"route #{route} defined and in nav")

print(f"\n{'ALL PASSED' if not failures else f'{len(failures)} FAILED'}")
sys.exit(1 if failures else 0)
