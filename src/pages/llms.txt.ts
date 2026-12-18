// /llms.txt: a plain-language guide to this site for AI assistants (see the blog post on llms.txt).
import type { APIRoute } from 'astro';
import { business, cities, services, SITE_URL } from '../data/site';
import { getPosts, getProjects } from '../lib/content';

export const GET: APIRoute = async () => {
  const posts = await getPosts();
  const projects = await getProjects();
  const lines = [
    `# ${business.name}`,
    '',
    `> ${business.description}`,
    '',
    `- Address: ${business.address.streetAddress}, ${business.address.addressLocality}, ${business.address.addressRegion} ${business.address.postalCode} (we meet clients in person or online across the Quad Cities)`,
    `- Phone: ${business.telephoneDisplay}`,
    `- Email: ${business.email}`,
    `- Veteran-owned. Founder: ${business.founder}`,
    '',
    '## Services',
    ...services.map((s) => `- [${s.name}](${SITE_URL}${s.path})`),
    '',
    '## Service Areas',
    `- [All service areas](${SITE_URL}/service-areas/)`,
    ...cities.map((c) => `- [Web design in ${c.name}, ${c.stateName}](${SITE_URL}/${c.slug}/)`),
    '',
    '## Company',
    `- [About Us](${SITE_URL}/about-us/)`,
    `- [Contact](${SITE_URL}/contact/)`,
    `- [Our Work (portfolio)](${SITE_URL}/our-work/)`,
    `- [Hosting & maintenance terms](${SITE_URL}/website-hosting-maintenance-and-business-email-service/)`,
    '',
    '## Portfolio',
    ...projects.map((p) => `- [${p.data.title}](${SITE_URL}/project-portfolio/${p.id}/)`),
    '',
    '## Articles',
    ...posts.map((p) => `- [${p.data.title}](${SITE_URL}/${p.id}/)`),
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
