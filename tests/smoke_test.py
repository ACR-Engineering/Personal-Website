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
for ref in re.findall(r'(?:src|href)="(assets/[^"]+)"', html):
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
