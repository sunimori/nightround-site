# Nightround website

Static site for https://nightround.sunimori.com: home, support and privacy pages in 11 languages. GitHub Pages builds and publishes `dist/` on every push to `main` (`.github/workflows/pages.yml`).

- `content/games.json`: this game's copy per language (tagline, intro, features, screenshot captions, facts, purchase line), App Store URL and screenshot list.
- `content/common.json`: shared interface, support and privacy text.
- `assets/`: app icon and screenshots. `style.css`: presentation.

Rebuild and check locally with `python3 build.py && python3 check.py`. Python standard library only; the pages have no scripts, forms, cookies or external assets.

Generated from `websites/` in the GuardRogueGame repository (`python3 websites/build.py nightround`). Edit there and rebuild, so the four game sites stay consistent.
