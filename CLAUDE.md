# CLAUDE.md: Prospect demo site

This repo is a **concept/demo website** built for a potential client. It is hosted on
GitHub Pages so the prospect can view it at a shareable link. Read this file fully
before making changes.

## Project facts (fill these in for each prospect)

- **Business name:** Digital Fortune Teller (working name from the brief)
- **Industry / what they do:** Entertainment web app: daily fortune, tarot-style card readings (love, career, money, general), random predictions, funny mode, saved favourites, share as image
- **Location / service area:** Online (no physical location)
- **Phone / email to display:** None supplied, so there is no contact section yet
- **Brand colors:** None supplied. Concept palette: midnight #0d0a22, indigo #1a1040, gold #e8c46a, violet #a98bff, rose #ff8fd0
- **Tone:** Mystical and atmospheric, with a playful "funny" mode. Always labelled "for entertainment only"
- **Key goal of the site:** Get visitors to draw a reading, save it and share it as an image

Notes: the app is a single page (`index.html`, `css/styles.css`, `js/main.js`). All fortune text lives in
the `DECK`, `READINGS`, `ORACLE` and `DAILY` arrays at the top of `js/main.js`. Saved readings use
`localStorage` (this device only). Share builds a PNG on a canvas and uses the Web Share API, falling
back to a download.

Extras: a reading is encoded in the link as `?r=<topic><funny>-<cards>-<lines>` (card and line indexes),
so reordering or removing entries in `DECK` or `READINGS` breaks old shared links; add new entries at
the end. The hero crystal ball charges when rubbed and shows an `ORACLE` line inside it. Revealed cards
have a holographic foil that follows the pointer or phone tilt. Sound is synthesised with Web Audio
(no audio files), off by default, toggled from the header.

## Tech rules

- Plain **HTML, CSS and vanilla JavaScript only**. No frameworks, no npm, no build step.
  The site must work by opening `index.html` directly and on GitHub Pages as-is.
- All paths must be **relative** (`css/styles.css`, not `/css/styles.css`), because
  GitHub Pages serves project sites from a subfolder (`username.github.io/repo-name/`).
- Theme the site through the CSS custom properties at the top of `css/styles.css`
  (`--color-*`, `--font-*`). Don't hard-code colors elsewhere.
- Keep `.nojekyll` in the root so GitHub Pages serves files untouched.
- Images go in `assets/img/`. Use compressed `.webp` or `.jpg`, max ~300 KB each,
  and always set `width`, `height`, `alt` and `loading="lazy"` (except the hero image).
- No external dependencies except Google Fonts (already wired up in `index.html`).

## Design and quality bar

- **Mobile-first.** Check every section at 375px wide before calling it done.
- Accessible: semantic landmarks (`header`, `nav`, `main`, `footer`), one `h1`,
  logical heading order, visible focus states, color contrast at WCAG AA or better,
  and the mobile menu must work with keyboard and screen readers.
- Fast: no heavy animation libraries; respect `prefers-reduced-motion`.
- Make it look specific to this business. Avoid generic stock-template layouts:
  pick a layout, imagery style and typography that suit the brand.

## Honesty rules (important)

- This is a **demo**. Keep the "Concept preview" banner and the `noindex` meta tag
  and `robots.txt` until the client signs and the site goes live.
- **Never invent** reviews, testimonials, awards, prices, staff names, certifications
  or statistics. Use clearly marked placeholders (e.g. `[Customer review here]`) or
  only real, public information the business has published.
- Only use the business's logo or photos if they're publicly available and it's
  clear this is a concept for them; otherwise use neutral placeholder images.

## Contact form

The contact section uses `mailto:` and `tel:` links by default (no backend on
GitHub Pages). If a working form is wanted later, use a hosted form service
(e.g. Formspree or Netlify Forms) and note it in the README.

## Git workflow

- Commit in small, descriptive steps (e.g. "Add services section with 6 cards").
- Push to `main`; GitHub Pages deploys from `main` / root.
- Before pushing, re-check: relative paths, no console errors, mobile layout, banner present.

## Going live (when a client signs)

1. Remove the demo banner (`.demo-banner` in `index.html`).
2. Remove `<meta name="robots" content="noindex, nofollow">` and update `robots.txt`
   to allow crawling, and add a `sitemap.xml`.
3. Replace all placeholders with real, client-approved content.
4. Set the canonical URL, Open Graph tags and favicon for the real domain.
5. Move hosting if desired (Netlify / Vercel / Cloudflare Pages connect to this repo).
