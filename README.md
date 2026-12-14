# Nightround website

Static site for https://nightround.sunimori.com: home, support and privacy pages in 12 languages (English at `/`, the others at `/<code>/`; Arabic is right-to-left). GitHub Pages builds and publishes `dist/` on every push to `main` (`.github/workflows/pages.yml`).

- `content/games.json`: this game's copy per language (tagline, intro, features, screenshot captions, facts, purchase line), App Store URL, screenshot list and the languages the game itself ships in.
- `content/common.json`: shared interface, support and privacy text.
- `assets/`: app icon and screenshots. `style.css`: presentation. `language.js`: the language menu (keyboard and open/close only; it stores nothing and never reads the browser language).

Rebuild and check locally with `python3 build.py && python3 check.py`. Python standard library only; `assets/showcase/` enhances the homepage and `language.js` powers the language menu, and the pages have no forms, cookies or external assets.

Generated from `websites/` in the GuardRogueGame repository (`python3 websites/build.py nightround`). Edit there and rebuild, so the four game sites stay consistent.
