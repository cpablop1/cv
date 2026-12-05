# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Personal portfolio / CV site for Cruz Pablo Pérez: a static, single-page site in plain HTML, CSS and JavaScript. It has no build step, package manager, linter or tests. It is published on GitHub Pages at `https://cpablop1.github.io/cv/` (see `og:url` in `index.html`), so whatever is pushed to `main` is the live site. All user-facing content is in Spanish (`lang="es"`). Keep new copy in Spanish.

## Workflow rules

- Agent changes go only on the `dev` branch and stay uncommitted. Never run `git commit`, `git merge` or `git push` on any branch: the owner validates the work, then commits, merges and pushes it personally. Merging to `main` is the deploy.
- Convert PDF, DOCX and other binary documents to Markdown with `markitdown` before reading them (for example, `CV Pablo 2.0.pdf`).

## Running locally

Open `index.html` directly in a browser, or serve the folder so relative paths behave like they do on GitHub Pages:

```
python -m http.server 8000
```

## Structure and things to know

- Files: `index.html` (all content), `css/styles.css`, `js/main.js` (loaded with `defer`), `assets/favicon.svg` and `assets/favicon.ico`, `README.md`. No external dependencies: no CDNs, web fonts or frameworks. Keep it that way.
- The content follows a spec the owner wrote: a dark-mode "Arquitecto de Software & Especialista en Ciberseguridad" portfolio. Section order: hero, `#perfil` (profile plus governance cards), `#casos` (three case studies plus "Otros proyectos con demo"), `#habilidades`, `#trayectoria` (experience and education carried over from the old CV), and the footer `#contacto`. The nav's "Seguridad" link targets the AppSec case-study card `#seguridad`.
- `js/main.js` highlights the active nav link by matching section ids against nav hrefs, so a new nav section needs both. Case-study details use native `<details>`; JS only adds "Expandir todo", so the page must keep working without JS.
- `css/styles.css` keeps the spec's palette as custom properties in `:root` (slate 900/800 backgrounds, sky 400 and emerald 500 accents). It is mobile-first, with breakpoints at 768px and 1024px, and honors `prefers-reduced-motion`.
- Education wording: Ingeniería en Sistemas y Ciencias de la Computación (UMG) is "pénsum cerrado", not a completed degree, so never call the owner "Ingeniero en Sistemas". The Maestría en Seguridad Informática is in progress: always show it as "en curso".
- The "Descargar CV" button links to the committed `CV Pablo 2.0.pdf`. Nothing generates it, so when the CV changes the owner replaces the PDF by hand.
- Keep the JSON-LD `Person` block, meta/OG tags and visible content consistent when facts change. The JSON-LD deliberately has no email or phone; the contact channels are WhatsApp, LinkedIn, GitHub and GitLab in the footer.
