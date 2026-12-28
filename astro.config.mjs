// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';
import fs from 'node:fs';
import path from 'node:path';

// Redirects carried over from WordPress:
//  - SEOPress redirect /website-design-development/ -> /quad-cities-web-design/
//  - old /%category%/%postname%/ permalinks -> /%postname%/
//  - /our-work/page/2/ (WordPress served a duplicate of /our-work/)
const redirects = {
  '/website-design-development/': '/quad-cities-web-design/',
  '/our-work/page/2/': '/our-work/',
  '/blog/page/2/': '/blog/', // the blog page lists every post
  '/project-portfolio/page/2/': '/project-portfolio/',
  '/support-portal/': '/contact/', // support portal removed
  '/project-portfolio/non-profit-organization-web-design-breathe-ez/': '/our-work/', // client site no longer exists
  '/project-portfolio/medical-web-design-california-post-acute/': '/project-portfolio/medical-web-design-camden-post-acute/', // replaced by its sister site
  // WordPress plugin pages that no longer exist
  '/smartpay-customer-dashboard/': '/',
  '/smartpay-payment-confirmation/': '/',
  '/smartpay-payment-failed/': '/',
  '/smartpay-user-login/': '/',
  '/smartpay-user-profile/': '/',
  '/smartpay-user-registration/': '/',
  '/unauthorized-access-blocked/': '/',
};
const blogDir = './src/content/blog';
for (const file of fs.readdirSync(blogDir)) {
  const src = fs.readFileSync(path.join(blogDir, file), 'utf8');
  if (/^draft: true$/m.test(src)) continue;
  const slug = file.replace(/\.mdx?$/, '');
  const cats = src.match(/^categories: (.*)$/m);
  for (const c of cats ? JSON.parse(cats[1]) : []) redirects[`/${c.slug}/${slug}/`] = `/${slug}/`;
}

/**
 * Writes every entry of `redirects` into dist/_redirects as a real 301 for Cloudflare, after the
 * hand-written rules copied from public/_redirects. Astro's own redirect pages (meta refresh)
 * stay as a fallback and keep the redirects working in `astro dev`.
 */
function cloudflareRedirects() {
  return {
    name: 'cloudflare-redirects',
    hooks: {
      'astro:build:done': ({ dir }) => {
        const file = new URL('_redirects', dir);
        const existing = fs.existsSync(file) ? fs.readFileSync(file, 'utf8').trimEnd() : '';
        const lines = ['', '# Generated at build time from `redirects` in astro.config.mjs'];
        for (const [from, to] of Object.entries(redirects)) {
          lines.push(`${from}  ${to}  301`);
          if (from.endsWith('/')) lines.push(`${from.slice(0, -1)}  ${to}  301`);
        }
        fs.writeFileSync(file, `${existing}\n${lines.join('\n')}\n`);
      },
    },
  };
}

// Pages that should stay out of search.
const NOINDEX = ['/ebook-download/', '/thank-you/', '/404'];

export default defineConfig({
  site: 'https://sprywebtech.com',
  trailingSlash: 'always',
  build: { format: 'directory' },
  compressHTML: false,
  redirects,
  markdown: {
    shikiConfig: { theme: 'github-dark', wrap: true },
  },
  integrations: [
    mdx(),
    cloudflareRedirects(),
    sitemap({
      filter: (page) => !NOINDEX.some((p) => page.includes(p)),
    }),
  ],
});
