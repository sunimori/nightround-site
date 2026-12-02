#!/usr/bin/env python3
"""Check a built game site (or all, from websites/): pages, languages, local links, assets."""
from pathlib import Path
import json
import re
import sys

ROOT = Path(__file__).resolve().parent
STANDALONE = (ROOT / "source-site.json").is_file()
GAMES = json.loads((ROOT / "content/games.json").read_text())
problems = []


def check(slug, game):
    dist = (ROOT if STANDALONE else ROOT / slug) / "dist"
    pages = sorted(dist.rglob("index.html"))
    want = len(game["languages"]) * 3
    if len(pages) != want:
        problems.append(f"{slug}: {len(pages)} pages, expected {want}")
    for page in pages:
        text = page.read_text(encoding="utf-8")
        rel = page.relative_to(dist)
        if text.count("<h1") != 1:
            problems.append(f"{slug}/{rel}: needs exactly one h1")
        if re.search(r"<(script|form|iframe)\b", text):
            problems.append(f"{slug}/{rel}: script/form/iframe found")
        for url in re.findall(r'(?:href|src)="(/[^"]*)"', text):
            path = url.split("?")[0].split("#")[0]
            target = dist / path.lstrip("/")
            if path.endswith("/"):
                target = target / "index.html"
            if not target.exists():
                problems.append(f"{slug}/{rel}: broken local link {url}")
        for url in re.findall(r'url\((/[^)]*)\)', text):
            if not (dist / url.lstrip("/")).exists():
                problems.append(f"{slug}/{rel}: missing background {url}")
        if game.get("store") and rel.parts[-2:-1] != ("privacy",) and game["store"] not in text:
            problems.append(f"{slug}/{rel}: App Store link missing")
    print(f"{slug}: {len(pages)} pages checked")


for slug, game in GAMES.items():
    check(slug, game)
if problems:
    print("\n".join(problems))
    sys.exit(1)
print("OK")
