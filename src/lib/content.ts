import { getCollection, type CollectionEntry } from 'astro:content';

export type Project = CollectionEntry<'projects'>;
export type Post = CollectionEntry<'blog'>;

/** Projects newest first (matches the WordPress loop order). */
export async function getProjects(limit?: number) {
  const all = (await getCollection('projects')).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
  return limit ? all.slice(0, limit) : all;
}

/** Published posts newest first. */
export async function getPosts(limit?: number) {
  const all = (await getCollection('blog', (p) => !p.data.draft)).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
  return limit ? all.slice(0, limit) : all;
}

/** Markdown/MDX body to plain text (for excerpts). */
export const plainText = (md = '') =>
  md
    .replace(/^import .*$/gm, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/^\s*(?:[-*+]|\d+\.)\s+/gm, '')
    .replace(/[*_`>|]/g, '')
    .replace(/\\(.)/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();

/** Home page card excerpt: first 225 characters + "..." (Breakdance text truncation). */
export const cardExcerpt = (p: Post) => p.data.cardExcerpt ?? plainText(p.body).slice(0, 225) + '...';

/** Archive excerpt: WordPress-style 30 words + ellipsis. */
export const listExcerpt = (p: Post) => p.data.excerpt ?? plainText(p.body).split(' ').slice(0, 30).join(' ') + '…';

const TZ = 'America/Chicago';
const parts = (d: Date) => {
  const f = new Intl.DateTimeFormat('en-US', { timeZone: TZ, year: 'numeric', month: 'long', day: 'numeric' }).formatToParts(d);
  const get = (t: string) => f.find((p) => p.type === t)!.value;
  return { m: get('month'), d: Number(get('day')), y: get('year') };
};
const ord = (d: number) => (d % 10 === 1 && d !== 11 ? 'st' : d % 10 === 2 && d !== 12 ? 'nd' : d % 10 === 3 && d !== 13 ? 'rd' : 'th');
/** "July 23, 2026" (archive cards) */
export const fmtDate = (date: Date) => { const p = parts(date); return `${p.m} ${p.d}, ${p.y}`; };
/** "May 25th, 2026" (single post meta) */
export const fmtDateOrdinal = (date: Date) => { const p = parts(date); return `${p.m} ${p.d}${ord(p.d)}, ${p.y}`; };

/** Client name for display ("Law Firm Web Design – The Blanco Law Firm" -> "The Blanco Law Firm"). */
const CLIENT_NAMES: Record<string, string> = {
  'dumpster-rental-website-design': 'Dumpster Rental Eldridge',
  'rv-resort-website-design': 'St. Charles Bay RV',
  'software-company-website-design': 'Infostream Online',
  'speaker-and-consultant-web-design': 'Helen Mitchell',
};
export const clientName = (p: Project) => p.data.title.split(' – ')[1] ?? CLIENT_NAMES[p.id] ?? p.data.title;
/** Kind of project ("Law Firm Web Design"). */
export const projectType = (p: Project) => p.data.title.split(' – ')[0];
