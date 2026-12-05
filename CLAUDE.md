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

- `index.html` holds all content. Sections are anchored by `id` (`inicio`, `sobre-mi`, `experiencia`, `educacion`, `cursos`, `habilidades`, `proyectos`). The navbar links only to a subset of them. `script.js` highlights the active nav link by matching `section[id]` against `.nav-link` hrefs, so a new section that should appear in the nav needs both pieces.
- Only the hero and "Sobre Mí" sections use the newer portfolio layout (`.container`, `.section-header`, hero/about classes). The later sections (experience, education, courses, skills, projects) still use the older CV markup (`.experience-item`, `.education-item`, `.skill-category`, `.project-card`), styled under "Existing styles for other sections" and later in `styles.css`. The site is partway through a move from CV to portfolio, per recent commits.
- `styles.css` sets theme colors as CSS variables in `:root`. Each block has its own `@media (max-width: 768px)` rules, and there is a `prefers-reduced-motion` block.
- `script.js` runs inside one `DOMContentLoaded` handler: scroll fade-in for every `section`, the mobile nav toggle, smooth anchor scrolling, the navbar style on scroll and active-link highlighting. Several functions are scaffolding for elements that don't exist yet (`.filter-btn` project filter, `#contact-form`, `img[data-src]` lazy loading, a disabled typewriter effect) and do nothing today.
- The "📥 CV" button links to the committed file `CV Pablo 2.0.pdf`; nothing generates it at runtime. jsPDF is still loaded from a CDN and `script.js` checks that it loaded, but it is never used to make a PDF. When the CV content changes, the PDF must be regenerated and replaced by hand.
- The JSON-LD `Person` block in `<head>` still has placeholder `email` and `telephone` values. The real contact channel is the WhatsApp link in the hero. Keep the JSON-LD, meta tags and visible content in step when facts change (years of experience, job title, skills).
