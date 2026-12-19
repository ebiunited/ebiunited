# EBI UNITED — group website

Bilingual (English / Arabic) static site for the EBI UNITED group, built with
[Astro](https://astro.build) and deployed to GitHub Pages.

- English: `/` — Arabic: `/ar/`
- Live: https://tariq-assistant.github.io/ebi-united/

## Commands

```bash
npm install
npm run dev      # local preview at /ebi-united/
npm run build    # static output in dist/
npm run og       # regenerate social preview images into public/og/
```

## How it is put together

| Path | What lives there |
| --- | --- |
| `src/data/site.ts` | Brand, contact details, navigation, the company-name switch |
| `src/data/{en,ar}/` | All page copy, one file per language, typed by `src/data/types.ts` |
| `src/components/` | Header, footer, hero, and one renderer for each content block |
| `src/styles/` | Design tokens (colour, type, geometry) and base styles |
| `scripts/og.mjs` | Generates the 1200×630 social preview image for every page |
| `.github/workflows/deploy.yml` | Builds and publishes to GitHub Pages on every push to `main` |

### The company name is one variable

`src/data/site.ts` → `NAME_FORM` is either `'plural'` ("Easy Business
Interactions", as in the official profile) or `'singular'` ("Easy Business
Interaction", as used in an earlier print package). Flip it and every
occurrence follows:

1. the footer copyright line (both languages),
2. the `legalName` field of the Organization structured data on every page,
3. the mobile menu's legal line.

The brand name `EBI UNITED` is separate and does not change.

### Contact details are one block

`src/data/site.ts` → `contact`. The Dubai phone, email and website come from
the company profile; the Cairo office details come from the public company
record cited in the December 2026 brand review. Change them in one place.

### Content a CMS can drive later

Every page is a list of typed blocks (`prose`, `facts`, `cards`, `list`,
`entities`, `sectors`, `media`, `quote`, `notice`, `cta`). Nothing is
hard-coded in a template. To connect a CMS or a database, map one page record
to `Page` and one block to a `Block` variant — the components already render
those shapes.

### What is a placeholder

Anything not confirmed by the company is marked on the page as "To be
confirmed" rather than filled with a plausible guess: client references,
certifications, fleet and tonnage figures, portfolio, board names, the
Egyptian registration number, the Rehladone app links, and the group profile
PDF. Photography is shown as reserved frames, never as stock images passed
off as the group's own operation.

## Identity rules applied

- Palette: navy `#101C30`, gold `#D5B575`, sand `#F5F3EE`, slate `#8C99AC`.
- Gold is an accent: never body text on a light ground (gold 700 `#8A6D34` is
  used there instead), never a large fill, roughly one gold action per screen.
- The mark is one colour and follows the ground (navy on light, gold on navy).
- The mark's chamfer is the site's cut corner; its stroke weight sets rules.
- Arabic: IBM Plex Sans Arabic, display sizes about 12% smaller, line height
  1.55, no letter-spacing. Layout uses logical properties so RTL mirrors.
- Motion: short fades and small translations on scroll only, and
  `prefers-reduced-motion` turns all of it off.

## Domain, canonical URLs and search

The origin lives in exactly one place: the environment read by
`astro.config.mjs`.

| Variable | Default | Meaning |
| --- | --- | --- |
| `SITE_URL` | `https://tariq-assistant.github.io` | Scheme and host, no trailing slash, no path |
| `BASE_PATH` | `/ebi-united` | Path the site is served from; `/` for a domain root |

Everything absolute — canonical, `hreflang`, Open Graph, Twitter, JSON-LD,
`sitemap.xml`, `robots.txt` — is derived from those two at build time by
`src/lib/url.ts`. Nothing is written into the content or hard-coded in a
component. Moving to `ebiunited.com` is therefore one edit in the deploy
workflow:

```yaml
env:
  SITE_URL: https://ebiunited.com
  BASE_PATH: /
```

then a rebuild. No page, file or tag needs touching.

### What ships for search engines and link previews

- Per page: `<title>`, meta description, canonical, `hreflang` en / ar /
  x-default, `robots` (`index, follow, max-image-preview:large`; `noindex,
  follow` on the error page and the redirect stubs).
- Open Graph and Twitter card on every page, with a per-page 1200×630 card,
  its type, dimensions and alt text, plus `og:locale` and `og:see_also` to the
  other language. This is what WhatsApp, Telegram, iMessage, Slack, LinkedIn,
  Facebook, X and Discord read.
- One JSON-LD graph per page: `WebSite`, `Organization` (logo, contact),
  the page itself (`WebPage` / `AboutPage` / `CollectionPage` / `ContactPage`),
  `BreadcrumbList`, and on the two company pages a second `Organization`
  node for the operating company, linked to the group by `parentOrganization`.
- `sitemap.xml` with both languages, `xhtml:link` alternates and `lastmod`;
  `robots.txt` pointing at it; `site.webmanifest` with maskable icons.
- `favicon.ico`, SVG mark, 180px Apple touch icon.

### Preview cards

`gen-og.mjs` renders one card per page per language from the built HTML into
`public/og/`, at 1200×630 JPEG. It reads the title, eyebrow and `h1` from
`dist/`, so a copy change reaches the card on the next run:

```bash
npm run build && node gen-og.mjs && npm run build
```

The layout checks for the file at build time and falls back to the site card
with a console warning if a page has none, so a new page cannot ship a broken
preview.
