# What Media Is and What Makes News Popular

A static GitHub Pages site for the research wiki on how news is defined, how outlets are paid, what makes a story travel, and which of those practices are documented.

The published site is meant to run at [https://acolyer13.github.io/media-and-news/](https://acolyer13.github.io/media-and-news/). It uses hash routes (`#/...`) and relative asset paths so it works under that project URL.

## Build

The compiler uses only Node.js built-in modules. No npm install is required.

```bash
node scripts/build.js
```

That writes `_site/`, including `_site/index.html` and `_site/.nojekyll`. Serve the folder with any static file server:

```bash
python3 -m http.server 8080 --directory _site
```

Then open [http://127.0.0.1:8080/](http://127.0.0.1:8080/).

## What is compiled

`scripts/build.js` reads an explicit allowlist of markdown files:

- `research/research-brief.md`
- `research/wiki/index.md` and `research/wiki/log.md`
- 8 syntheses (`q1`–`q8`)
- 137 sources
- 30 entities
- 6 concepts

Lab scripts, `program.md`, and other files outside that allowlist are not published.

## Research

`research/` uses the shared method. `raw/` is human-owned, `wiki/` is the compiled notes, and `program.md` is a blocked draft. Do not run `research/lab`. The rules are in `research/AGENTS.md`.
