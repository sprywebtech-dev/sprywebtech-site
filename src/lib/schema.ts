import { business, cities, services, SITE_URL, type City } from '../data/site';

export const BUSINESS_ID = `${SITE_URL}/#business`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export type Faq = { q: string; a: string };

const stripTags = (s: string) => s.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
export const abs = (path: string) => (path.startsWith('http') ? path : `${SITE_URL}${path}`);

export function cityPlace(c: City) {
  return {
    '@type': 'City',
    '@id': `${SITE_URL}/#place-${c.slug.replace(/^web-design-/, '')}`,
    name: `${c.name}, ${c.state}`,
    geo: { '@type': 'GeoCoordinates', latitude: c.geo.latitude, longitude: c.geo.longitude },
    containedInPlace: { '@type': 'AdministrativeArea', name: `${c.county}, ${c.stateName}` },
    sameAs: c.wikipedia,
  };
}

export const areaServed = () => [
  ...cities.map(cityPlace),
  { '@type': 'Place', name: 'Quad Cities, Iowa and Illinois' },
];

/** The business entity: a LocalBusiness (ProfessionalService) that serves an area. */
export function businessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': ['ProfessionalService', 'LocalBusiness'],
    '@id': BUSINESS_ID,
    name: business.name,
    alternateName: business.alternateName,
    description: business.description,
    url: business.url,
    logo: business.logo,
    image: business.image,
    email: business.email,
    telephone: business.telephone,
    priceRange: business.priceRange,
    foundingDate: business.foundingDate,
    founder: { '@type': 'Person', name: business.founder },
    address: { '@type': 'PostalAddress', ...business.address },
    geo: { '@type': 'GeoCoordinates', ...business.geo },
    hasMap: business.hasMapUrl,
    openingHoursSpecification: business.openingHours.map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: h.days.map((d) => `https://schema.org/${d}`),
      opens: h.opens,
      closes: h.closes,
    })),
    areaServed: areaServed(),
    knowsAbout: ['Web design', 'WordPress development', 'Search engine optimization', 'Local SEO', 'Website hosting', 'Website maintenance', 'Application development', 'Digital marketing'],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Web Design & Digital Marketing Services',
      itemListElement: services.map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: s.name, url: abs(s.path) },
      })),
    },
    contactPoint: [{ '@type': 'ContactPoint', contactType: 'customer service', telephone: business.telephone, email: business.email, areaServed: ['US-IA', 'US-IL'], availableLanguage: 'English' }],
    sameAs: business.sameAs,
  };
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    name: 'Spry Web Tech',
    alternateName: 'Quad Cities Affordable Web Design - Spry WebTech.com',
    url: `${SITE_URL}/`,
    publisher: { '@id': BUSINESS_ID },
    inLanguage: 'en-US',
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    '@id': `${abs(items[items.length - 1].path)}#breadcrumb`,
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: abs(it.path) })),
  };
}

export function faqSchema(faqs: Faq[], path: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${abs(path)}#faq`,
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: stripTags(f.q),
      acceptedAnswer: { '@type': 'Answer', text: stripTags(f.a) },
    })),
  };
}

export function serviceSchema(opts: { name: string; serviceType: string; description: string; path: string; city?: City }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${abs(opts.path)}#service`,
    name: opts.name,
    serviceType: opts.serviceType,
    description: opts.description,
    url: abs(opts.path),
    provider: { '@id': BUSINESS_ID },
    areaServed: opts.city ? cityPlace(opts.city) : areaServed(),
    audience: { '@type': 'BusinessAudience', name: 'Small and mid-sized businesses' },
  };
}

export function articleSchema(p: { title: string; description?: string; path: string; image?: string; datePublished: Date; dateModified?: Date; author: string; section?: string[] }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${abs(p.path)}#article`,
    headline: p.title,
    description: p.description,
    image: p.image ? abs(p.image) : undefined,
    datePublished: p.datePublished.toISOString(),
    dateModified: (p.dateModified ?? p.datePublished).toISOString(),
    author: { '@type': 'Person', name: p.author, url: `${SITE_URL}/about-us/` },
    publisher: { '@id': BUSINESS_ID },
    mainEntityOfPage: abs(p.path),
    articleSection: p.section,
    inLanguage: 'en-US',
  };
}

/** A page that lists projects. Only pass projects that are visible on the page. */
export function projectCollectionSchema(opts: { name: string; description: string; path: string; projects: { name: string; path: string }[] }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${abs(opts.path)}#webpage`,
    name: opts.name,
    description: opts.description,
    url: abs(opts.path),
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': BUSINESS_ID },
    breadcrumb: { '@id': `${abs(opts.path)}#breadcrumb` },
    inLanguage: 'en-US',
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: opts.projects.length,
      itemListElement: opts.projects.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.name, url: abs(p.path) })),
    },
  };
}
