#!/usr/bin/env python3
"""Check a built game site (or all, from websites/): pages, languages, language menu, local links, assets."""
from pathlib import Path
import json
import re
import sys

ROOT = Path(__file__).resolve().parent
STANDALONE = (ROOT / "source-site.json").is_file()
GAMES = json.loads((ROOT / "content/games.json").read_text(encoding="utf-8"))
# The shared Sunimori language spec: menu order, native label, short code. Arabic is right-to-left.
SPEC = (
    ("en", "English", "EN"), ("zh-Hans", "简体中文", "简中"), ("zh-Hant", "繁體中文", "繁中"),
    ("ja", "日本語", "JA"), ("ko", "한국어", "KO"), ("es", "Español", "ES"),
    ("fr", "Français", "FR"), ("de", "Deutsch", "DE"), ("pt-BR", "Português (Brasil)", "PT"),
    ("it", "Italiano", "IT"), ("ru", "Русский", "RU"), ("ar", "العربية", "AR"),
)
LOCALES = [code for code, _, _ in SPEC]
NATIVE = {code: name for code, name, _ in SPEC}
SHORT = {code: short for code, _, short in SPEC}
RTL = {"ar"}
PAGES = ("home", "support", "privacy")
SCRIPT = re.compile(r'<script src="/assets/language\.js\?v=[^"]+" defer></script>')
HELP = re.compile(r'<script src="/assets/showcase/help\.js\?v=[0-9a-f]{10}" defer></script>')
HELP_STYLE = re.compile(r'<link rel="stylesheet" href="/assets/showcase/help\.css\?v=[0-9a-f]{10}">')
SCENE = re.compile(r'<script src="/assets/showcase/home\.js\?v=[0-9a-f]{10}" defer></script>')
SCENE_STYLE = re.compile(r'<link rel="stylesheet" data-showcase media="not all" href="/assets/showcase/home\.css\?v=[0-9a-f]{10}">')
problems = []
sys.stdout.reconfigure(errors="backslashreplace")  # problem lines may hold Arabic or CJK text


def route(lang, page):
    return ("" if lang == "en" else f"/{lang}") + ("" if page == "home" else f"/{page}") + "/"


def locate(rel):
    """dist-relative index.html path -> (locale, page)."""
    parts = list(rel.parts[:-1])
    lang = parts.pop(0) if parts and parts[0] in LOCALES else "en"
    return lang, (parts[0] if parts else "home")


def check_menu(where, text, lang, page):
    direction = "rtl" if lang in RTL else "ltr"
    html_tag = re.search(r'<html lang="([^"]+)" dir="([^"]+)">', text)
    if not html_tag or html_tag.groups() != (lang, direction):
        problems.append(f"{where}: <html> lang/dir is {html_tag and html_tag.groups()}, expected {lang}/{direction}")
    button = re.search(r'<button class="locale-button" type="button" aria-expanded="false" aria-controls="languages" aria-label="([^"]+)">'
                       r'<svg class="globe"[^>]*>.*?</svg><span class="locale-code">([^<]+)</span><svg class="chevron"', text)
    if not button:
        problems.append(f"{where}: language button missing or malformed")
    else:
        if not button.group(1).endswith(f": {NATIVE[lang]}"):
            problems.append(f"{where}: language button label {button.group(1)!r}")
        if button.group(2) != SHORT[lang]:
            problems.append(f"{where}: language button shows {button.group(2)!r}, expected {SHORT[lang]!r}")
    panels = re.findall(r'<div class="language-list" id="languages" role="group" aria-label="[^"]+" dir="ltr">(.*?)</div>', text)
    if len(panels) != 1:
        problems.append(f"{where}: expected one LTR language panel, found {len(panels)}")
        return
    items = re.findall(r'<a href="([^"]+)" hreflang="([^"]+)" lang="\2"( aria-current="true")?><span dir="auto">([^<]+)</span><svg class="check"', panels[0])
    if [code for _, code, _, _ in items] != LOCALES:
        problems.append(f"{where}: menu order {[code for _, code, _, _ in items]}, expected {LOCALES}")
    for href, code, current, name in items:
        if name != NATIVE.get(code):
            problems.append(f"{where}: menu label {name!r} for {code}")
        if href != route(code, page):
            problems.append(f"{where}: menu link {href} for {code}, expected {route(code, page)}")
        if bool(current) != (code == lang):
            problems.append(f"{where}: aria-current wrong on {code}")
    alternates = re.findall(r'<link rel="alternate" hreflang="([^"]+)"', text)
    if alternates != LOCALES + ["x-default"]:
        problems.append(f"{where}: hreflang alternates {alternates}")


def check(slug, game):
    dist = (ROOT if STANDALONE else ROOT / slug) / "dist"
    pages = sorted(dist.rglob("index.html"))
    want = len(LOCALES) * len(PAGES)
    if len(pages) != want:
        problems.append(f"{slug}: {len(pages)} pages, expected {want}")
    script = dist / "assets/language.js"
    if not script.is_file():
        problems.append(f"{slug}: assets/language.js missing")
    elif re.search(r"navigator\.languages?|localStorage|sessionStorage|document\.cookie|location\.(?:replace|assign|href\s*=)", script.read_text(encoding="utf-8")):
        problems.append(f"{slug}: language.js must not detect, store or redirect by language")
    for page in pages:
        text = page.read_text(encoding="utf-8")
        rel = page.relative_to(dist)
        lang, kind = locate(rel)
        if text.count("<h1") != 1:
            problems.append(f"{slug}/{rel}: needs exactly one h1")
        # Only the homepage may load the additional local showcase script.
        # Its script and stylesheet carry a content hash, so a new showcase never meets an old cached file.
        if len(SCENE.findall(text)) != int(kind == "home") or len(SCENE_STYLE.findall(text)) != int(kind == "home"):
            problems.append(f"{slug}/{rel}: unexpected showcase script or stylesheet (each needs ?v=<hash>)")
        if len(HELP.findall(text)) != int(kind != "home") or len(HELP_STYLE.findall(text)) != int(kind != "home"):
            problems.append(f"{slug}/{rel}: unexpected support script or stylesheet (each needs ?v=<hash>)")
        scripts = re.findall(r"<script\b", HELP.sub("", SCENE.sub("", text)))
        if re.search(r"<(form|iframe)\b", text) or len(scripts) != 1 or len(SCRIPT.findall(text)) != 1:
            problems.append(f"{slug}/{rel}: unexpected script outside the menu and approved page scripts; no form/iframe")
        check_menu(f"{slug}/{rel}", text, lang, kind)
        # The 1024-pixel icon.png is only for link previews (og:image): browsers would download all of it for an
        # icon shown at 34-112 pixels, so pages use icon-320.webp, icon-64.png (tab) and icon-180.png (home screen).
        if re.search(r'(?:src|href)="/assets/icon\.png"', text):
            problems.append(f"{slug}/{rel}: loads the full-size icon.png; use icon-320.webp, icon-64.png or icon-180.png")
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
    sitemap = re.findall(r"<loc>([^<]+)</loc>", (dist / "sitemap.xml").read_text(encoding="utf-8"))
    if sorted(sitemap) != sorted(game["origin"] + route(l, p) for l in LOCALES for p in PAGES):
        problems.append(f"{slug}: sitemap.xml does not list every page in every locale")
    if STANDALONE and json.loads((ROOT / "source-site.json").read_text(encoding="utf-8")).get("languages") != LOCALES:
        problems.append(f"{slug}: source-site.json languages differ from the locale spec")
    print(f"{slug}: {len(pages)} pages checked")


for slug, game in GAMES.items():
    check(slug, game)
if problems:
    print("\n".join(problems))
    sys.exit(1)
print("OK")
