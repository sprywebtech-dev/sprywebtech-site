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

// Pages that should stay out of search.
const NOINDEX = ['/ebook-download/', '/thank-you/', '/404'];

export default defineConfig({
  site: 'https://sprywebtech.com',
  trailingSlash: 'always',
  build: { format: 'directory' },
  compressHTML: false,
  redirects,
  markdown: {
    shikiConfig: { theme: 'github-light', wrap: true },
  },
  integrations: [
    mdx(),
    sitemap({
      filter: (page) => !NOINDEX.some((p) => page.includes(p)),
    }),
  ],
});
