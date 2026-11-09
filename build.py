#!/usr/bin/env python3
"""Build four self-contained, dependency-free multilingual support sites."""
from pathlib import Path
import argparse
import html
import json
import shutil
from urllib.parse import quote

ROOT = Path(__file__).resolve().parent
COMMON = json.loads((ROOT / "content/common.json").read_text())
GAMES = json.loads((ROOT / "content/games.json").read_text())
UPDATED = "2026-11-10"
EMAIL = "support@sunimori.com"
PAGES = ("home", "support", "privacy")
STANDALONE = (ROOT / "source-site.json").is_file()


def esc(value):
    return html.escape(str(value), quote=True)


def route(lang, page):
    prefix = "" if lang == "en" else f"/{lang}"
    suffix = "" if page == "home" else f"/{page}"
    return f"{prefix}{suffix}/"


def languages(game):
    return '<ul class="language-names">' + ''.join(
        f'<li lang="{esc(lang)}">{esc(COMMON[lang]["native"])}</li>'
        for lang in game["languages"]
    ) + '</ul>'


def section(title, text):
    return f'<section><h2>{esc(title)}</h2><p>{esc(text)}</p></section>'


def render(game, lang, page):
    t, c = COMMON[lang], game["copy"][lang]
    canonical = game["origin"] + route(lang, page)
    title = c["name"] if page == "home" else f'{c["name"]} — {t[page]}'
    description = c["summary"] if page == "home" else t[f'{page}Intro']
    email_link = f'mailto:{EMAIL}?subject={quote(game["name"] + " Support")}'
    alternate = ''.join(
        f'<link rel="alternate" hreflang="{esc(l)}" href="{esc(game["origin"] + route(l, page))}">'
        for l in game["languages"]
    ) + f'<link rel="alternate" hreflang="x-default" href="{esc(game["origin"] + route("en", page))}">'
    nav = ''.join(
        f'<a href="{route(lang, p)}"' + (' aria-current="page"' if p == page else '') + f'>{esc(t[p])}</a>'
        for p in PAGES
    )
    picker = ''.join(
        f'<a href="{route(l, page)}" lang="{esc(l)}" hreflang="{esc(l)}"'
        + (' aria-current="true"' if l == lang else '') + f'>{esc(COMMON[l]["native"])}</a>'
        for l in game["languages"]
    )
    if page == "home":
        main = f'''<main id="main" class="wrap">
<section class="hero"><div><p class="eyebrow">{esc(t["byline"])}</p><h1>{esc(c["name"])}</h1><p class="genre">{esc(c["genre"])}</p><p class="lead">{esc(c["summary"])}</p><a class="button" href="{route(lang, "support")}">{esc(t["support"])} <span aria-hidden="true">↗</span></a><p class="platform">{esc(t["platform"])}</p></div><figure class="hero-art"><img src="/assets/icon.png" width="1024" height="1024" alt="" fetchpriority="high"></figure></section>
<section class="info-row"><h2>{esc(t["freeFull"])}</h2><p>{esc(c["purchase"])}</p></section>
<section class="info-row"><h2>{esc(t["gameLanguages"])}</h2>{languages(game)}</section>
<section class="contact-band"><div><h2>{esc(t["helpTitle"])}</h2><p>{esc(t["helpText"])}</p></div><a class="button" href="{esc(email_link)}">{esc(t["contact"])} <span aria-hidden="true">↗</span></a></section></main>'''
    else:
        main = f'<main id="main" class="wrap legal"><p class="eyebrow">{esc(c["name"])}</p><h1 class="page-title">{esc(t[page])}</h1>'
        if page == "privacy":
            main += f'<p class="date">{esc(t["updated"])} · <time datetime="{UPDATED}">{UPDATED}</time></p>'
        main += f'<p class="lead">{esc(t[page + "Intro"])}</p>'
        if page == "support":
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
        main += f'<p><a class="email" href="{esc(email_link)}">{EMAIL}</a></p></main>'
    return f'''<!doctype html>
<html lang="{esc(lang)}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="dark"><meta name="theme-color" content="#121a18"><title>{esc(title)} — Sunimori</title><meta name="description" content="{esc(description)}"><link rel="canonical" href="{esc(canonical)}">{alternate}<meta property="og:type" content="website"><meta property="og:title" content="{esc(title)}"><meta property="og:description" content="{esc(description)}"><meta property="og:url" content="{esc(canonical)}"><meta property="og:site_name" content="{esc(game["name"])}"><meta property="og:image" content="{esc(game["origin"])}/assets/icon.png"><link rel="icon" href="/assets/icon.png" type="image/png"><link rel="stylesheet" href="/assets/style.css"></head>
<body style="--accent:{esc(game["accent"])}"><a class="skip" href="#main">{esc(t["skip"])}</a><header class="site-header"><div class="wrap header-row"><a class="wordmark" href="https://sunimori.com/">sunimori<i aria-hidden="true"></i></a><nav aria-label="{esc(c["name"])}">{nav}</nav><details class="languages"><summary>{esc(t["language"])} · {esc(t["native"])}</summary><div class="language-list">{picker}</div></details></div></header>
{main}
<footer class="site-footer"><div class="wrap footer-row"><span>© 2026 Sunimori <span class="divider-dot">·</span> {esc(c["name"])}</span><div class="footer-links"><a href="{route(lang, "support")}">{esc(t["support"])}</a><a href="{route(lang, "privacy")}">{esc(t["privacy"])}</a><a href="{esc(email_link)}">{EMAIL}</a></div></div></footer></body></html>
'''


def build(slug):
    game = GAMES[slug]
    site = ROOT if STANDALONE else ROOT / slug
    dist = site / "dist"
    assets = dist / "assets"
    assets.mkdir(parents=True, exist_ok=True)
    shutil.copyfile(ROOT / "style.css", assets / "style.css")
    shutil.copyfile(ROOT / "assets" / f"{slug}.png", assets / "icon.png")
    urls = []
    for lang in game["languages"]:
        assert set(COMMON[lang]) == set(COMMON["en"]), f"Incomplete shared translation: {lang}"
        assert {"name", "genre", "summary", "purchase"}.issubset(game["copy"][lang]), f"Incomplete product translation: {slug}/{lang}"
        for page in PAGES:
            target = dist / route(lang, page).lstrip("/") / "index.html"
            target.parent.mkdir(parents=True, exist_ok=True)
            target.write_text(render(game, lang, page), encoding="utf-8")
            urls.append(game["origin"] + route(lang, page))
    sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + ''.join(f'<url><loc>{esc(u)}</loc></url>' for u in urls) + '</urlset>\n'
    (dist / "sitemap.xml").write_text(sitemap, encoding="utf-8")
    (dist / "robots.txt").write_text(f'User-agent: *\nAllow: /\nSitemap: {game["origin"]}/sitemap.xml\n', encoding="utf-8")
    (dist / "_headers").write_text('/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n', encoding="utf-8")
    if not STANDALONE:
        (site / "content").mkdir(exist_ok=True)
        (site / "assets").mkdir(exist_ok=True)
        (site / "source-site.json").write_text(json.dumps({"site": slug, "languages": game["languages"]}, indent=2) + "\n")
        (site / "content/games.json").write_text(json.dumps({slug: game}, ensure_ascii=False, indent=2) + "\n")
        (site / "content/common.json").write_text(json.dumps({l: COMMON[l] for l in game["languages"]}, ensure_ascii=False, indent=2) + "\n")
        shutil.copyfile(ROOT / "build.py", site / "build.py")
        shutil.copyfile(ROOT / "style.css", site / "style.css")
        shutil.copyfile(ROOT / "assets" / f"{slug}.png", site / "assets" / f"{slug}.png")
        (site / "README.md").write_text(f'# {game["name"]} website\n\nSelf-contained static site. `dist/` is ready to publish with no build command.\n\nTo regenerate after changing `content/*.json`, `style.css` or `assets/`, run `python3 build.py`. Python standard library only; no package installation.\n\nEnglish uses `/`; other languages use their BCP 47 locale paths. Each locale includes home, support and privacy pages with reciprocal hreflang links. All user-facing text is pre-rendered; language links preserve the current page. There are no scripts, forms, cookies, analytics or external assets.\n\nThe retained `.openai/hosting.json` is managed by the Site owner. Canonical URLs use the intended custom domain `{game["origin"]}`; deployment and DNS verification are separate.\n')
    print(f'{slug}: {len(urls)} pages / {len(game["languages"])} languages → {dist}')


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("sites", nargs="*", metavar="SITE")
    args = parser.parse_args()
    if any(slug not in GAMES for slug in args.sites):
        parser.error("Choose from: " + ", ".join(GAMES))
    for slug in (args.sites or GAMES):
        build(slug)
