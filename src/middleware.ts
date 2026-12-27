/**
 * Every link to another domain opens in a new tab (owner's rule for all sites).
 * Runs on every page, in `astro dev` and in the build, so links in components, data files and Markdown are all covered.
 * Links that a Worker or browser script adds later need target="_blank" rel="noopener" written out.
 */
import { defineMiddleware } from 'astro:middleware';

const bare = (host: string) => host.replace(/^www\./, '');

export const onRequest = defineMiddleware(async ({ site }, next) => {
  const response = await next();
  if (!response.headers.get('content-type')?.includes('text/html')) return response;
  const own = site ? bare(site.hostname) : '';
  const html = (await response.text()).replace(/<a\s[^>]*>/gi, (tag) => {
    const href = tag.match(/\shref=["']?((?:https?:)?\/\/[^"'\s>]+)/i)?.[1];
    if (!href || /\starget=/i.test(tag)) return tag;
    try {
      if (bare(new URL(href.replace(/&#38;|&amp;/g, '&'), 'https://x').hostname) === own) return tag;
    } catch {
      return tag;
    }
    return tag.replace(/^<a/i, `<a target="_blank"${/\srel=/i.test(tag) ? '' : ' rel="noopener"'}`);
  });
  return new Response(html, { status: response.status, statusText: response.statusText, headers: response.headers });
});
