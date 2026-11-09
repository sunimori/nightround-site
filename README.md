# Nightround website

Self-contained static site. `dist/` is ready to publish with no build command.

To regenerate after changing `content/*.json`, `style.css` or `assets/`, run `python3 build.py`. Python standard library only; no package installation.

English uses `/`; other languages use their BCP 47 locale paths. Each locale includes home, support and privacy pages with reciprocal hreflang links. All user-facing text is pre-rendered; language links preserve the current page. There are no scripts, forms, cookies, analytics or external assets.

The retained `.openai/hosting.json` is managed by the Site owner. Canonical URLs use the intended custom domain `https://nightround.sunimori.com`; deployment and DNS verification are separate.
