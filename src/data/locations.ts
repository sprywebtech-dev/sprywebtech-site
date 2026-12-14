// Content for the local service-area pages (/web-design-<city>-<state>/).
// Each page is written for its own community so it is genuinely useful to local searchers
// (and is not a "doorway page"). Facts here are general and stable; review before publishing.
import type { Faq } from '../lib/schema';

import type { ImageMetadata } from 'astro';
import businessImg from '../assets/images/locations/quad-cities-business-web-design.webp';
import bridgeImg from '../assets/images/locations/government-bridge-quad-cities.webp';
import mapImg from '../assets/images/locations/map-of-quad-cities.webp';
import searchImg from '../assets/images/locations/local-search-results-quad-cities.webp';
import seoImg from '../assets/images/locations/local-seo-for-quad-cities.webp';
import wordpressImg from '../assets/images/locations/quad-cities-custom-wordpress-website-development.webp';
import pagesImg from '../assets/images/locations/local-pages-that-rank.webp';

/** An image from src/assets plus its alt text (render with astro:assets <Image>). */
export type Img = { src: ImageMetadata; alt: string };
export const images = {
  business: { src: businessImg, alt: 'Quad Cities business web design' },
  bridge: { src: bridgeImg, alt: 'Government Bridge in the Quad Cities' },
  map: { src: mapImg, alt: 'Map of the Quad Cities' },
  search: { src: searchImg, alt: 'Local search results in the Quad Cities' },
  seo: { src: seoImg, alt: 'Local SEO for Quad Cities businesses' },
  wordpress: { src: wordpressImg, alt: 'Custom WordPress website development' },
  pages: { src: pagesImg, alt: 'Local pages that rank in Google' },
} satisfies Record<string, Img>;

export type Location = {
  slug: string; // must match cities[].slug in site.ts
  title: string; // <title>
  description: string; // meta description
  h1: string;
  subtitle: string;
  intro: { heading: string; html: string; image: Img };
  local: { heading: string; html: string; image: Img };
  approach: { heading: string; html: string };
  cta: { heading: string; html: string };
  faqs: Faq[];
  nearby: string[]; // slugs of nearby location pages
  driveTime: string;
};

const svc = {
  web: '<a href="/quad-cities-web-design/">website design and development</a>',
  seo: '<a href="/search-engine-optimization/">search engine optimization (SEO)</a>',
  mkt: '<a href="/website-marketing/">website marketing</a>',
  mgd: '<a href="/managed-services/">managed website services</a>',
  host: '<a href="/fast-cloud-hosting/">fast cloud hosting</a>',
  app: '<a href="/application-development/">application development</a>',
};

export const locations: Location[] = [
  // ---------------------------------------------------------------- Le Claire (home base)
  {
    slug: 'web-design-le-claire-ia',
    title: 'Le Claire, IA Web Design & SEO | Local Web Designer | Spry Web Tech',
    description: 'Spry Web Tech is a veteran-owned web design and SEO company based right here in LeClaire, Iowa. Websites, local SEO and hosting for Le Claire businesses.',
    h1: 'Web Design in Le Claire, Iowa',
    subtitle: 'Your hometown web design and SEO team, based right here in LeClaire.',
    driveTime: 'Le Claire is our home base',
    intro: {
      heading: 'A Le Claire Web Design Company That Lives Here Too',
      image: images.business,
      html: `<p>Spry Web Tech is based in <strong>LeClaire, Iowa</strong>, so when you work with us you are working with a neighbor. We design, build, and market websites for the shops, restaurants, contractors, and service providers that make Le Claire such a special place to live and visit.</p>
<p>Le Claire’s historic downtown along Cody Road draws visitors from across the Quad Cities and well beyond. Many of those visitors find where to eat, shop, and stay by searching on their phones, often while they are already in town. A fast, mobile-friendly website and a well-optimized Google Business Profile are what put your business in front of them at exactly the right moment.</p>
<p>Because we are local, meeting in person is easy. We can sit down at your business, walk through your goals, and build a website that tells your story the way you want it told.</p>`,
    },
    local: {
      heading: 'Websites for Le Claire’s Tourism, Retail, and Service Businesses',
      image: images.bridge,
      html: `<p>Le Claire’s economy blends river-town tourism with the everyday needs of a growing community. The birthplace of William “Buffalo Bill” Cody, home of the Buffalo Bill Museum, and a destination for antique hunters, distillery visitors, and riverfront events, Le Claire sees strong seasonal swings in foot traffic. Your website should work just as hard in the off-season as it does on a busy summer weekend.</p>
<p>We help Le Claire businesses:</p>
<ul>
<li>Show up for “near me” searches from visitors who are already in town</li>
<li>Promote events, festivals, seasonal hours, and specials with easy-to-update pages</li>
<li>Sell online with simple eCommerce and gift-card options</li>
<li>Earn more Google reviews and turn them into new customers</li>
<li>Reach customers across the river in Port Byron and the Illinois Quad Cities</li>
</ul>
<p>Home service providers and contractors based in Le Claire also rely on us to win jobs throughout Scott County and the greater Quad Cities.</p>`,
    },
    approach: {
      heading: 'Everything Your Le Claire Business Needs Online',
      html: `<p>We are a full-service web team, so you never have to coordinate between a designer, a developer, a hosting company, and an SEO agency. For Le Claire businesses we provide ${svc.web}, ${svc.seo}, ${svc.mkt}, ${svc.mgd}, ${svc.host}, and ${svc.app}.</p>
<p>Every website we build is custom designed, mobile-first, fast, secure, and built with local SEO best practices from day one, including structured data that helps Google and AI search tools understand exactly who you are and where you serve. And every website we develop includes our website management service free for the first year.</p>`,
    },
    cta: {
      heading: 'Let’s Grow Your Le Claire Business Online',
      html: '<p>Whether you run a shop on Cody Road or a service business that covers the whole region, we would love to help. Call <strong>(563) 279-4361</strong> or schedule a free consultation and let’s talk about your goals.</p>',
    },
    faqs: [
      { q: 'Is Spry Web Tech really located in Le Claire?', a: 'Yes. Spry Web Tech is based in LeClaire, Iowa (52753). We are a veteran-owned business and we are happy to meet with Le Claire business owners in person.' },
      { q: 'Can you help my Le Claire business get found by tourists and visitors?', a: 'Yes. Visitors usually search on their phones for places to eat, shop, and stay. We optimize your website and Google Business Profile for local and “near me” searches, add accurate hours and event information, and make sure your site loads quickly on mobile.' },
      { q: 'How do I handle seasonal hours and events on my website?', a: 'We build websites that are easy to update, and our managed website services include 2 hours of edits every month, so we can post seasonal hours, events, and specials for you.' },
      { q: 'Do you only work with businesses in Le Claire?', a: 'No. Le Claire is home, but we serve businesses across the Quad Cities, including <a href="/web-design-bettendorf-ia/">Bettendorf</a>, <a href="/web-design-davenport-ia/">Davenport</a>, <a href="/web-design-princeton-ia/">Princeton</a>, and <a href="/web-design-clinton-ia/">Clinton</a> in Iowa and <a href="/web-design-moline-il/">Moline</a>, <a href="/web-design-east-moline-il/">East Moline</a>, and <a href="/web-design-rock-island-il/">Rock Island</a> in Illinois.' },
      { q: 'How much does a website cost for a small Le Claire business?', a: 'It depends on the number of pages and features you need. We specialize in affordable websites for small businesses and will give you a clear quote after a free consultation. Hosting and maintenance are available for $450 per year.' },
    ],
    nearby: ['web-design-princeton-ia', 'web-design-bettendorf-ia', 'web-design-davenport-ia', 'web-design-east-moline-il'],
  },

  // ---------------------------------------------------------------- Davenport
  {
    slug: 'web-design-davenport-ia',
    title: 'Davenport, IA Web Design & SEO Company | Spry Web Tech',
    description: 'Affordable website design, local SEO and hosting for Davenport, Iowa businesses. Fast, mobile-friendly WordPress websites that help you outrank competitors.',
    h1: 'Web Design in Davenport, Iowa',
    subtitle: 'Websites and local SEO that help Davenport businesses stand out in the Quad Cities’ biggest market.',
    driveTime: 'About 20–25 minutes from our LeClaire office',
    intro: {
      heading: 'Davenport Web Design Built to Compete',
      image: images.search,
      html: `<p>As the largest city in the Quad Cities and the county seat of Scott County, Davenport is also the most competitive place in the region to win customers online. When someone searches for a dentist, roofer, attorney, or restaurant in Davenport, they see a long list of options. The businesses with fast, trustworthy websites and strong local SEO are the ones that get the call.</p>
<p>Spry Web Tech designs custom WordPress websites for Davenport businesses that load quickly, look great on every device, and are built from the ground up to rank in local search results. We are based just up the river in LeClaire, about 20–25 minutes away, so we can meet in person whenever it helps.</p>`,
    },
    local: {
      heading: 'Serving Businesses Across Davenport',
      image: images.map,
      html: `<p>Davenport’s business community is remarkably diverse, from the restaurants and lofts of downtown and the East Village to the retail corridors along Kimberly Road, Elmore Avenue, and 53rd Street, and the professional offices and growing neighborhoods of northwest Davenport. Education and healthcare, including St. Ambrose University and Palmer College of Chiropractic, are major parts of the local economy, alongside manufacturing, logistics, and a thriving small-business scene.</p>
<p>We build websites for Davenport:</p>
<ul>
<li>Medical, dental, chiropractic, and wellness practices</li>
<li>Law firms, accountants, and financial advisors</li>
<li>Contractors, roofers, electricians, and home service companies</li>
<li>Restaurants, bars, and downtown retailers</li>
<li>Manufacturers, distributors, and B2B companies</li>
<li>Nonprofits and community organizations</li>
</ul>
<p>In a market this crowded, generic templates don’t cut it. We research your Davenport competitors, find the keywords your customers actually use, and build a site structure that gives you the best chance to rank.</p>`,
    },
    approach: {
      heading: 'Local SEO That Moves the Needle in Davenport',
      html: `<p>Ranking in Davenport takes more than a nice design. Our ${svc.seo} work includes Google Business Profile optimization, service and location pages, technical SEO, page-speed improvements, review strategy, and structured data that helps Google and AI search tools understand your business.</p>
<p>Need ongoing support? We also provide ${svc.mkt}, ${svc.mgd}, ${svc.host}, and ${svc.app} so your Davenport business has one accountable partner for everything online.</p>`,
    },
    cta: {
      heading: 'Ready to Win More Davenport Customers?',
      html: '<p>Let’s talk about your goals and your competition. Call <strong>(563) 279-4361</strong> or schedule a free consultation to get started.</p>',
    },
    faqs: [
      { q: 'Do you meet with Davenport clients in person?', a: 'Yes. Our office is in LeClaire, about 20–25 minutes from Davenport, so in-person meetings are easy to arrange. Many clients also prefer quick video calls, and we are happy to work either way.' },
      { q: 'How can my Davenport business outrank bigger competitors?', a: 'Focus wins. We target the specific services and neighborhoods you serve, optimize your Google Business Profile, build helpful service pages, speed up your site, and help you earn steady reviews. Smaller businesses regularly outrank larger ones in local results by doing these fundamentals well.' },
      { q: 'Can you redesign my existing Davenport business website?', a: 'Yes. We can modernize your design, improve speed and mobile usability, and restructure content for SEO while preserving the rankings you have already earned. We plan redirects carefully so nothing is lost in the move.' },
      { q: 'Do you build websites for Davenport medical and legal practices?', a: 'Yes. We have built websites for medical providers and law firms, with secure contact forms, clear service pages, and accessibility best practices. See examples in <a href="/our-work/">our work</a>.' },
      { q: 'What does a Davenport small business website cost?', a: 'Pricing depends on the size and features of your site. We focus on affordable, high-quality websites and will provide a clear quote after a free consultation.' },
    ],
    nearby: ['web-design-bettendorf-ia', 'web-design-rock-island-il', 'web-design-moline-il', 'web-design-le-claire-ia'],
  },

  // ---------------------------------------------------------------- Bettendorf
  {
    slug: 'web-design-bettendorf-ia',
    title: 'Bettendorf, IA Web Design & Local SEO | Spry Web Tech',
    description: 'Custom websites, local SEO and website management for Bettendorf, Iowa businesses. A veteran-owned Quad Cities web design team just 15 minutes away.',
    h1: 'Web Design in Bettendorf, Iowa',
    subtitle: 'Fast, modern websites for one of the Quad Cities’ fastest-growing communities.',
    driveTime: 'About 15–20 minutes from our LeClaire office',
    intro: {
      heading: 'Bettendorf Websites That Turn Searches Into Customers',
      image: images.wordpress,
      html: `<p>Bettendorf has grown into one of the most active business communities in the Quad Cities, with new neighborhoods, busy commercial corridors along Middle Road and Spruce Hills Drive, and easy access to Illinois across the I-74 bridge. With growth comes competition, and Bettendorf customers expect to find, compare, and contact businesses online in seconds.</p>
<p>Spry Web Tech builds custom websites that make that easy. We are just 15–20 minutes up the road in LeClaire, so we understand the Bettendorf market and can meet with you in person whenever you like.</p>`,
    },
    local: {
      heading: 'Built for Bettendorf’s Family-Focused Economy',
      image: images.seo,
      html: `<p>Bettendorf is known for strong schools, family-friendly neighborhoods, and attractions like the TBK Bank Sports Complex that bring visitors from across the region. That makes it a natural home for businesses that serve families and homeowners.</p>
<p>We help Bettendorf businesses such as:</p>
<ul>
<li>Home builders, remodelers, landscapers, and home service companies</li>
<li>Dentists, orthodontists, therapists, and wellness providers</li>
<li>Youth sports, fitness, dance, and education programs</li>
<li>Restaurants and retailers that benefit from tournament and event traffic</li>
<li>Insurance agents, real estate professionals, and financial advisors</li>
</ul>
<p>For many of these businesses, online reviews and booking are everything. We integrate scheduling, quote requests, and review-building tools directly into your site so new customers can take the next step right away.</p>`,
    },
    approach: {
      heading: 'One Local Team for Your Whole Online Presence',
      html: `<p>From the first design concept to ongoing updates, we handle it all: ${svc.web}, ${svc.seo}, ${svc.mkt}, ${svc.mgd}, ${svc.host}, and ${svc.app}.</p>
<p>Your website is built mobile-first, optimized for speed, and structured for local search, with schema markup and clear service pages that help you rank for searches in Bettendorf and the surrounding Quad Cities.</p>`,
    },
    cta: {
      heading: 'Let’s Build Your Bettendorf Website',
      html: '<p>Tell us about your business and goals. Call <strong>(563) 279-4361</strong> or schedule a free consultation today.</p>',
    },
    faqs: [
      { q: 'How close are you to Bettendorf?', a: 'Our office is in LeClaire, about 15–20 minutes from most of Bettendorf. We regularly meet with Bettendorf clients in person or by video call.' },
      { q: 'Can you add online booking or quote requests to my Bettendorf website?', a: 'Yes. We can integrate online scheduling, quote request forms, and payment tools so customers can book or request service directly from your site, any time of day.' },
      { q: 'Will my website help me rank in Davenport and Illinois too?', a: 'Yes, if you serve those areas. We structure your service pages and Google Business Profile service areas to reach customers throughout the Quad Cities, including <a href="/web-design-davenport-ia/">Davenport</a> and <a href="/web-design-moline-il/">Moline</a> across the I-74 bridge.' },
      { q: 'How do I get more Google reviews for my Bettendorf business?', a: 'We help set up a simple review process, including a direct review link and follow-up messages, and we showcase your best reviews on your website to build trust with new customers.' },
      { q: 'Do you maintain websites after they launch?', a: 'Yes. Our managed website services cover updates, security, daily backups, and monthly content edits, and every website we develop includes management free for the first year.' },
    ],
    nearby: ['web-design-davenport-ia', 'web-design-le-claire-ia', 'web-design-moline-il', 'web-design-east-moline-il'],
  },

  // ---------------------------------------------------------------- Rock Island
  {
    slug: 'web-design-rock-island-il',
    title: 'Rock Island, IL Web Design & SEO Services | Spry Web Tech',
    description: 'Website design, local SEO and hosting for Rock Island, Illinois businesses, from downtown restaurants to Arsenal contractors. Free consultation.',
    h1: 'Web Design in Rock Island, Illinois',
    subtitle: 'Professional websites and local SEO for Rock Island businesses and organizations.',
    driveTime: 'About 30 minutes from our LeClaire office',
    intro: {
      heading: 'Rock Island Web Design With a Local Perspective',
      image: images.bridge,
      html: `<p>Rock Island has a character all its own: a historic downtown and entertainment district, beautiful older neighborhoods, Augustana College, and the Rock Island Arsenal, one of the region’s largest employers. As the county seat of Rock Island County, it is also home to many professional offices, government contractors, and service providers that need a credible online presence.</p>
<p>Spry Web Tech designs websites for Rock Island businesses that are fast, accessible, and built to rank in local search. We are about 30 minutes away in LeClaire and serve clients on both sides of the river.</p>`,
    },
    local: {
      heading: 'Websites for Rock Island’s Unique Mix of Businesses',
      image: images.business,
      html: `<p>Rock Island businesses serve very different audiences, from college students and visitors heading to a show downtown to federal agencies and defense contractors connected to the Arsenal. A one-size-fits-all website rarely works. We tailor your design, messaging, and SEO to the customers you actually want to reach.</p>
<p>We build websites for Rock Island:</p>
<ul>
<li>Restaurants, bars, venues, and downtown retailers</li>
<li>Government contractors, engineering firms, and B2B suppliers</li>
<li>Law firms, accountants, and professional service firms</li>
<li>Nonprofits, churches, and community organizations</li>
<li>Contractors and home service companies serving Illinois homeowners</li>
</ul>
<p>For organizations that work with government agencies or serve the public, we follow web accessibility best practices. Learn more in our article on <a href="/legal-requirements-for-ada-accessible-websites-what-you-need-to-know/">ADA accessible websites</a>.</p>`,
    },
    approach: {
      heading: 'Full-Service Web Support for Rock Island',
      html: `<p>We offer everything your Rock Island business needs online: ${svc.web}, ${svc.seo}, ${svc.mkt}, ${svc.mgd}, ${svc.host}, and ${svc.app}.</p>
<p>Our local SEO work helps you show up when Illinois customers search for what you offer, with optimized Google Business Profiles, Rock Island-focused service content, and structured data that strengthens how search engines and AI tools understand your business.</p>`,
    },
    cta: {
      heading: 'Let’s Talk About Your Rock Island Website',
      html: '<p>Call <strong>(563) 279-4361</strong> or schedule a free consultation to discuss your project and goals.</p>',
    },
    faqs: [
      { q: 'Do you work with Illinois businesses even though you are based in Iowa?', a: 'Absolutely. The Quad Cities is one community that happens to span two states. We serve Rock Island, <a href="/web-design-moline-il/">Moline</a>, and <a href="/web-design-east-moline-il/">East Moline</a> just as closely as our Iowa clients.' },
      { q: 'Can you build websites for government contractors near the Rock Island Arsenal?', a: 'Yes. We build professional B2B websites that clearly present capabilities, certifications, past performance, and contact information, with secure hosting and accessibility best practices.' },
      { q: 'Is my website required to be ADA accessible?', a: 'Accessibility requirements depend on your organization, but an accessible website is good practice for every business and reduces legal risk. We build with accessibility in mind and can review your current site.' },
      { q: 'Can you help my downtown Rock Island restaurant or venue attract more visitors?', a: 'Yes. We optimize for local and “near me” searches, keep menus, events, and hours easy to update, and make sure your site is fast on mobile, where most visitors will find you.' },
      { q: 'How long does a new website take?', a: 'Most small business websites take a few weeks, depending on size and how quickly content is ready. We give you a clear timeline after reviewing your goals.' },
    ],
    nearby: ['web-design-moline-il', 'web-design-davenport-ia', 'web-design-east-moline-il', 'web-design-bettendorf-ia'],
  },

  // ---------------------------------------------------------------- Moline
  {
    slug: 'web-design-moline-il',
    title: 'Moline, IL Web Design & SEO Company | Spry Web Tech',
    description: 'Custom websites, B2B lead generation and local SEO for Moline, Illinois businesses and manufacturers. Quad Cities web design team. Free consultation.',
    h1: 'Web Design in Moline, Illinois',
    subtitle: 'Websites and SEO for Moline’s manufacturers, professionals, and local businesses.',
    driveTime: 'About 25 minutes from our LeClaire office',
    intro: {
      heading: 'Moline Web Design for B2B and Local Businesses',
      image: images.wordpress,
      html: `<p>Moline is the home of John Deere’s world headquarters, the Quad Cities International Airport, and a revitalized downtown along the Mississippi. That combination makes Moline a hub for manufacturers and suppliers, professional firms, hospitality businesses, and the many local companies that serve them.</p>
<p>Spry Web Tech builds websites for Moline businesses that communicate clearly, load fast, and generate real leads. We are about 25 minutes away in LeClaire, just across the I-80 bridge, and work with Illinois clients every day.</p>`,
    },
    local: {
      heading: 'Websites That Win B2B Leads in Moline',
      image: images.pages,
      html: `<p>Many Moline companies sell to other businesses, including manufacturers, machine shops, logistics providers, engineering firms, and industrial suppliers. Their buyers research online long before they pick up the phone. We have built websites for manufacturers and industrial companies, such as <a href="/project-portfolio/industrial-automation-web-design-twilight-automation/">Twilight Automation</a> and <a href="/project-portfolio/manufacturing-website-design-greystone-pallets/">Greystone Pallets</a>, and we know how to present capabilities in a way that builds confidence.</p>
<p>We also help Moline’s consumer-facing businesses, including:</p>
<ul>
<li>Restaurants, hotels, and hospitality businesses near downtown and the airport</li>
<li>Retailers along John Deere Road and the Avenue of the Cities</li>
<li>Medical practices, dentists, and wellness providers</li>
<li>Contractors and home service companies</li>
<li>Professional services, nonprofits, and churches</li>
</ul>`,
    },
    approach: {
      heading: 'Complete Web Services for Moline Businesses',
      html: `<p>Our Moline clients rely on us for ${svc.web}, ${svc.seo}, ${svc.mkt}, ${svc.mgd}, ${svc.host}, and ${svc.app}, including custom portals, quote systems, and integrations with the business software you already use.</p>
<p>Every site is built for speed, security, and search visibility, with structured data and clear service pages that help you reach customers in Moline and throughout the Quad Cities.</p>`,
    },
    cta: {
      heading: 'Ready to Grow Your Moline Business?',
      html: '<p>Call <strong>(563) 279-4361</strong> or schedule a free consultation and let’s plan a website that brings in more of the right customers.</p>',
    },
    faqs: [
      { q: 'Do you build websites for manufacturers and industrial companies in Moline?', a: 'Yes. We build B2B websites for manufacturers, suppliers, and industrial service companies, with capability pages, product and service details, quote request forms, and SEO targeted to the searches your buyers use.' },
      { q: 'Can you integrate my website with our CRM or business software?', a: 'Often, yes. Through our <a href="/application-development/">application development</a> services we can connect forms, quotes, and customer data to many CRMs and business systems using their APIs.' },
      { q: 'How far are you from Moline?', a: 'We are based in LeClaire, Iowa, about 25 minutes from Moline via I-80 or I-74. We meet with Moline clients in person or virtually.' },
      { q: 'Can you help my business show up for searches in both Illinois and Iowa?', a: 'Yes. Many Quad Cities customers cross the river every day. We set up your Google Business Profile service areas and website content to reach customers in Moline, <a href="/web-design-rock-island-il/">Rock Island</a>, <a href="/web-design-east-moline-il/">East Moline</a>, and the Iowa side of the Quad Cities.' },
      { q: 'Do you offer website hosting for Moline businesses?', a: 'Yes. We host websites on fast, secure Google Cloud servers with SSL, daily backups, and a 99.9% uptime commitment, plus local support from our team.' },
    ],
    nearby: ['web-design-east-moline-il', 'web-design-rock-island-il', 'web-design-bettendorf-ia', 'web-design-davenport-ia'],
  },

  // ---------------------------------------------------------------- East Moline
  {
    slug: 'web-design-east-moline-il',
    title: 'East Moline, IL Web Design & Local SEO | Spry Web Tech',
    description: 'Affordable website design and local SEO for East Moline, Illinois businesses, contractors and manufacturers. Quad Cities web design. Free consultation.',
    h1: 'Web Design in East Moline, Illinois',
    subtitle: 'Affordable websites that help East Moline businesses get found and get hired.',
    driveTime: 'About 20 minutes from our LeClaire office',
    intro: {
      heading: 'East Moline Websites That Work as Hard as You Do',
      image: images.business,
      html: `<p>East Moline is a hardworking community with deep roots in manufacturing, a growing riverfront, and a strong base of family-owned businesses, contractors, and trades. Whether your customers are homeowners in East Moline, Silvis, Hampton, and Carbon Cliff or businesses across the Quad Cities, they are searching online before they call.</p>
<p>Spry Web Tech builds affordable, professional websites for East Moline businesses that make it easy for customers to find you, trust you, and contact you. We are about 20 minutes away in LeClaire, just across the I-80 bridge.</p>`,
    },
    local: {
      heading: 'Helping East Moline’s Trades and Small Businesses Grow',
      image: images.search,
      html: `<p>East Moline is home to major manufacturing operations, including John Deere Harvester Works, along with the suppliers, machine shops, and skilled trades that support them. The riverfront area known as The Bend has brought new attention, events, and development to the city, creating fresh opportunities for hospitality and retail businesses.</p>
<p>We build websites for East Moline:</p>
<ul>
<li>Electricians, plumbers, HVAC, roofing, and general contractors</li>
<li>Auto repair shops and specialty services</li>
<li>Manufacturers, fabricators, and industrial suppliers</li>
<li>Restaurants, bars, and event venues</li>
<li>Churches, nonprofits, and community organizations</li>
</ul>
<p>For contractors especially, a clear list of services, photos of real work, easy quote requests, and strong Google reviews make all the difference. See how we helped a local electrical contractor with their <a href="/project-portfolio/electrician-website-design-current-electric-inc/">Current Electric website</a>.</p>`,
    },
    approach: {
      heading: 'Everything You Need Online, From One Local Team',
      html: `<p>We provide ${svc.web}, ${svc.seo}, ${svc.mkt}, ${svc.mgd}, ${svc.host}, and ${svc.app} for East Moline businesses.</p>
<p>Your site will be fast, mobile-friendly, secure, and built with local SEO in mind, so you can compete for searches across East Moline and the Illinois Quad Cities.</p>`,
    },
    cta: {
      heading: 'Let’s Get Your East Moline Business Found',
      html: '<p>Call <strong>(563) 279-4361</strong> or schedule a free consultation to talk about your website.</p>',
    },
    faqs: [
      { q: 'Do you build websites for contractors in East Moline?', a: 'Yes. Contractor websites are one of our specialties. We highlight your services and service area, showcase your work, and add quote request forms and click-to-call buttons that turn visitors into jobs.' },
      { q: 'Can my East Moline business rank in Moline, Silvis, and nearby towns?', a: 'Yes, if you serve those communities. We optimize your Google Business Profile service areas and create helpful service content so you can be found throughout the area you work in.' },
      { q: 'I have a small budget. Can you still help?', a: 'Yes. Affordable websites for small businesses are what we do. We will recommend a solution that fits your budget and can grow with you over time.' },
      { q: 'How far are you from East Moline?', a: 'Our office in LeClaire, Iowa, is about 20 minutes from East Moline across the I-80 bridge. We are glad to meet in person.' },
      { q: 'Can you take over my existing website and keep it updated?', a: 'Yes. Our <a href="/managed-services/">managed website services</a> include updates, security monitoring, daily backups, and monthly content edits, even for websites someone else built.' },
    ],
    nearby: ['web-design-moline-il', 'web-design-le-claire-ia', 'web-design-rock-island-il', 'web-design-bettendorf-ia'],
  },

  // ---------------------------------------------------------------- Princeton
  {
    slug: 'web-design-princeton-ia',
    title: 'Princeton, IA Web Design & SEO | Small Business Websites | Spry Web Tech',
    description: 'Affordable small-business websites and local SEO for Princeton, Iowa, from your neighbors in LeClaire. Get found across Scott County and the Quad Cities.',
    h1: 'Web Design in Princeton, Iowa',
    subtitle: 'Affordable websites for Princeton’s small businesses, from your neighbors just down the river.',
    driveTime: 'About 10 minutes from our LeClaire office',
    intro: {
      heading: 'Small-Town Service, Big-City Results',
      image: images.map,
      html: `<p>Princeton is a small Mississippi River community in northern Scott County, just a few miles up US-67 from our office in LeClaire. Businesses here are often owner-operated and rely on word of mouth, but more and more of their customers, including people driving up from the Quad Cities, find them by searching online first.</p>
<p>Spry Web Tech gives Princeton businesses the same professional, high-performance websites that larger companies use, at a price that makes sense for a small business. And because we are about 10 minutes away, we are happy to stop by and meet in person.</p>`,
    },
    local: {
      heading: 'Helping Princeton Businesses Reach the Whole Quad Cities',
      image: images.seo,
      html: `<p>A business in a small town can still compete for customers across the region. With a well-built website and a strong Google Business Profile, a Princeton contractor, marina, restaurant, or service provider can show up for searches throughout Scott County and the Quad Cities.</p>
<p>We help Princeton businesses:</p>
<ul>
<li>Get listed and optimized on Google Business Profile and Google Maps</li>
<li>Show up for searches from customers in LeClaire, Bettendorf, Davenport, and Clinton</li>
<li>Share hours, menus, seasonal information, and events in one easy place</li>
<li>Collect and showcase customer reviews</li>
<li>Look professional and trustworthy to first-time customers</li>
</ul>
<p>Not sure where to start? Our free <a href="/blog/">articles</a> on local SEO are a great introduction, and we are always happy to answer questions.</p>`,
    },
    approach: {
      heading: 'A Simple, Affordable Path to a Great Website',
      html: `<p>We keep things simple for small businesses. You get one local partner for ${svc.web}, ${svc.seo}, ${svc.mkt}, ${svc.mgd}, and ${svc.host}.</p>
<p>Your website will be mobile-friendly, fast, and secure, and every website we develop includes our website management service free for the first year, so you can focus on running your business.</p>`,
    },
    cta: {
      heading: 'Let’s Build Your Princeton Business Website',
      html: '<p>Call <strong>(563) 279-4361</strong> or schedule a free consultation. We would love to help a fellow river-town business grow.</p>',
    },
    faqs: [
      { q: 'Do I really need a website if most of my customers come from word of mouth?', a: 'Yes. Even when customers hear about you from a friend, most will look you up online before calling. A professional website and Google Business Profile confirm you are legitimate and make it easy to get in touch.' },
      { q: 'Can a Princeton business show up in Quad Cities search results?', a: 'Yes. By setting up your Google Business Profile service areas and creating clear service pages, you can reach customers in <a href="/web-design-le-claire-ia/">Le Claire</a>, <a href="/web-design-bettendorf-ia/">Bettendorf</a>, <a href="/web-design-davenport-ia/">Davenport</a>, and beyond.' },
      { q: 'How affordable is a small business website?', a: 'We specialize in affordable websites for small businesses. After a free consultation we will give you a clear quote. Hosting and maintenance are available for $450 per year.' },
      { q: 'Will you meet with me in Princeton?', a: 'Yes. We are based in LeClaire, about 10 minutes away, and are happy to meet at your business.' },
      { q: 'Can I update the website myself?', a: 'Yes. We build on WordPress so you can make simple changes yourself, and our maintenance plan includes 2 hours of edits every month if you would rather we handle it.' },
    ],
    nearby: ['web-design-le-claire-ia', 'web-design-clinton-ia', 'web-design-bettendorf-ia', 'web-design-davenport-ia'],
  },

  // ---------------------------------------------------------------- Clinton
  {
    slug: 'web-design-clinton-ia',
    title: 'Clinton, IA Web Design & SEO Services | Spry Web Tech',
    description: 'Professional website design, local SEO and hosting for Clinton, Iowa businesses. A nearby Quad Cities web design team serving Clinton County.',
    h1: 'Web Design in Clinton, Iowa',
    subtitle: 'Professional websites and local SEO for Clinton and Clinton County businesses.',
    driveTime: 'About 30–35 minutes from our LeClaire office',
    intro: {
      heading: 'Clinton Web Design From a Team Just Down the River',
      image: images.bridge,
      html: `<p>Clinton is the county seat of Clinton County and a regional hub for the communities along the Mississippi north of the Quad Cities. Its businesses serve customers on both sides of the river, from Clinton, Camanche, and DeWitt to Fulton and the surrounding Illinois towns.</p>
<p>Spry Web Tech is about 30–35 minutes south in LeClaire, an easy drive up US-67. We build custom websites for Clinton businesses that look professional, load fast, and help you get found when local customers search.</p>`,
    },
    local: {
      heading: 'Websites for Clinton’s Industry, Healthcare, and Small Businesses',
      image: images.wordpress,
      html: `<p>Clinton has a long history in manufacturing and river commerce, and today its economy includes major industrial employers, healthcare providers, and a downtown and riverfront filled with independent businesses. Many of those businesses compete with larger Quad Cities companies for the same customers online.</p>
<p>We build websites for Clinton:</p>
<ul>
<li>Manufacturers, industrial suppliers, and trucking and logistics companies</li>
<li>Medical, dental, and senior-care providers</li>
<li>Contractors, home services, and agricultural businesses</li>
<li>Downtown and riverfront restaurants and retailers</li>
<li>Nonprofits, churches, and community organizations</li>
</ul>
<p>With the right local SEO strategy, a Clinton business can own its hometown search results and compete for customers in the Quad Cities as well.</p>`,
    },
    approach: {
      heading: 'Full-Service Web Support for Clinton Businesses',
      html: `<p>Our Clinton clients rely on us for ${svc.web}, ${svc.seo}, ${svc.mkt}, ${svc.mgd}, ${svc.host}, and ${svc.app}.</p>
<p>Because you work directly with our team, you get fast answers and personal service, whether we are meeting at your office in Clinton or on a quick video call.</p>`,
    },
    cta: {
      heading: 'Ready to Grow Your Clinton Business Online?',
      html: '<p>Call <strong>(563) 279-4361</strong> or schedule a free consultation to get started.</p>',
    },
    faqs: [
      { q: 'Do you work with businesses in Clinton, Iowa?', a: 'Yes. We serve Clinton and Clinton County businesses from our office in LeClaire, about 30–35 minutes away. We can meet in Clinton or online, whichever you prefer.' },
      { q: 'Can my Clinton business also reach customers in the Quad Cities?', a: 'Yes. We can target searches in Clinton and in the Quad Cities through your Google Business Profile service areas and dedicated service content, as long as you genuinely serve those areas.' },
      { q: 'Can you help customers in Fulton and Illinois find my business?', a: 'Yes. Many Clinton businesses serve both sides of the river. We optimize your website and listings to reach customers in Fulton and nearby Illinois communities too.' },
      { q: 'Do you host and maintain websites for Clinton businesses?', a: 'Yes. We offer fast Google Cloud hosting, SSL, daily backups, security monitoring, updates, and monthly content edits through our <a href="/managed-services/">managed website services</a>.' },
      { q: 'How do I get started?', a: 'Schedule a free consultation or call (563) 279-4361. We will learn about your business, review your current website (if you have one), and recommend the best next step.' },
    ],
    nearby: ['web-design-princeton-ia', 'web-design-le-claire-ia', 'web-design-bettendorf-ia', 'web-design-east-moline-il'],
  },
];
