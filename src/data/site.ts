// Central business details (NAP), used by schema markup and location pages.
// Keep these identical to the Google Business Profile.
export const SITE_URL = 'https://sprywebtech.com';

export const business = {
  name: 'Spry Web Tech',
  legalName: 'Spry Web Tech',
  alternateName: 'Quad Cities Affordable Web Design',
  description:
    'Spry Web Tech is a veteran-owned web design, SEO, website management and hosting company based in LeClaire, Iowa, serving businesses throughout the Quad Cities of Iowa and Illinois.',
  url: SITE_URL,
  email: 'info@sprywebtech.com',
  telephone: '+1-563-279-4361',
  telephoneDisplay: '(563) 279-4361',
  logo: `${SITE_URL}/images/logo.png`,
  image: `${SITE_URL}/images/site-icon.png`,
  founder: 'Doug Morris',
  priceRange: '$$',
  foundingDate: '2015',
  address: {
    streetAddress: '28027 230th St',
    addressLocality: 'LeClaire',
    addressRegion: 'IA',
    postalCode: '52753',
    addressCountry: 'US',
  },
  // The Google Business Profile map pin.
  geo: { latitude: 41.6367254, longitude: -90.3559112 },
  // Opening hours, matching the Google Business Profile (24-hour times).
  openingHours: [
    { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'], opens: '09:00', closes: '16:00' },
    { days: ['Friday'], opens: '09:00', closes: '12:00' },
  ],
  sameAs: [
    'https://www.facebook.com/profile.php?id=100083172284745',
    'https://g.page/r/CSqSOmuGxQ9zEBM',
    'https://g.page/r/CSqSOmuGxQ9zEAI',
    'https://www.google.com/maps?cid=8291062620127662634',
  ],
  reviewUrl: 'https://g.page/r/CSqSOmuGxQ9zEBM/review',
  // Google Maps listing (from the profile's CID), used for schema hasMap.
  hasMapUrl: 'https://www.google.com/maps?cid=8291062620127662634',
  consultationUrl: 'https://tidycal.com/sprywebtech/requirements-discovery',
  paymentPortalUrl: 'https://spry.invoicing.co/client/login',
  googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Spry%20Web%20Tech&query_place_id=ChIJt8ugXJg44ocRKpI6a4bFD3M',
};

export type City = {
  slug: string; // URL of the location page
  name: string;
  state: 'IA' | 'IL';
  stateName: 'Iowa' | 'Illinois';
  county: string;
  wikipedia: string;
  geo: { latitude: number; longitude: number };
};

// Target service areas. Order = order shown in menus/footers.
export const cities: City[] = [
  { slug: 'web-design-le-claire-ia', name: 'Le Claire', state: 'IA', stateName: 'Iowa', county: 'Scott County', wikipedia: 'https://en.wikipedia.org/wiki/Le_Claire,_Iowa', geo: { latitude: 41.5967, longitude: -90.3435 } },
  { slug: 'web-design-davenport-ia', name: 'Davenport', state: 'IA', stateName: 'Iowa', county: 'Scott County', wikipedia: 'https://en.wikipedia.org/wiki/Davenport,_Iowa', geo: { latitude: 41.5236, longitude: -90.5776 } },
  { slug: 'web-design-bettendorf-ia', name: 'Bettendorf', state: 'IA', stateName: 'Iowa', county: 'Scott County', wikipedia: 'https://en.wikipedia.org/wiki/Bettendorf,_Iowa', geo: { latitude: 41.5245, longitude: -90.5157 } },
  { slug: 'web-design-rock-island-il', name: 'Rock Island', state: 'IL', stateName: 'Illinois', county: 'Rock Island County', wikipedia: 'https://en.wikipedia.org/wiki/Rock_Island,_Illinois', geo: { latitude: 41.5095, longitude: -90.5787 } },
  { slug: 'web-design-moline-il', name: 'Moline', state: 'IL', stateName: 'Illinois', county: 'Rock Island County', wikipedia: 'https://en.wikipedia.org/wiki/Moline,_Illinois', geo: { latitude: 41.5067, longitude: -90.5151 } },
  { slug: 'web-design-east-moline-il', name: 'East Moline', state: 'IL', stateName: 'Illinois', county: 'Rock Island County', wikipedia: 'https://en.wikipedia.org/wiki/East_Moline,_Illinois', geo: { latitude: 41.5009, longitude: -90.4443 } },
  { slug: 'web-design-princeton-ia', name: 'Princeton', state: 'IA', stateName: 'Iowa', county: 'Scott County', wikipedia: 'https://en.wikipedia.org/wiki/Princeton,_Iowa', geo: { latitude: 41.6739, longitude: -90.3418 } },
  { slug: 'web-design-clinton-ia', name: 'Clinton', state: 'IA', stateName: 'Iowa', county: 'Clinton County', wikipedia: 'https://en.wikipedia.org/wiki/Clinton,_Iowa', geo: { latitude: 41.8445, longitude: -90.1887 } },
];

export const services = [
  { name: 'Website Design & Development', path: '/quad-cities-web-design/' },
  { name: 'Search Engine Optimization', path: '/search-engine-optimization/' },
  { name: 'Website Marketing', path: '/website-marketing/' },
  { name: 'Managed Website Services', path: '/managed-services/' },
  { name: 'Fast Cloud Hosting', path: '/fast-cloud-hosting/' },
  { name: 'Application Development', path: '/application-development/' },
];

/** Cloudflare Turnstile site key (public). The matching secret is the Worker's TURNSTILE_SECRET. Empty turns the widget off. */
export const TURNSTILE_SITEKEY = '0x4AAAAAAAkOOQwo8YZ2TCNy';
