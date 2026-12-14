#!/usr/bin/env python3
"""Build the Sunimori game websites (home, support, privacy in 12 languages).

Run from websites/ (all sites, or name some) to refresh each site's standalone
copy in websites/<slug>/, or run inside a standalone site to rebuild its dist/.
Python standard library only. Local homepage effects and language menu; no forms, cookies or external assets.
"""
from pathlib import Path
import argparse
import hashlib
import html
import json
import shutil
from urllib.parse import quote

ROOT = Path(__file__).resolve().parent
COMMON = json.loads((ROOT / "content/common.json").read_text(encoding="utf-8"))
GAMES = json.loads((ROOT / "content/games.json").read_text(encoding="utf-8"))
UPDATED = "2026-11-10"
EMAIL = "support@sunimori.com"
PAGES = ("home", "support", "privacy")
# Website locales in language-menu order, shared by every Sunimori site. English is the default
# and lives at /; the others live at /<code>/. A game's own "languages" (in games.json) are the
# languages the game itself ships in; locales it lacks use the English screenshots.
LOCALES = ("en", "zh-Hans", "zh-Hant", "ja", "ko", "es", "fr", "de", "pt-BR", "it", "ru", "ar")
RTL = {"ar"}
STANDALONE = (ROOT / "source-site.json").is_file()
HOME_KEYS = {"name", "genre", "summary", "purchase", "tagline", "intro", "features", "shotCaptions", "facts"}
ARROW = '<svg class="arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12 12 4M6 4h6v6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>'
GLOBE = '<svg class="globe" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4.6" ry="9.5"/><path d="M2.5 12h19"/></svg>'
CHEVRON = '<svg class="chevron" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>'
CHECK = '<svg class="check" viewBox="0 0 24 24" aria-hidden="true"><path d="m4 12 5 5L20 6"/></svg>'


def esc(value):
    return html.escape(str(value), quote=True)


def route(lang, page):
    prefix = "" if lang == "en" else f"/{lang}"
    suffix = "" if page == "home" else f"/{page}"
    return f"{prefix}{suffix}/"


def languages(game):
    return '<ul class="language-names">' + ''.join(
        f'<li lang="{esc(lang)}">{esc(COMMON[lang]["native"])}</li>' for lang in LOCALES if lang in game["languages"]
    ) + '</ul>'


def language_menu(lang, page, t):
    """Globe + short code button opening a 2 × 6 panel (filled column-first, always LTR); see language.js."""
    items = ''.join(
        f'<a href="{route(l, page)}" hreflang="{esc(l)}" lang="{esc(l)}"' + (' aria-current="true"' if l == lang else '')
        + f'><span dir="auto">{esc(COMMON[l]["native"])}</span>{CHECK}</a>' for l in LOCALES
    )
    return (f'<div class="locale"><button class="locale-button" type="button" aria-expanded="false" aria-controls="languages" '
            f'aria-label="{esc(t["language"])}: {esc(t["native"])}">{GLOBE}<span class="locale-code">{esc(t["short"])}</span>{CHEVRON}</button>'
            f'<div class="language-list" id="languages" role="group" aria-label="{esc(t["language"])}" dir="ltr">{items}</div></div>')


def section(title, text):
    return f'<section><h2>{esc(title)}</h2><p>{esc(text)}</p></section>'


def cta(game, t):
    if game.get("store"):
        return (f'<a class="store-button" href="{esc(game["store"])}" rel="noopener">'
                f'<span><b>{esc(t["appStore"])}</b><small>{esc(t["appStoreSub"])}</small></span>{ARROW}</a>')
    return f'<span class="soon-pill"><i aria-hidden="true"></i>{esc(t["comingSoon"])}</span>'


def shots_lang(game, lang):
    return lang if lang in game["languages"] else "en"


def shot(c, lang, i, s, eager=False):
    load = 'fetchpriority="high"' if eager else 'loading="lazy" decoding="async"'
    return f'<img src="/assets/shots/{lang}/{esc(s["file"])}" width="{s["w"]}" height="{s["h"]}" alt="{esc(c["shotCaptions"][i])}" {load}>'


def home(game, lang, t, c, email_link):
    shots, shot_dir = game["shots"], shots_lang(game, lang)
    facts = ''.join(f'<li>{esc(f)}</li>' for f in c["facts"])
    features = ''.join(
        f'<article class="feature"><span class="feature-no">{n:02d}</span><h3>{esc(f["title"])}</h3><p>{esc(f["text"])}</p></article>'
        for n, f in enumerate(c["features"], 1)
    )
    gallery = ''.join(
        f'<figure class="shot"><div class="phone">{shot(c, shot_dir, i, s)}</div><figcaption>{esc(c["shotCaptions"][i])}</figcaption></figure>'
        for i, s in enumerate(shots)
    )
    support_link = f'<a class="ghost-link" href="{route(lang, "support")}">{esc(t["support"])}{ARROW}</a>'
    return f'''<main id="main">
<section class="hero"><div class="hero-bg" aria-hidden="true" style="background-image:url(/assets/shots/{shot_dir}/{esc(shots[0]["file"])})"></div><div class="wrap hero-grid">
<div class="hero-copy"><p class="eyebrow">{esc(c["genre"])}</p><h1>{esc(c["name"])}</h1><p class="tagline">{esc(c["tagline"])}</p><p class="lead">{esc(c["intro"])}</p>
<div class="hero-actions">{cta(game, t)}{support_link}</div><ul class="facts">{facts}</ul></div>
<div class="hero-visual"><div class="phone phone-hero">{shot(c, shot_dir, 0, shots[0], eager=True)}</div><img class="hero-icon" src="/assets/icon-320.webp" width="320" height="320" alt=""></div>
</div></section>
<section class="band wrap" aria-labelledby="shots-title"><div class="band-head"><p class="kicker">01</p><h2 id="shots-title">{esc(t["shotsTitle"])}</h2></div><div class="gallery" tabindex="0">{gallery}</div></section>
<section class="band wrap" aria-labelledby="features-title"><div class="band-head"><p class="kicker">02</p><h2 id="features-title">{esc(t["featuresTitle"])}</h2></div><div class="features">{features}</div></section>
<section class="band wrap split"><div class="band-head"><p class="kicker">03</p><h2>{esc(t["freeFull"])}</h2></div><div class="split-body"><p class="big-text">{esc(c["purchase"])}</p><h3 class="mini-title">{esc(t["gameLanguages"])}</h3>{languages(game)}</div></section>
<section class="wrap closing"><div class="closing-card"><img class="closing-icon" src="/assets/icon-320.webp" width="320" height="320" alt="" loading="lazy"><h2>{esc(t["closingTitle"])}</h2><p>{esc(c["summary"])}</p><div class="hero-actions center">{cta(game, t)}</div>
<p class="closing-help">{esc(t["helpTitle"])} <a href="{esc(email_link)}">{esc(t["contact"])}</a> · <a href="https://sunimori.com/#products">{esc(t["moreGames"])}</a></p></div></section>
</main>'''


def legal(game, lang, page, t, c, email_link):
    main = f'<main id="main" class="wrap legal"><p class="eyebrow">{esc(c["name"])}</p><h1 class="page-title">{esc(t[page])}</h1>'
    if page == "privacy":
        main += f'<p class="date">{esc(t["updated"])} · <time datetime="{UPDATED}" dir="ltr">{UPDATED}</time></p>'
    main += f'<p class="lead">{esc(t[page + "Intro"])}</p>'
    if page == "support":
        if game.get("store"):
            main += f'<p class="legal-cta">{cta(game, t)}</p>'
        main += f'<p class="game-note">{esc(c["purchase"])}</p>'
        main += section(t["purchasesTitle"], t["purchasesText"])
        main += section(t["savesTitle"], t["savesText"])
        main += f'<section><h2>{esc(t["gameLanguages"])}</h2><p>{esc(t["languageText"])}</p>{languages(game)}</section>'
        main += section(t["contactTitle"], t["contactText"])
    else:
        for key in ("collection", "apple", "email", "website"):
            main += section(t[key + "Title"], t[key + "Text"])
            if key == "apple":
                main += f'<p><a href="https://www.apple.com/legal/privacy/">{esc(t["applePolicy"])}</a></p>'
        main += f'<section><h2>{esc(t["manageTitle"])}</h2>'
        if c.get("reset"):
            main += f'<p>{esc(c["reset"])}</p>'
        main += f'<p>{esc(t["manageText"])}</p></section>'
    return main + f'<p><a class="email" href="{esc(email_link)}">{EMAIL}</a></p></main>'


def render(game, lang, page, showcase=""):
    t, c = COMMON[lang], game["copy"][lang]
    canonical = game["origin"] + route(lang, page)
    title = f'{c["name"]} — {c["tagline"]}' if page == "home" else f'{c["name"]} — {t[page]}'
    description = c["intro"] if page == "home" else t[f'{page}Intro']
    email_link = f'mailto:{EMAIL}?subject={quote(game["name"] + " Support")}'
    alternate = ''.join(
        f'<link rel="alternate" hreflang="{esc(l)}" href="{esc(game["origin"] + route(l, page))}">' for l in LOCALES
    ) + f'<link rel="alternate" hreflang="x-default" href="{esc(game["origin"] + route("en", page))}">'
    nav = ''.join(
        f'<a href="{route(lang, p)}"' + (' aria-current="page"' if p == page else '') + f'>{esc(t[p])}</a>' for p in PAGES
    )
    main = home(game, lang, t, c, email_link) if page == "home" else legal(game, lang, page, t, c, email_link)
    store_meta = f'<meta name="apple-itunes-app" content="app-id={game["store"].rsplit("id", 1)[1]}">' if game.get("store") else ''
    direction = "rtl" if lang in RTL else "ltr"
    showcase = showcase if page == 'home' else ''
    return f'''<!doctype html>
<html lang="{esc(lang)}" dir="{direction}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="dark"><meta name="theme-color" content="{esc(game["bg"])}"><title>{esc(title)}</title><meta name="description" content="{esc(description)}">{store_meta}<link rel="canonical" href="{esc(canonical)}">{alternate}<meta property="og:type" content="website"><meta property="og:title" content="{esc(title)}"><meta property="og:description" content="{esc(description)}"><meta property="og:url" content="{esc(canonical)}"><meta property="og:site_name" content="{esc(game["name"])}"><meta property="og:image" content="{esc(game["origin"])}/assets/icon.png"><link rel="icon" href="/assets/icon-64.png" type="image/png"><link rel="apple-touch-icon" href="/assets/icon-180.png"><link rel="stylesheet" href="/assets/style.css?v={esc(game["version"])}"><script src="/assets/language.js?v={esc(game["version"])}" defer></script>{showcase}</head>
<body class="page-{page}" style="--accent:{esc(game["accent"])};--bg:{esc(game["bg"])}"><a class="skip" href="#main">{esc(t["skip"])}</a><header class="site-header"><div class="wrap header-row"><a class="brand" href="{route(lang, "home")}"><img src="/assets/icon-320.webp" width="320" height="320" alt="">{esc(c["name"])}</a><nav aria-label="{esc(c["name"])}">{nav}</nav>{language_menu(lang, page, t)}</div></header>
{main}
<footer class="site-footer"><div class="wrap footer-row"><span>© 2026 <a href="https://sunimori.com/">Sunimori</a> <span class="divider-dot">·</span> {esc(t["byline"])}</span><div class="footer-links"><a href="{route(lang, "support")}">{esc(t["support"])}</a><a href="{route(lang, "privacy")}">{esc(t["privacy"])}</a><a href="{esc(email_link)}">{EMAIL}</a></div></div></footer></body></html>
'''


def showcase_links(src):
    """The homepage's showcase files. Browsers keep files for a while, so the script and stylesheet are linked with
    a hash of their content (line endings ignored, so every platform builds the same pages): a new showcase never
    meets an old file."""
    def stamp(name):
        data = (src / "showcase" / name).read_bytes().replace(b"\r\n", b"\n")
        return f"/assets/showcase/{name}?v={hashlib.sha256(data).hexdigest()[:10]}"
    return (f'<link rel="preload" as="image" href="/assets/showcase/cover.webp"><link rel="stylesheet" data-showcase '
            f'media="not all" href="{stamp("home.css")}"><script src="{stamp("home.js")}" defer></script>')


from help_center import HelpCenter


def build(slug):
    game = GAMES[slug]
    site = ROOT if STANDALONE else ROOT / slug
    src = ROOT / "assets" if STANDALONE else ROOT / "assets" / slug
    dist = site / "dist"
    if dist.exists():
        shutil.rmtree(dist)
    shutil.copytree(src, dist / "assets")
    links = showcase_links(src)
    center = HelpCenter(dist, slug, game["name"], game["store"], game=True)
    shutil.copyfile(ROOT / "style.css", dist / "assets/style.css")
    shutil.copyfile(ROOT / "language.js", dist / "assets/language.js")
    assert set(game["languages"]) <= set(LOCALES), f"{slug}: game language without a website locale"
    for lang in {shots_lang(game, l) for l in LOCALES}:
        for s in game["shots"]:
            assert (src / "shots" / lang / s["file"]).is_file(), f"missing shot {slug}/{lang}/{s['file']}"
    urls = []
    for lang in LOCALES:
        assert set(COMMON[lang]) == set(COMMON["en"]), f"Incomplete shared translation: {lang}"
        c = game["copy"][lang]
        missing = HOME_KEYS - set(c)
        assert not missing, f"{slug}/{lang} missing {missing}"
        assert len(c["shotCaptions"]) == len(game["shots"]), f"{slug}/{lang}: captions vs shots"
        for page in PAGES:
            target = dist / route(lang, page).lstrip("/") / "index.html"
            target.parent.mkdir(parents=True, exist_ok=True)
            doc = render(game, lang, page, links)
            if page != "home":
                doc = center.render(doc, page, lang)
            target.write_text(doc, encoding="utf-8")
            urls.append(game["origin"] + route(lang, page))
    (dist / "sitemap.xml").write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + ''.join(f'<url><loc>{esc(u)}</loc></url>' for u in urls) + '</urlset>\n', encoding="utf-8")
    (dist / "robots.txt").write_text(f'User-agent: *\nAllow: /\nSitemap: {game["origin"]}/sitemap.xml\n', encoding="utf-8")
    (dist / "CNAME").write_text(game["origin"].split("//", 1)[1] + "\n", encoding="utf-8")
    (dist / ".nojekyll").write_text("", encoding="utf-8")
    shutil.copyfile(dist / "index.html", dist / "404.html")
    if not STANDALONE:
        for name in ("content", ".github/workflows"):
            (site / name).mkdir(parents=True, exist_ok=True)
        (site / "source-site.json").write_text(json.dumps({"site": slug, "languages": list(LOCALES)}, indent=2) + "\n", encoding="utf-8")
        (site / "content/games.json").write_text(json.dumps({slug: game}, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        (site / "content/common.json").write_text(json.dumps({l: COMMON[l] for l in sorted(LOCALES)}, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        shutil.copytree(ROOT / "help", site / "help", dirs_exist_ok=True)
        for name in ("build.py", "check.py", "style.css", "language.js", "help_center.py"):
            shutil.copyfile(ROOT / name, site / name)
        if (site / "assets").exists():
            shutil.rmtree(site / "assets")
        shutil.copytree(src, site / "assets")
        if (site / ".openai").exists():
            shutil.rmtree(site / ".openai")
        (site / ".github/workflows/pages.yml").write_text(PAGES_YML.replace("{name}", game["name"]), encoding="utf-8")
        (site / ".gitignore").write_text(".DS_Store\n__pycache__/\n", encoding="utf-8")
        (site / "README.md").write_text(README.format(name=game["name"], origin=game["origin"], slug=slug), encoding="utf-8")
    print(f'{slug}: {len(urls)} pages / {len(LOCALES)} languages -> {dist}')


PAGES_YML = """name: Publish {name} website
on:
  push:
    branches: [main]
  workflow_dispatch:
permissions:
  contents: read
  pages: write
  id-token: write
concurrency:
  group: pages
  cancel-in-progress: false
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v6
        with:
          persist-credentials: false
      - uses: actions/setup-python@v6
        with:
          python-version: '3.12'
      - run: python3 build.py
      - run: python3 check.py
      - uses: actions/configure-pages@v6
      - uses: actions/upload-pages-artifact@v5
        with:
          path: dist
  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - name: Deploy
        id: deployment
        uses: actions/deploy-pages@v5
"""

README = """# {name} website

Static site for {origin}: home, support and privacy pages in 12 languages (English at `/`, the others at `/<code>/`; Arabic is right-to-left). GitHub Pages builds and publishes `dist/` on every push to `main` (`.github/workflows/pages.yml`).

- `content/games.json`: this game's copy per language (tagline, intro, features, screenshot captions, facts, purchase line), App Store URL, screenshot list and the languages the game itself ships in.
- `content/common.json`: shared interface, support and privacy text.
- `assets/`: app icon and screenshots. `style.css`: presentation. `language.js`: the language menu (keyboard and open/close only; it stores nothing and never reads the browser language).

Rebuild and check locally with `python3 build.py && python3 check.py`. Python standard library only; `assets/showcase/` enhances the homepage and `language.js` powers the language menu, and the pages have no forms, cookies or external assets.

Generated from `websites/` in the GuardRogueGame repository (`python3 websites/build.py {slug}`). Edit there and rebuild, so the four game sites stay consistent.
"""


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("sites", nargs="*", metavar="SITE")
    args = parser.parse_args()
    if any(slug not in GAMES for slug in args.sites):
        parser.error("Choose from: " + ", ".join(GAMES))
    for slug in (args.sites or GAMES):
        build(slug)
