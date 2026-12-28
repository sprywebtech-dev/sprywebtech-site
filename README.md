# sprywebtech.com — Astro

A native Astro rebuild of https://sprywebtech.com (formerly WordPress/Breakdance). The content comes from the original site; the design is a dark, animated redesign from December 2026. There is no WordPress code: pages are Astro components with scoped CSS, images are optimized by `astro:assets`, and posts and projects are Markdown. The site also has local SEO pages for the Quad Cities.

## Run locally

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # static site in dist/
npm run preview    # serve dist/ locally
```

## Forms

Forms work the same way as on the ACR site. Every form posts to `/forms/submit/`, which is handled by the Cloudflare Worker in `worker/index.js`. The Worker:

1. Checks for spam: a honeypot field (`swt_hp`), a minimum fill time, Cloudflare Turnstile (`TURNSTILE_SITEKEY` in `src/data/site.ts`, `TURNSTILE_HOSTNAMES` in `wrangler.jsonc`), only the site's own form names, and at most 5 leads per IP every 10 minutes.
2. Validates the email address and each form's required fields.
3. Emails the lead through **Brevo's** transactional API, with Reply-To set to the visitor.
4. Saves every lead to the D1 database `sprywebtech-leads`, so a lead is never lost even if the email fails.

The browser sends forms in the background and shows the result inline (`src/scripts/site.ts`). Without JavaScript, the Worker redirects to `/thank-you/`. The Local SEO guide forms go to `/ebook-download/`, where the PDF is (`public/downloads/`).

| Setting | Where |
|---|---|
| `BREVO_API_KEY`, `FORM_RECIPIENTS` (comma-separated), `TURNSTILE_SECRET` | Worker secrets: `npx wrangler secret put NAME` |
| Sender address and name, subject | `wrangler.jsonc` → `vars` (the sender domain must be authenticated in Brevo) |
| Form fields | `src/data/forms.ts`, rendered by `src/components/ui/Form.astro` |
| Required fields per form | `REQUIRED` in `worker/index.js` |

- `npm run dev`: forms only simulate success, because there's no Worker.
- `npm run preview:worker`: test the real handler locally. Put test values in `.dev.vars`; see `.dev.vars.example`.
- `npm run leads`: show the latest leads. `email_sent = 0` means Brevo didn't accept that email; the Worker's Logs tab shows why.

## Where things live

| What | Where |
|---|---|
| Business name, address, phone and email (used in schema) | `src/data/site.ts` |
| Target cities | `src/data/site.ts` → `cities` |
| Location page content | `src/data/locations.ts` |
| Service FAQs (shown on the page and used for FAQ schema) | `src/data/faqs.ts` |
| Project Portfolio | `src/content/projects/*.md` |
| Blog posts | `src/content/blog/*.md` or `.mdx` (`draft: true` hides a post) |
| Images | `src/assets/images/` (optimized at build time) |
| Header, footer, popups | `src/components/layout/` |
| Shared sections (page header, contact block, FAQ) | `src/components/sections/` |
| Buttons, icons, forms | `src/components/ui/` |
| Global styles and design tokens | `src/styles/global.css` |
| Scroll animation (GSAP ScrollTrigger + Lenis) | `src/scripts/motion.ts` |
| Menus, popups, accordions | `src/scripts/site.ts` |
| Artwork (homepage and service pages) | `src/assets/images/art/`, regenerate with `scripts/generate-images.mjs` |
| Menu, popups, forms, accordions, animations | `src/scripts/site.ts` |
| Page layout and SEO tags | `src/layouts/BaseLayout.astro` |
| Schema helpers | `src/lib/schema.ts` |
| Redirects carried over from WordPress | `astro.config.mjs` |

**New project:** copy an existing file in `src/content/projects/` and put its screenshot in `src/assets/images/projects/`. The `image:` field is a path relative to the Markdown file. It appears on the home page, About and Our Work in date order.

**New blog post:** add a `.md` file to `src/content/blog/`, with images in `src/assets/images/blog/` referenced by relative path. Use `.mdx` when you need a component, such as `<GuideCta />` (the Local SEO guide box) or `<Figure>` (a sized or floated image). It appears on the blog, its category pages, the home page, the sidebar and the sitemaps.

## SEO features

- Eight local pages: Le Claire, Davenport, Bettendorf, Princeton, Clinton (IA) and Rock Island, Moline, East Moline (IL). There is also a `/service-areas/` hub page.
- `ProfessionalService` / `LocalBusiness` schema on every page. It lists the LeClaire business address and each target city under `areaServed`.
- `Service` + `FAQPage` + `BreadcrumbList` schema on every service and location page. Blog posts have `BlogPosting` schema; projects have `CreativeWork`.
- `sitemap-index.xml`, `robots.txt`, `llms.txt`, canonical URLs, and Open Graph and Twitter tags.
- Every URL from the WordPress site is kept, with trailing slashes. Old `/category/post/` URLs and removed WordPress plugin pages (SmartPay, support portal) redirect.

## Deploying (Cloudflare Workers, same setup as the ACR site)

Static pages are served from `dist/`; the Worker only runs for `/forms/*`. One-time setup:

1. `npx wrangler d1 create sprywebtech-leads`, put the printed ID into `wrangler.jsonc`, then `npm run db:migrate`.
2. In the Cloudflare dashboard, go to Workers & Pages → Create → Import a repository. Name the project `sprywebtech` (it must match `wrangler.jsonc`). Build command: `npm run build`. Deploy command: `npx wrangler deploy`.
3. `npx wrangler secret put BREVO_API_KEY`, `npx wrangler secret put FORM_RECIPIENTS` and `npx wrangler secret put TURNSTILE_SECRET` (without it every form is rejected).
4. In Brevo, authenticate `sprywebtech.com` as a sending domain, because `noreply@sprywebtech.com` is the sender.
5. On the `*.workers.dev` URL, submit every form, then check the email and `npm run leads`.

Security and cache headers are in `public/_headers`. Redirects for old WordPress file URLs are in `public/_redirects`. Page redirects are in `astro.config.mjs`.

## Design and motion

- Fonts (self-hosted in `public/fonts/`): Bricolage Grotesque for headings, Manrope for text, Instrument Serif Italic for the accent words. In a heading, wrap words in `<em>` to get the serif accent.
- Page headers use `PageHeader.astro`: `accent` sets the serif words and `image` the arch picture.
- Content is hidden for animation only when JavaScript runs (`.js` on `<html>`), and is shown anyway if the script fails to load. Visitors who ask for reduced motion get the page without scroll effects.
- On phones, avoid sideways offsets in animations: they widen the page.
