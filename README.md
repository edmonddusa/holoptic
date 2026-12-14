# holoptic.org

Corporate website for **Holoptic Kft.**, live at <https://holoptic.org>.

The site is a single-page React app built with Vite, served as static files from GitHub Pages.

## Tech stack

| Area      | Tool                                        |
| --------- | ------------------------------------------- |
| UI        | React 18                                    |
| Routing   | React Router 6 (`BrowserRouter`)            |
| Build     | Vite 5 with `@vitejs/plugin-react`          |
| Styling   | One plain CSS file (`src/index.css`)        |
| Fonts     | Google Fonts: DM Sans and Libre Baskerville |
| Analytics | Umami Cloud                                 |
| Hosting   | GitHub Pages, deployed by GitHub Actions    |

## Requirements

- Node.js 24 (the version CI uses)
- npm (comes with Node)

## Getting started

```bash
npm install
npm run dev
```

The dev server runs at <http://localhost:5173> and reloads as you edit.

## Scripts

| Command           | What it does                                                                                                                    |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| `npm run dev`     | Starts the Vite dev server.                                                                                                     |
| `npm run build`   | Builds the production site into `dist/`, then pre-renders every page in every language to static HTML (see [Routing](#routing-on-github-pages)). |
| `npm run preview` | Serves the built `dist/` folder locally, so you can check it before deploying.                                                  |

### Formatting

Prettier is a dev dependency, but there's no config file or npm script for it, so it runs with its default settings:

```bash
npx prettier --write src index.html
```

## Project structure

```
.
├── index.html               # HTML shell: SEO, Open Graph/Twitter, JSON-LD, Umami
├── vite.config.js           # Vite config (base "/", output in dist/)
├── public/                  # Copied unchanged to the root of dist/
│   ├── CNAME                # Custom domain for GitHub Pages
│   └── images/              # Logos, background photos, social preview image
├── src/
│   ├── main.jsx             # Entry point: mounts <App/> and imports index.css
│   ├── App.jsx              # Route table (one tree, optional language prefix) and PAGES list
│   ├── entry-server.jsx     # Build-time entry that renders one URL to HTML
│   ├── index.css            # All site styles
│   ├── i18n/
│   │   ├── languages.js     # Supported languages, URL helpers, language detection
│   │   ├── I18n.jsx         # LangLayout route element, useI18n(), document language/SEO tags
│   │   └── en.js … es.js    # One dictionary per language (en.js is the master copy)
│   ├── components/
│   │   ├── Layout.jsx       # Header, page content, Footer; scrolls to top on page change
│   │   ├── Header.jsx       # Logo, navigation, mobile menu, language switcher
│   │   ├── LanguageSwitcher.jsx
│   │   ├── Footer.jsx
│   │   ├── Emblem.jsx       # Animated inline logo (draw-on, bezel, pulses, shine, scroll)
│   │   ├── EmblemParticles.jsx  # Logo as gold particles (Home, Private AI box)
│   │   ├── PhoneDots.jsx    # Phone number drawn as animated dots (Contact)
│   │   ├── WaveField.jsx    # Interactive WebGL dot wave (Home, About)
│   │   ├── HeroWater.jsx    # WebGL flowing river over the hero photo (Home, Expertise)
│   │   ├── TechIcon.jsx     # Logos on the Expertise technology tags (src/assets/tech)
│   │   └── EnterpriseExperience.jsx  # Section used on Home
│   └── pages/
│       ├── Home.jsx
│       ├── Expertise.jsx
│       ├── About.jsx
│       └── Contact.jsx
├── scripts/
│   ├── prerender.mjs        # Writes each page × language as static HTML after the build
│   └── indexnow.mjs         # Lists the pages that changed, for IndexNow
├── docs/SEO.md              # Search engines and link previews: setup and maintenance
└── .github/workflows/deploy.yml  # Builds and deploys on every push to main
```

## Pages and routing

Routes are defined in `src/App.jsx`. Every path also exists with a language prefix (see [Languages](#languages)):

| Path         | Component   |
| ------------ | ----------- |
| `/`          | `Home`      |
| `/expertise` | `Expertise` |
| `/about`     | `About`     |
| `/contact`   | `Contact`   |
| any other    | `Home`      |

To add a page:

1. Create the component in `src/pages/`.
2. Add a `<Route>` for it inside the `/:lang?` route in `src/App.jsx`, and its path to `PAGES` there so the build pre-renders it.
3. Add its text to every dictionary in `src/i18n/` (at least `en.js`; other languages fall back to English).
4. Add a `[path, key]` entry to the `links` array in `src/components/Header.jsx`, and a `<Link to={lp(path)}>` in `Footer.jsx` if it belongs there too. Always build internal links with `lp()` from `useI18n()` so they stay in the current language.

The Contact page form posts to [Formspree](https://formspree.io/) (the same form as ai.holoptic.org). Each enquiry includes `source=holoptic.org` and the visitor's `language`; the topic is always sent in English.

Under the LinkedIn link, `PhoneDots.jsx` draws the phone number as a cloud of ink dots on a canvas, so it can't be selected, copied or read from the page text by scrapers. The number is stored XOR-encoded in `ENCODED` at the top of that file, so the plain digits never appear in the built JavaScript or the pre-rendered pages; to change it, encode the new number the same way. The dots alternate between `contact.phoneTalk` ("Let's talk", ~2 s, `WORD_MS`) and the number (15 s, `NUMBER_MS`), with a gold band sweeping across, and pointing at the canvas jumps to the number. With reduced motion turned on, the number is shown still. The same component is used on ai.holoptic.org; keep the two copies in step.

## Languages

The site is available in English, Hungarian, Swedish, German, French, Italian and Spanish.

- **URLs:** English is at the root (`/about`); other languages use a prefix (`/hu/about`, `/de/about`, …). `/en/...` redirects to the unprefixed URL.
- **Detection:** on the first English URL of a visit, the visitor is sent to their saved choice (`localStorage` key `holoptic-lang`) or, failing that, the first supported language in their browser settings. Choosing a language in the switcher saves it. Prefixed URLs are never redirected, and neither are search engine or link-preview bots (matched by user agent in `I18n.jsx`), so they always get the page at the URL they asked for.
- **Text:** each language has a dictionary in `src/i18n/`. `en.js` is the master copy; anything a translation leaves out falls back to English, item by item. Components read text with `const { d } = useI18n()`.
- **SEO:** `pageHead()` in `I18n.jsx` gives each page its `<html lang>`, title, description, canonical URL and `hreflang` alternates. Titles and descriptions live in each dictionary's `meta`: `meta.pages.<page>` per page, with Home using `meta.title` and `meta.description`. Keep titles near 60 characters and descriptions near 150, which is what search results show. The pre-render writes them into each page's HTML, and `LangLayout` keeps them in step as visitors navigate. Link previews get the same title and description through the Open Graph and Twitter tags, plus `og:url` and `og:locale` (from `locale` in `LANGUAGES`) with the other languages as `og:locale:alternate`.
- **Not translated on purpose:** the HOLOPTIC / TECHNOLOGY ENGINEERING lock-up, "Private AI", company and technology names, and the enquiry email subject.

To add a language, add it to `LANGUAGES` in `src/i18n/languages.js`, create its dictionary, and import it in `src/i18n/I18n.jsx`.

### Routing on GitHub Pages

GitHub Pages only serves real files, so after the Vite build `npm run build` renders every route in every language to its own HTML file (`scripts/prerender.mjs`, using `src/entry-server.jsx`). `/about` becomes `dist/about.html` and `/hu/about` becomes `dist/hu/about.html`. Pages serves those at the extensionless URLs with a 200 status, and crawlers get the full page text and that page's own `<head>`. Files are named `about.html` rather than `about/index.html` because Pages answers a folder with a redirect to `/about/`, which would not match the canonical URLs.

In the browser, `src/main.jsx` **hydrates** the pre-rendered page: React takes over the HTML already on screen instead of drawing it again, so nothing flashes and the entrance animations don't restart. (Drawing it again showed animations such as the Contact hero's twice.) The page is drawn fresh only when there is nothing to keep (the dev server, the 404 shell) or when the visitor is about to be redirected to their language.

Hydration needs the first render in the browser to match the pre-rendered HTML exactly, so:

- Code that runs while rendering (not in effects) must not touch `window`, `document` or storage without checking `typeof window !== "undefined"` first, or the build fails.
- Anything that depends on the visitor (saved settings, screen size, the current time) must be decided in an effect after the first render, as `Emblem.jsx` does for its intro. Otherwise the browser console shows a hydration error and React redraws the page anyway.

Each page also gets schema.org structured data (JSON-LD) from `src/i18n/structuredData.js`: the Organization and WebSite, the page itself (`AboutPage`, `ContactPage` or `WebPage`) in its language, a Home › Page breadcrumb, and on Expertise the four service areas. The founder (with their LinkedIn and GitHub profiles) is `FOUNDER` there; add any company profiles, such as a LinkedIn company page, to `SAME_AS`. After a deploy, check a page with Google's [Rich Results Test](https://search.google.com/test/rich-results).

The same script writes `dist/sitemap.xml` (every page with its `hreflang` alternates, from the same data as the pages' own tags) and `dist/robots.txt`, which points crawlers to the sitemap. Both are regenerated on every build, so a new page or language appears in them automatically.

On every deploy, the workflow also notifies [IndexNow](https://www.indexnow.org/) (Bing, Yandex, Seznam, Naver and others) about the pages whose content changed. `scripts/indexnow.mjs` compares each new page with the live one before deploying (ignoring asset file hashes), and the deploy job sends that list once the new site is live. The key is public by design and lives in `public/21a0927b8cb7b176a3ff87c15f4fc4db.txt`; if you ever change it, rename that file and update `KEY` in the script. A failed notification never blocks a deploy.

`dist/404.html` is the plain app shell, so a URL that really doesn't exist still loads the site, with a 404 status.

## Performance

Measured on mobile with slow 4G and a 4× slower CPU, every page reaches its largest paint (the hero photo) in under 2.5 seconds. What keeps it there:

- **Hero photos:** up to 850px wide every hero uses its `-1600` photo, even on high-density phones (end of `src/index.css`). Each pre-rendered page preloads its hero with the same choice (`HEROES` in `scripts/prerender.mjs`), and `HeroWater` picks the same file, so it downloads once. Keep the three in step when you change a hero. Keep `-1600` files around 100–180 KB (WebP quality 70–80 is plenty under the dark overlays).
- **Fonts** are linked from `index.html` with `preconnect`, not `@import`-ed from the CSS.
- **SVGs are never inlined** (`assetsInlineLimit` in `vite.config.js`), so the tech icons don't end up in every page's JavaScript. Their full-colour versions only load after the first hover over a tag row.

## Styling

All styles live in `src/index.css`. The first part of the file is minified into a few long lines: the base theme, layout, and the breakpoints at `850px` and `580px`. The page-specific rules below that are written out in normal formatting.

The theme colors are CSS custom properties on `:root`:

| Variable  | Value     | Used for                    |
| --------- | --------- | --------------------------- |
| `--navy`  | `#091a2b` | Header, dark sections       |
| `--navy2` | `#10273b` | Secondary dark surface      |
| `--gold`  | `#c9a46c` | Accents, links, buttons     |
| `--cream` | `#f6f3ed` | Light sections              |
| `--muted` | `#64717b` | Body text on light sections |

Background photos are linked from the CSS with absolute paths such as `url('/images/budapest-chain-bridge-night-3200.webp')`.

## Static assets

Anything in `public/` is served from the site root, so `public/images/foo.webp` is available at `/images/foo.webp`. Use WebP for photos.

Each hero photo comes in two widths, `-1600` and `-3200`, picked with `image-set()` for normal and high-density screens. The photos are from Unsplash (free license, no attribution required). When you replace one, delete the old files so `public/images` holds only what the site uses.

| File                                          | Used by                                                                                              |
| --------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `images/holoptic-algiz.svg`                   | Favicon, and the shape `EmblemParticles.jsx` samples (the header logo is `Emblem.jsx`)               |
| `images/holoptic-logo-512.png` (512×512)      | Organization logo in the structured data (search engines want a square raster logo)                  |
| `images/holoptic-social.png` (1200×630)       | `og:image` / `twitter:image` link previews                                                           |
| `images/holoptic-horizontal.svg`              | Not served on any page; the source for `holoptic-social.png` (see below)                             |
| `images/budapest-chain-bridge-night-*.webp`   | Home hero                                                                                            |
| `images/budapest-parliament-blue-hour-*.webp` | Expertise hero                                                                                       |
| `images/esztergom-basilica-*.webp`            | About hero                                                                                           |
| `images/budapest-ferenciek-dusk-*.webp`       | Contact hero (license plates blurred)                                                                |

### Regenerating the social preview image

`holoptic-social.png` is the horizontal logo centered on a 1200×630 navy canvas. To rebuild it after a logo change (requires `rsvg-convert` and ImageMagick, e.g. `brew install librsvg imagemagick`):

```bash
rsvg-convert -w 1020 public/images/holoptic-horizontal.svg -o /tmp/logo.png
magick -size 1200x630 xc:'#071A2B' /tmp/logo.png -gravity center -composite \
  -strip PNG24:public/images/holoptic-social.png
```

The square logo is the emblem on white with a small margin:

```bash
rsvg-convert -w 448 -h 448 public/images/holoptic-algiz.svg -o /tmp/emblem.png
magick /tmp/emblem.png -background white -gravity center -extent 512x512 \
  -strip public/images/holoptic-logo-512.png
```

Link previews are cached by the platforms that show them. After deploying a new image, refresh the cache with the [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/) or a similar tool.

## SEO and analytics

Everything about search engines and link previews is documented in [docs/SEO.md](docs/SEO.md): what was done, how it works, the Google and Bing accounts, what to do when you change the site, and a maintenance schedule.

In short, `index.html` holds default `<head>` tags that the build fills in per page and language (title, description, canonical, `hreflang`, Open Graph, JSON-LD), and the browser keeps them in step as visitors navigate. The Umami analytics script (`cloud.umami.is`, website ID in `data-website-id`) is loaded from `index.html` on every page.

If you change the company details, update `src/i18n/structuredData.js` here and in the Private AI site's repository.

## Deployment

Every push to `main` deploys automatically through `.github/workflows/deploy.yml`:

1. **build**: runs `npm ci` and `npm run build` on Node 24, then uploads `dist/` as the Pages artifact.
2. **deploy**: publishes the artifact with `actions/deploy-pages`.

`main` is protected by the **Protect main** ruleset (Settings → Rules → Rulesets): changes reach it only through a pull request, and force pushes and deleting `main` are blocked. Merging a pull request puts it live, so run `npm run build && npm run preview` first.

Repository settings this relies on:

- **Settings → Pages → Source** must be set to **GitHub Actions**.
- The custom domain comes from `public/CNAME` (`holoptic.org`). DNS for the domain must point to GitHub Pages.

## Related sites

- <https://ai.holoptic.org>: the Private AI site, linked from the header and footer. It lives outside this repository.
