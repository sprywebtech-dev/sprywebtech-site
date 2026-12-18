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
  /** Longer city-specific articles shown between the local section and the approach section. */
  sections: { heading: string; html: string }[];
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
      { q: 'Can my website show events and festival weekends in Google search?', a: 'Yes. We can build event pages with structured data (schema markup) so Google understands the date, time, and location of each event. That gives your events a chance to appear in Google’s event listings when people search for things to do in Le Claire.' },
      { q: 'Should I sell gift cards or products online?', a: 'For many Le Claire shops and restaurants, yes. Online gift cards and a small online store help you earn revenue from past visitors during the slower months and around the holidays. We can add simple, secure eCommerce to your site and keep it easy to manage.' },
      { q: 'I run a home service business from my house. Do I have to show my address?', a: 'No. Google lets service businesses hide their address and list the towns they serve instead. We set up your Google Business Profile and website service-area pages so you can reach customers across Scott County while keeping your home address private.' },
    ],
    nearby: ['web-design-princeton-ia', 'web-design-bettendorf-ia', 'web-design-davenport-ia', 'web-design-east-moline-il'],
    sections: [
      {
        heading: 'Marketing a River-Town Business All Year Long',
        html: `<p>Anyone who runs a business on Cody Road knows the rhythm of a Le Claire year. Spring brings the first warm weekends and the return of day-trippers. Summer fills the riverfront, the shops, and the tasting rooms. Fall has Tugfest, when Le Claire and Port Byron pull a rope across the Mississippi, along with leaf-peeping drives up the Great River Road. Then winter arrives, foot traffic slows, and the businesses with a strong online presence are the ones that keep their phones ringing.</p>
<p>A good website for a Le Claire business is built around that rhythm. Instead of a static brochure that says the same thing in January as it does in July, we plan your site so the parts that change are easy to change:</p>
<ul>
<li><strong>Hours and seasonal schedules</strong> that you or we can update in a minute, and that match what Google shows in your Business Profile so visitors never arrive to a locked door</li>
<li><strong>Event pages</strong> for live music, tastings, classes, sidewalk sales, and festival weekends, marked up with structured data so they can appear in Google’s event listings</li>
<li><strong>Gift cards and online ordering</strong> that let regulars and past visitors support you during the slow months</li>
<li><strong>Email sign-up forms</strong> that turn a summer visitor into someone you can invite back in October</li>
</ul>
<p>We also think about the off-season as an opportunity. Winter is when people plan trips, book group outings, and search for holiday gifts. It is the right time to publish a blog post about your spring lineup, refresh your photos, and make sure your Google Business Profile is fully filled out before the busy season begins. Our <a href="/managed-services/">managed website services</a> include two hours of edits each month, which is usually plenty to keep a Le Claire shop, restaurant, or attraction current all year.</p>
<p>The result is a website that does not just look nice, but actually supports the way your business earns money across all four seasons.</p>`,
      },
      {
        heading: 'What Visitors Search for When They Arrive in Le Claire',
        html: `<p>Most people who visit Le Claire come from somewhere else: the rest of the Quad Cities, eastern Iowa, northern Illinois, or a road trip along the river. Many of them make decisions on their phones after they park. They search for things like “restaurants in Le Claire,” “things to do near the Buffalo Bill Museum,” “antiques near me,” or “coffee Le Claire Iowa,” and they choose from the handful of businesses Google shows on the map.</p>
<p>Getting into that short list depends on a few things we focus on for every Le Claire client:</p>
<ul>
<li><strong>Relevance.</strong> Your website and Google Business Profile need to say clearly what you offer, using the words visitors actually type. A boutique that sells home décor, gifts, and local art should say so in plain language, not just in a stylish logo.</li>
<li><strong>Proximity and accuracy.</strong> Your address, map pin, phone number, and hours have to be correct and consistent everywhere they appear online, including Apple Maps, Bing, Yelp, and tourism sites.</li>
<li><strong>Prominence.</strong> Reviews, photos, and mentions on other local websites signal to Google that people know and like your business. We help you build a steady stream of fresh reviews and showcase the best ones on your site.</li>
<li><strong>Speed on a phone.</strong> A visitor standing on a sidewalk with one bar of signal will not wait for a slow, image-heavy page. We build lightweight sites that load quickly even on weak mobile connections.</li>
</ul>
<p>We also look for ways to connect your business to the things that already bring people to town. A restaurant can create a page for groups visiting the Buffalo Bill Museum. A gift shop can publish a guide to spending a day in Le Claire. A distillery or winery can explain tours and tastings in detail. Helpful content like this earns links, gets shared, and gives Google more reasons to show you to visitors who are planning a trip.</p>
<p>The same ideas help with AI search tools, which increasingly answer questions like “where should I eat in Le Claire?” by summarizing what they find on websites and reviews. Clear, accurate, well-structured information gives your business the best chance to be part of those answers.</p>`,
      },
      {
        heading: 'Websites for Le Claire Contractors, Professionals, and Home Services',
        html: `<p>Le Claire is more than a tourist destination. The town and the surrounding Pleasant Valley area have seen steady residential growth, and with new homes come homeowners who need builders, remodelers, landscapers, plumbers, electricians, cleaners, insurance agents, financial advisors, and healthcare providers. Many of those businesses are based right here and serve customers from Princeton down to Bettendorf and Davenport.</p>
<p>A service business needs a different kind of website than a shop on Cody Road. Instead of hours and events, it needs to answer the questions a homeowner has before they call:</p>
<ul>
<li>Do you offer the exact service I need?</li>
<li>Do you work in my town?</li>
<li>Can I see examples of your work and what other customers say about you?</li>
<li>Are you licensed, insured, and easy to reach?</li>
<li>How do I get a quote, and how quickly will you respond?</li>
</ul>
<p>We answer those questions with dedicated service pages, a clear service-area section, project galleries, real reviews, and quote forms that send leads straight to your inbox and save them securely so nothing gets lost. Click-to-call buttons and simple forms make it easy for someone on a phone to reach you in seconds.</p>
<p>For local SEO, we set up your Google Business Profile as a service-area business when that fits, so you can reach customers across Scott County without listing a home address. We then build content around the services and communities you genuinely serve, which helps you show up when someone in Bettendorf searches for “deck builder near me” or someone in Princeton searches for “electrician.”</p>
<p>See how this works in practice in <a href="/our-work/">our portfolio</a>, which includes websites for contractors, manufacturers, and professional service firms across the Quad Cities.</p>`,
      },
      {
        heading: 'Why a Hometown Web Team Makes the Difference',
        html: `<p>There is no shortage of national website companies that promise a new site in a weekend. What they cannot offer is someone who knows where your shop is, understands why your Saturday in July looks nothing like your Tuesday in February, and can stop by to talk things through over coffee. As a veteran-owned company based in LeClaire, that is exactly what we provide.</p>
<p>Here is what working with us typically looks like:</p>
<ol>
<li><strong>A free conversation.</strong> We meet at your business or ours, learn about your customers and goals, and look at your current website and Google presence together.</li>
<li><strong>A clear plan and quote.</strong> You get a written recommendation covering pages, features, timeline, and price, with no surprise add-ons later.</li>
<li><strong>Design and content.</strong> We design a custom look that fits your brand and write or polish the content so it speaks to both visitors and search engines.</li>
<li><strong>Build and review.</strong> You review the site on a private link, and we refine it until it is right.</li>
<li><strong>Launch and support.</strong> We launch on <a href="/fast-cloud-hosting/">fast cloud hosting</a>, connect analytics and Search Console, and keep the site updated and backed up. Management is free for the first year on every website we develop.</li>
</ol>
<p>Because we live and work in the same community, our reputation is tied to yours. When your website brings in more customers, Le Claire benefits, and so do we. That shared stake is why we treat every local project as a long-term relationship rather than a one-time job.</p>`,
      },
    ],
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
      { q: 'Should I create a separate page for every Davenport neighborhood?', a: 'Usually not. Pages that only swap the neighborhood name are treated as low-quality doorway pages by Google. We create location content only when there is something genuinely useful to say, such as directions for a specific office or real projects completed in that area.' },
      { q: 'How long does it take to rank in Davenport?', a: 'It depends on your industry and competition. Improvements to your Google Business Profile and website can show results within weeks, while competitive searches often take several months of steady SEO work, content, and reviews. We give you an honest estimate after reviewing your market.' },
      { q: 'Can you track how many calls and leads my website generates?', a: 'Yes. We connect your site to analytics and Google Search Console and can track form submissions and phone calls, so you can see how many inquiries your website produces and which pages bring them in.' },
    ],
    nearby: ['web-design-bettendorf-ia', 'web-design-rock-island-il', 'web-design-moline-il', 'web-design-le-claire-ia'],
    sections: [
      {
        heading: 'How We Size Up Your Davenport Competition',
        html: `<p>In a smaller town, a decent website and a Google Business Profile can be enough to rank near the top. Davenport is different. With roughly 100,000 residents and the largest concentration of businesses in the Quad Cities, almost every service category has a dozen or more companies competing for the same searches. Before we design anything, we study who you are up against.</p>
<p>Our competitive review for a Davenport business usually covers:</p>
<ul>
<li><strong>Who ranks today.</strong> We look at the businesses that appear in the Google map results and the organic listings for your most valuable searches, such as “Davenport family dentist” or “roof repair Davenport IA.”</li>
<li><strong>Why they rank.</strong> We compare their review counts and ratings, the depth of their service pages, their site speed, how they use structured data, and how many local websites link to them.</li>
<li><strong>Where the gaps are.</strong> Often the leaders have slow, outdated websites, thin service pages, or no content for specific services and neighborhoods. Those gaps are your opportunity.</li>
<li><strong>Which keywords matter.</strong> We find the searches that bring paying customers, not just traffic, and map each one to a page on your site.</li>
</ul>
<p>This research shapes the whole project. It tells us which services deserve their own pages, what questions those pages should answer, and how your site should be organized so Google can understand it. It also sets realistic expectations. Some searches can be won quickly; others will take months of steady work, reviews, and content. We will tell you which is which up front.</p>
<p>Smaller and newer businesses regularly outrank bigger names in Davenport, not because they spend more, but because they are more focused, more helpful, and more consistent. That is the approach we take with every client.</p>`,
      },
      {
        heading: 'Reaching Customers in Every Part of Davenport',
        html: `<p>Davenport is a big city made up of very different areas, and people often search with a neighborhood or landmark in mind. Someone downtown may want a lunch spot within walking distance of the Figge Art Museum or the Adler Theatre. A family in northwest Davenport may want a dentist close to home. A homeowner in the Hilltop or McClellan Heights area may search for a contractor who understands older houses, while a business owner along Kimberly Road or Elmore Avenue may care most about easy parking and quick service.</p>
<p>We help Davenport businesses reach the parts of the city that matter to them in a few ways:</p>
<ul>
<li><strong>Accurate location signals.</strong> Your address, map pin, and Google Business Profile categories tell Google where you are and what you do. Getting these exactly right is the foundation of map rankings.</li>
<li><strong>Helpful local content.</strong> Instead of copy-and-paste “neighborhood pages,” which Google treats as spam, we create genuinely useful content, such as directions and parking details for a downtown office, a project gallery from older homes in central Davenport, or a guide to services for the growing north side.</li>
<li><strong>Service-area strategy.</strong> If you travel to customers, we set up your profile and site to reflect every part of the city and the nearby communities you serve, including Bettendorf, Eldridge, Blue Grass, and Walcott.</li>
<li><strong>Event and seasonal tie-ins.</strong> Davenport hosts events that draw big crowds, from River Bandits games at Modern Woodmen Park to the Bix 7 road race and jazz festival in July. Restaurants, hotels, and retailers can create timely content that captures that traffic.</li>
</ul>
<p>The goal is simple: when someone in your part of Davenport searches for what you offer, your business should be one of the first they see, and your website should make it obvious why they should choose you.</p>`,
      },
      {
        heading: 'Websites for Davenport Healthcare and Professional Practices',
        html: `<p>Healthcare and professional services are a large part of Davenport’s economy. The city is home to Palmer College of Chiropractic, known as the birthplace of chiropractic, along with St. Ambrose University, major hospital systems, and hundreds of independent clinics, law offices, accounting firms, and financial practices. These businesses share a challenge: patients and clients are choosing someone to trust with their health, money, or legal matters, and they judge that trust largely by what they see online.</p>
<p>For Davenport practices we focus on:</p>
<ul>
<li><strong>Credibility.</strong> Professional photography where possible, provider and attorney bios, credentials, memberships, and real reviews that show who you are.</li>
<li><strong>Clarity.</strong> Separate, detailed pages for each treatment, practice area, or service, written in plain language that answers the questions people actually ask.</li>
<li><strong>Easy next steps.</strong> Appointment requests, online scheduling links, new-patient forms, insurance information, and click-to-call buttons that work well on a phone.</li>
<li><strong>Privacy and security.</strong> Secure hosting, SSL, careful form handling, and guidance on what information should and should not be collected through a website form.</li>
<li><strong>Accessibility.</strong> Readable text, proper contrast, alt text, and keyboard-friendly navigation, which help every visitor and reduce legal risk.</li>
</ul>
<p>Search engines hold health and finance websites to a higher standard because the information can affect people’s lives. Google looks for experience, expertise, and trustworthiness. We help you demonstrate all three through clear authorship, accurate content, and structured data that connects your practice, your providers, and your location.</p>
<p>Chiropractors in particular face strong competition in Davenport given the city’s history with the profession. A focused website with condition-specific pages and a steady review strategy can make a meaningful difference in how many new patients find you.</p>`,
      },
      {
        heading: 'Redesigning a Davenport Website Without Losing Rankings',
        html: `<p>Many Davenport businesses already have a website that has been online for years. It may look dated or load slowly, but it also has history: pages that rank, links from other sites, and bookmarks from loyal customers. A careless redesign can throw all of that away overnight. We have seen businesses lose a large share of their search traffic after a redesign simply because old page addresses stopped working.</p>
<p>When we rebuild an existing site, we protect what you have earned:</p>
<ol>
<li><strong>Inventory.</strong> We crawl your current site and pull data from Google Search Console to see which pages bring in traffic and which keywords they rank for.</li>
<li><strong>Content mapping.</strong> Every valuable page gets a home on the new site. We improve and expand content rather than deleting it.</li>
<li><strong>Redirects.</strong> Old addresses are permanently redirected to their new equivalents with 301 redirects, so visitors and search engines land in the right place.</li>
<li><strong>Technical checks.</strong> We confirm titles, descriptions, headings, structured data, sitemaps, and internal links before launch.</li>
<li><strong>Monitoring.</strong> After launch we watch Search Console for errors and track rankings and leads, fixing anything that needs attention quickly.</li>
</ol>
<p>Done this way, a redesign usually improves rankings rather than hurting them, because the new site is faster, better organized, and more helpful than the old one.</p>
<p>We also make sure you can measure results. Every site we launch is connected to analytics and Search Console, and we can track phone calls and form submissions so you know how many customers your website is actually producing. For a Davenport business investing in its online presence, those numbers are what matter.</p>`,
      },
      {
        heading: 'Restaurants and Shops in Downtown and the Village of East Davenport',
        html: `<p>Downtown Davenport and the Village of East Davenport have some of the most distinctive independent businesses in the Quad Cities: locally owned restaurants, breweries, coffee shops, boutiques, galleries, and salons in historic buildings near the river. They compete not only with each other but with chain restaurants and big-box stores along the busy commercial corridors, which usually have much bigger marketing budgets.</p>
<p>Independent businesses win by being memorable and easy to choose. Their websites should capture the personality that makes them worth the trip, while making practical details effortless to find. For downtown and Village businesses, we focus on:</p>
<ul>
<li>Menus and product highlights that are easy to read on a phone, not buried in a PDF</li>
<li>Parking tips and directions, which matter to visitors unfamiliar with downtown streets</li>
<li>Private event and catering pages for rehearsal dinners, office parties, and group gatherings</li>
<li>Photos that show your space, your team, and what you make</li>
<li>Connections to nearby attractions, such as the riverfront, the Figge, and the Adler, for visitors planning a day or evening out</li>
</ul>
<p>Smaller, character-filled businesses also tend to have great stories, and stories make great content. A page about the history of your building, the people behind your menu, or the local makers whose products you carry gives search engines more to understand and gives visitors more reasons to choose you over a chain.</p>`,
      },
    ],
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
      { q: 'Can my website connect to the booking software I already use?', a: 'In most cases, yes. Many scheduling, salon, dental, and field-service platforms offer booking widgets or links that we can integrate into your site so customers can book without leaving it.' },
      { q: 'How can my restaurant get found by families at Bettendorf tournaments?', a: 'Keep your Google Business Profile complete and accurate, add photos and attributes like “good for kids,” make your menu and ordering easy to use on a phone, and publish helpful content such as large-group or team ordering information. We can handle all of this for you.' },
      { q: 'Is a fast website really that important?', a: 'Yes. Google uses page-experience signals such as Core Web Vitals in its rankings, and visitors on phones leave slow pages quickly. A fast website helps you rank better and turns more visitors into customers.' },
      { q: 'Who owns my website and domain if I work with you?', a: 'You do. Your domain name, content, and website belong to your business. If you ever decide to move on, we help with the transition rather than holding your site hostage.' },
    ],
    nearby: ['web-design-davenport-ia', 'web-design-le-claire-ia', 'web-design-moline-il', 'web-design-east-moline-il'],
    sections: [
      {
        heading: 'Turning Bettendorf Website Visitors Into Booked Appointments',
        html: `<p>Bettendorf customers are busy. Many are juggling work, school pickups, practices, and weekend tournaments, and they do a lot of their shopping and scheduling on their phones in short bursts of free time. If your website makes them hunt for a phone number or wait until business hours to request an appointment, there is a good chance they will move on to a competitor who makes it easier.</p>
<p>We design Bettendorf websites around one question: what is the simplest possible path from “I found you” to “I’m booked”? Depending on your business, that might include:</p>
<ul>
<li><strong>Online scheduling</strong> for dentists, salons, therapists, tutors, fitness studios, and service companies, connected to the booking system you already use</li>
<li><strong>Quote and estimate requests</strong> with fields for project details and photo uploads, so contractors can respond with useful information on the first call</li>
<li><strong>Class and program registration</strong> for youth sports, dance, music, and education programs, with clear schedules, age groups, and pricing</li>
<li><strong>Prominent click-to-call and text options</strong> that stay visible as visitors scroll on a phone</li>
<li><strong>Fast confirmation emails</strong> so customers know their request went through and what happens next</li>
</ul>
<p>Every form we build sends leads straight to your inbox and stores them securely, so a busy week never means a lost customer. We also look at the details that quietly cost businesses money: confusing navigation, buttons that are hard to tap, pages that load slowly on cellular data, and forms that ask for too much information too soon.</p>
<p>Small improvements add up. A website that converts a few more visitors each week into calls and appointments can easily pay for itself, even before any additional SEO work brings in more traffic.</p>`,
      },
      {
        heading: 'Capturing Visitor Traffic From Tournaments and Events',
        html: `<p>Bettendorf draws a steady stream of visitors from outside the Quad Cities. The TBK Bank Sports Complex hosts youth tournaments that bring teams and families from across Iowa, Illinois, and beyond for full weekends. The riverfront casino and hotel, the Family Museum, and community events add even more out-of-town traffic. Those visitors need places to eat, sleep, shop, get gas, grab coffee, and find something to do between games.</p>
<p>Almost none of them know the area, so they search. Typical searches include “restaurants near TBK Sports Complex,” “pizza Bettendorf,” “hotels near me,” “breakfast Bettendorf Iowa,” or “things to do in the Quad Cities with kids.” The businesses that appear in those results and make a good first impression on a phone win the business.</p>
<p>For Bettendorf restaurants, hotels, and retailers, we help capture that traffic by:</p>
<ul>
<li>Keeping hours, menus, and location details accurate and easy to read on a phone</li>
<li>Optimizing your Google Business Profile with the right categories, photos, and attributes such as “good for kids” or “large groups”</li>
<li>Creating helpful content, like a page for team dinners and large-group orders, or a guide for visiting families</li>
<li>Making online ordering, reservations, and directions one tap away</li>
<li>Encouraging reviews from happy visitors, which strongly influence where other traveling families choose to go</li>
</ul>
<p>Tournament weekends happen throughout the year, so this kind of content keeps working long after it is published. A team manager planning a trip a month in advance is just as valuable as a hungry parent searching between games, and a well-built website serves both.</p>`,
      },
      {
        heading: 'Websites for Bettendorf Home Builders and Home Service Pros',
        html: `<p>Bettendorf has added new neighborhoods steadily over the past couple of decades, especially on the north and east sides of town and in the Pleasant Valley area. New homes and growing families create constant demand for builders, remodelers, landscapers, fence and deck companies, roofers, HVAC technicians, plumbers, electricians, cleaners, and lawn care services.</p>
<p>Homeowners in Bettendorf tend to do their homework. Before they invite someone into their home or sign a contract, they compare websites, read reviews, look at photos of past work, and check whether a company seems established and trustworthy. A contractor website needs to make that research easy.</p>
<p>The home service websites we build typically include:</p>
<ul>
<li><strong>Individual service pages</strong> for each type of work you want more of, so you can rank for specific searches like “bathroom remodel Bettendorf” instead of only your company name</li>
<li><strong>Project galleries</strong> with real before-and-after photos and short descriptions of the work</li>
<li><strong>Reviews and testimonials</strong> pulled from real customers, displayed near your calls to action</li>
<li><strong>Trust signals</strong> such as licensing, insurance, warranties, years in business, and professional memberships</li>
<li><strong>A clear service area</strong> listing Bettendorf, Davenport, LeClaire, Pleasant Valley, Riverdale, and any other communities you cover</li>
</ul>
<p>We pair the website with local SEO, including a complete Google Business Profile, consistent listings on other directories, and a simple process for requesting reviews after every job. Over time, that combination builds the kind of visibility that keeps your schedule full without relying entirely on paid advertising.</p>
<p>You can see examples of contractor and trade websites we have built in <a href="/our-work/">our work</a>.</p>`,
      },
      {
        heading: 'Speed, Security, and Reaching Both Sides of the I-74 Bridge',
        html: `<p>The I-74 bridge connects Bettendorf directly to Moline, and the trip across the river takes only a few minutes. For many Bettendorf businesses, customers in Moline, East Moline, and Rock Island are just as important as customers in Iowa. Your website and local SEO should reflect the full area you actually serve.</p>
<p>We help Bettendorf companies reach the Illinois Quad Cities by listing those communities in your Google Business Profile service area, mentioning them naturally in your content, and creating dedicated pages when you have real projects, offices, or services there. Because the whole region shares one media market and one identity, a strong “Quad Cities” presence often matters as much as ranking for “Bettendorf” alone.</p>
<p>Behind the scenes, technical quality makes all of this work. Google measures how quickly pages load and respond on real phones through its Core Web Vitals, and it uses that data when ranking sites. Visitors notice too: a slow site loses impatient customers before they ever see your offer. Every Bettendorf website we build is designed to be fast, with optimized images, lean code, and reliable <a href="/fast-cloud-hosting/">cloud hosting</a>.</p>
<p>Security is just as important. Outdated plugins and neglected websites are a common target for hackers, and a compromised site can be flagged by Google or used to send spam in your name. Our <a href="/managed-services/">managed website services</a> include software updates, security monitoring, daily backups, and monthly content edits, so your site stays healthy without taking up your time. Every website we develop includes this management free for the first year.</p>`,
      },
      {
        heading: 'Questions to Ask Before Hiring a Bettendorf Web Designer',
        html: `<p>Choosing a web designer is a bigger decision than it first appears. Your website will represent your business for years, and switching providers later can be expensive and disruptive. Whether you hire us or someone else, these are the questions we encourage every Bettendorf business owner to ask before signing anything:</p>
<ul>
<li><strong>Who owns the website and the domain?</strong> You should own your domain name, your content, and your website files. Be cautious of arrangements where leaving means losing your site.</li>
<li><strong>Is the design custom or a reused template?</strong> Templates are not always bad, but you should know what you are paying for and whether your site will look like dozens of others.</li>
<li><strong>What is included after launch?</strong> Ask about hosting, security updates, backups, and how content changes are handled. A cheap build with no support often costs more in the long run.</li>
<li><strong>How will the site be found?</strong> A beautiful website that nobody sees does not help your business. Ask how the designer handles page titles, structured data, site speed, and your Google Business Profile.</li>
<li><strong>Can I see similar work?</strong> Look at sites the designer has built for businesses like yours, and check how fast they load on your phone.</li>
<li><strong>How will we measure success?</strong> Calls, form submissions, bookings, and rankings should all be trackable.</li>
</ul>
<p>We are happy to answer every one of these questions in writing. You own your domain and content, every design is created for your business, and every website we develop includes our management service free for the first year. You can browse examples in <a href="/our-work/">our work</a>, and we will gladly walk through how a project for your Bettendorf business would be planned, built, and measured before you commit to anything.</p>
<p>The right partner should make the process feel clear and comfortable, not confusing. If something in a proposal does not make sense, ask. A good web designer will explain it in plain language.</p>`,
      },
    ],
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
      { q: 'What should a government contractor’s website include?', a: 'At a minimum: a clear summary of your capabilities, your NAICS codes, CAGE code and UEI, any certifications or small-business designations, past performance examples, a downloadable capability statement, and an easy way to reach the right contact. We build all of this into a professional, secure site.' },
      { q: 'Can you add event listings that show up in Google for my venue?', a: 'Yes. We build event pages with structured data so Google can understand the date, time, and location of each show or event, which gives them a chance to appear in Google’s event results for people searching for things to do in Rock Island.' },
      { q: 'Can nonprofits accept donations through their website?', a: 'Yes. We can add secure online donation forms using trusted payment providers, along with volunteer sign-ups and event registration, so supporters can get involved in a few clicks.' },
      { q: 'How can a contractor rank for work on older and historic homes?', a: 'Create dedicated pages for the specialized work you do on older homes, such as wiring updates, plaster repair, or window restoration, and support them with before-and-after photos and reviews from those projects. Specific, experience-based content like this ranks well and attracts homeowners who value careful work.' },
      { q: 'Can you help my business reach students and families at Augustana?', a: 'Yes. We can create content aimed at students and visiting families, such as student discounts, delivery areas, directions from campus, and information for move-in and graduation weekends, published ahead of the busiest times of year.' },
    ],
    nearby: ['web-design-moline-il', 'web-design-davenport-ia', 'web-design-east-moline-il', 'web-design-bettendorf-ia'],
    sections: [
      {
        heading: 'B2B Websites for Rock Island Arsenal Contractors and Suppliers',
        html: `<p>The Rock Island Arsenal sits on an island in the Mississippi between Rock Island and Davenport and is one of the largest employers in the region. It is home to major Army commands and a government-owned manufacturing arsenal, and it supports a wide network of defense contractors, engineering firms, IT providers, logistics companies, and manufacturers throughout Rock Island County and the Quad Cities.</p>
<p>Businesses that sell to government agencies and prime contractors need a very different website than a restaurant or retail shop. Contracting officers, program managers, and procurement teams visit your site to answer specific questions quickly: What exactly can you do? Are you registered and qualified? Have you done this kind of work before? Who should we contact?</p>
<p>We build B2B and government-contractor websites that answer those questions clearly, with:</p>
<ul>
<li><strong>Capabilities pages</strong> that describe your core competencies in specific, plain language</li>
<li><strong>A downloadable capability statement</strong> that matches your website and is easy to share</li>
<li><strong>Company data</strong> such as your NAICS codes, CAGE code, UEI, certifications, and small-business or veteran-owned status, presented in a scannable format</li>
<li><strong>Past performance</strong> summaries and case studies, written within whatever limits your contracts allow</li>
<li><strong>Careers pages</strong> that help you recruit engineers, technicians, and cleared staff in a competitive hiring market</li>
</ul>
<p>We also pay close attention to accessibility, security, and professionalism. Many government and large-company buyers expect websites to meet accessibility standards, load securely, and present information without clutter. As a veteran-owned business ourselves, we understand the importance of presenting your company with the precision and credibility this market expects.</p>`,
      },
      {
        heading: 'Getting Found in The District and Downtown Rock Island',
        html: `<p>Downtown Rock Island, including the entertainment area known as The District, has long been one of the Quad Cities’ go-to destinations for a night out. Restaurants, bars, live music venues, and the riverfront draw crowds on weekends, while nearby attractions such as Circa ’21 Dinner Playhouse, Schwiebert Riverfront Park, the Quad City Botanical Center, and the casino bring visitors from across the region.</p>
<p>For downtown businesses, the most valuable customers are often people deciding where to go tonight. They search for things like “bars near me,” “live music Rock Island,” “dinner before a show,” or “restaurants downtown Quad Cities.” Winning those searches depends on a website and Google Business Profile that are:</p>
<ul>
<li><strong>Current.</strong> Menus, specials, hours, and upcoming events should always be up to date. Nothing loses a customer faster than showing up to find a different menu or a closed door.</li>
<li><strong>Mobile-first.</strong> Almost all of this traffic comes from phones. Your site should load instantly and make the menu, directions, and reservations easy to reach with a thumb.</li>
<li><strong>Visual.</strong> Great photos of your food, drinks, space, and events help people choose you over the place next door.</li>
<li><strong>Connected.</strong> Event calendars, ticket links, online ordering, and social media should all work together instead of living in separate places.</li>
</ul>
<p>We also help venues and event organizers use structured data so concerts, shows, and special events can appear in Google’s event listings. For theater-goers, a simple “dinner before the show” page that mentions nearby venues can attract a steady stream of reservations from people planning a night out.</p>
<p>When your website does this well, it works like a host at the door, welcoming new visitors and giving them every reason to choose you.</p>`,
      },
      {
        heading: 'Reaching Augustana College Students, Families, and Visitors',
        html: `<p>Augustana College brings thousands of students to Rock Island, along with parents, prospective students, alumni, visiting teams, and guests for concerts, games, and graduation. That steady flow of people creates opportunities for businesses near campus and throughout the city, from restaurants and coffee shops to apartment owners, auto shops, salons, healthcare providers, and hotels.</p>
<p>College audiences behave differently online. Students rely almost entirely on their phones, compare options quickly, and pay close attention to reviews and social media. Parents and visitors, on the other hand, often plan ahead and look for reassurance about quality, safety, and convenience. A website that serves both groups needs to be fast, clear, and trustworthy.</p>
<p>For Rock Island businesses that serve the campus community, we often recommend:</p>
<ul>
<li>Pages that speak directly to students, such as student discounts, late hours, delivery areas, or walking directions from campus</li>
<li>Information for visiting families around move-in, parents’ weekends, and commencement, when demand for dining and lodging spikes</li>
<li>Rental property websites with clear floor plans, photos, pricing, availability, and online applications</li>
<li>Strong review strategies, since younger customers weigh reviews heavily</li>
</ul>
<p>Timing matters too. Content about move-in or graduation should be published weeks ahead, when families start planning. Our <a href="/website-marketing/">website marketing</a> services can help you plan and publish that content on a schedule so you are visible when the searches begin, not after they peak.</p>`,
      },
      {
        heading: 'Accessible Websites for Rock Island Nonprofits and Public-Facing Organizations',
        html: `<p>As the county seat of Rock Island County, Rock Island is home to many organizations that serve the public: nonprofits, churches, social service agencies, healthcare providers, schools, and businesses that work closely with local government. These organizations often serve people with a wide range of abilities, ages, and levels of comfort with technology. Their websites need to work for everyone.</p>
<p>Web accessibility means building your site so people who use screen readers, keyboard navigation, magnification, or captions can still find information and complete tasks. It also helps older visitors and anyone using a small screen in bright sunlight. For many organizations, accessibility is also a legal concern, and lawsuits over inaccessible websites have become common across the country.</p>
<p>Every website we build follows accessibility best practices, including:</p>
<ul>
<li>Proper heading structure and descriptive link text</li>
<li>Sufficient color contrast and readable font sizes</li>
<li>Alt text for meaningful images</li>
<li>Forms with clear labels and error messages</li>
<li>Navigation that works with a keyboard alone</li>
</ul>
<p>For nonprofits, we also focus on the features that support your mission: clear explanations of the services you provide, volunteer sign-ups, event calendars, and secure online donations. A well-built website can reduce phone calls to your staff by answering common questions online and make it easier for supporters to give.</p>
<p>If you already have a website and are unsure whether it meets accessibility guidelines, we can review it and recommend practical improvements. Our article on <a href="/legal-requirements-for-ada-accessible-websites-what-you-need-to-know/">legal requirements for ADA accessible websites</a> is a good place to start.</p>`,
      },
      {
        heading: 'Home Service Companies and Rock Island’s Older Homes',
        html: `<p>Rock Island has some of the most historic residential neighborhoods in the Quad Cities, including the Broadway and Highland Park areas, along with many other streets lined with homes built in the late 1800s and early 1900s. Those houses have character, but they also need specialized care: old wiring and plumbing, plaster walls, original woodwork, slate and tile roofs, aging foundations, and windows that homeowners want to restore rather than replace.</p>
<p>Homeowners with older houses are careful about who they hire. They search for contractors who understand historic homes, and they want proof before they let anyone start opening walls. For Rock Island electricians, plumbers, roofers, carpenters, painters, masons, and remodelers, that creates an opportunity to stand out with a website that speaks directly to these customers.</p>
<p>We help home service companies serving Rock Island build websites with:</p>
<ul>
<li><strong>Pages focused on older-home work,</strong> such as knob-and-tube wiring replacement, plaster repair, historic window restoration, or masonry tuckpointing</li>
<li><strong>Before-and-after galleries</strong> of real projects in older homes</li>
<li><strong>Clear explanations</strong> of how you protect original features, manage surprises, and keep homeowners informed during a project</li>
<li><strong>Reviews from homeowners</strong> who can speak to your care and craftsmanship</li>
<li><strong>A service area</strong> that covers Rock Island, Moline, Milan, and the rest of the Illinois Quad Cities</li>
</ul>
<p>Specialized content like this does more than impress visitors. It helps you rank for specific, high-value searches that general contractors often ignore, and it attracts customers who value quality over the lowest price. Combined with a strong Google Business Profile and steady reviews, it can keep your schedule full of the kind of work you most enjoy doing.</p>`,
      },
    ],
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
      { q: 'Can buyers upload drawings or files through my website?', a: 'Yes. We can build quote request forms that accept drawings, specifications, and other files, so buyers can send everything you need to prepare an accurate quote on the first contact.' },
      { q: 'Can my job openings appear in Google job search?', a: 'Yes. We can add job posting structured data to your careers pages, which allows your openings to appear in Google’s job search results when people look for work in the Quad Cities.' },
      { q: 'Do you build customer or dealer portals?', a: 'Yes. Through our application development services we build secure portals where customers, dealers, or partners can log in to view orders, documents, pricing, or other information connected to your business systems.' },
      { q: 'Should a Moline manufacturer list prices on its website?', a: 'It depends on what you sell. Custom fabrication and machining rarely have fixed prices, but explaining what drives cost, such as material, quantity, tolerances, and lead time, helps buyers send better RFQs. Standard products, parts, or services often benefit from published prices or ranges, which can shorten the sales cycle and filter out poor-fit inquiries.' },
      { q: 'Can you help my Moline hotel or restaurant attract airport travelers?', a: 'Yes. We make sure your Google Business Profile and website clearly show your distance from the Quad Cities International Airport, list shuttle, late-night, or early-breakfast options if you offer them, and make booking, ordering, and directions quick to use on a phone for travelers with tight schedules.' },
      { q: 'We have offices in Moline and Davenport. Do we need separate pages?', a: 'Usually, yes. Each office should have its own page with its address, hours, staff, parking, and directions, and its own Google Business Profile. That helps patients and clients choose the right location and helps each office rank in its own part of the Quad Cities.' },
    ],
    nearby: ['web-design-east-moline-il', 'web-design-rock-island-il', 'web-design-bettendorf-ia', 'web-design-davenport-ia'],
    sections: [
      {
        heading: 'How Industrial Buyers Research Moline Suppliers Online',
        html: `<p>Moline’s identity is tied to agriculture and heavy equipment. With John Deere’s world headquarters in town and a long history of manufacturing along the river, the area supports a deep network of machine shops, fabricators, engineering firms, component suppliers, packaging and pallet companies, logistics providers, and industrial service businesses. Many of them sell almost entirely to other businesses.</p>
<p>B2B buyers rarely make a decision from a single website visit. An engineer or purchasing manager might find you through a search like “CNC machining Quad Cities” or “custom metal fabrication Illinois,” look through your capabilities, leave, compare two or three other suppliers, share your site with a colleague, and come back weeks later to request a quote. Your website needs to support every step of that process.</p>
<p>The industrial websites we build typically include:</p>
<ul>
<li><strong>Detailed capability pages</strong> covering processes, materials, tolerances, equipment, and capacity, written so a technical buyer can quickly tell whether you are a fit</li>
<li><strong>Industries served</strong> pages that show you understand the requirements of agriculture, construction, defense, food processing, or whatever markets you support</li>
<li><strong>Quality and certifications</strong>, such as ISO registrations, inspection capabilities, and safety programs</li>
<li><strong>Project examples</strong> and photos of real parts, equipment, and facilities</li>
<li><strong>RFQ forms</strong> that accept drawings and file uploads, so buyers can send everything you need on the first contact</li>
</ul>
<p>We have built websites for manufacturers and industrial companies in the Quad Cities, and we know how to present technical information in a way that is both search-friendly and genuinely useful to the people who make purchasing decisions. A strong industrial website also helps with recruiting, which has become just as important as sales for many Moline companies.</p>`,
      },
      {
        heading: 'Recruiting Skilled Workers Through Your Website',
        html: `<p>Ask almost any Moline manufacturer or contractor what limits their growth, and the answer is often the same: finding enough skilled people. Welders, machinists, maintenance technicians, CDL drivers, engineers, and electricians are in high demand throughout the Quad Cities, and job seekers have options. Before they apply, most of them look up your company online.</p>
<p>A careers section is one of the most overlooked parts of a business website. Done well, it can make the difference between a candidate applying to you or to the company down the road. We help Moline employers build careers pages that:</p>
<ul>
<li>List current openings with clear job titles, shifts, pay ranges where possible, and requirements</li>
<li>Show what it is actually like to work for you, with photos of your team, your shop floor, and your equipment</li>
<li>Explain benefits, training, apprenticeships, and opportunities to advance</li>
<li>Make applying simple on a phone, with short forms and resume uploads</li>
<li>Use job posting structured data, so your openings can appear in Google’s job search results</li>
</ul>
<p>Search engines and AI tools also use your website to describe your company to job seekers. Clear, honest information about your work, culture, and location helps you show up for local job searches and gives candidates a reason to choose you.</p>
<p>For larger employers, we can integrate your careers page with an applicant tracking system. For smaller shops, a simple, well-designed page with an application form that sends straight to your inbox is often all you need to start seeing better applicants.</p>`,
      },
      {
        heading: 'Hospitality and Retail Near Downtown Moline and the Airport',
        html: `<p>Moline is also a destination. The Quad Cities International Airport brings business travelers and visitors through Moline every day. Downtown Moline, along the river, has seen years of reinvestment, with restaurants, apartments, hotels, the John Deere Pavilion, and a major arena that hosts concerts, sports, and family shows. Along John Deere Road, the Avenue of the Cities, and the area around SouthPark Mall, retail and service businesses serve both residents and travelers.</p>
<p>Visitors to Moline usually find businesses the same way: they search on a phone, often from a hotel room, a rental car, or an arena parking lot. For hospitality and retail businesses, that means:</p>
<ul>
<li><strong>Location context matters.</strong> Mentioning that you are near the airport, downtown, or the arena helps both search engines and visitors understand why you are convenient.</li>
<li><strong>Event timing matters.</strong> Restaurants and bars near downtown can attract pre-show and post-game crowds by promoting specials around big events.</li>
<li><strong>Business travelers want speed.</strong> Clear hours, online ordering, easy reservations, and accurate directions win over people with limited time between meetings.</li>
<li><strong>Reviews matter even more.</strong> Out-of-town visitors rely heavily on reviews because they have no personal recommendations to go on.</li>
</ul>
<p>Hotels and venues can benefit from content like local guides, meeting and event information, and group booking pages. Restaurants and retailers can publish seasonal menus, gift guides, and event specials. Each of these helps your business show up for the searches visitors make and gives them a reason to choose you over a national chain.</p>`,
      },
      {
        heading: 'Connecting Your Moline Website to the Systems You Already Use',
        html: `<p>For many growing Moline companies, the website is only one part of a larger set of tools: a CRM, an ERP or accounting system, an inventory database, a quoting spreadsheet, a scheduling app, or an email marketing platform. When those systems do not talk to each other, staff end up copying information by hand, leads slip through the cracks, and customers wait longer for answers.</p>
<p>Through our <a href="/application-development/">application development</a> services, we connect your website to the software that runs your business. Common projects include:</p>
<ul>
<li>Sending website leads and quote requests directly into your CRM</li>
<li>Building customer or dealer portals where clients can log in to see orders, documents, or pricing</li>
<li>Creating online quote calculators and product configurators</li>
<li>Syncing product catalogs and specifications from an internal database to your website</li>
<li>Automating follow-up emails and notifications when a form is submitted</li>
</ul>
<p>We approach these projects practically. We start by understanding how your team works today and where the friction is, then recommend the simplest solution that solves the problem. Sometimes that is a full custom application; often it is a well-designed form and an integration that saves your staff hours every week.</p>
<p>Because we also build and host websites, you get one partner who understands the whole picture, from the public website your customers see to the systems your team uses behind the scenes.</p>`,
      },
      {
        heading: 'Websites for Moline Medical, Dental, and Professional Offices',
        html: `<p>Moline is home to a large share of the Illinois Quad Cities’ healthcare and professional services, including a major hospital campus, dental and specialty clinics, physical therapy and wellness practices, law firms, accountants, insurance agencies, and financial advisors. Patients and clients come not only from Moline but from across Rock Island County, Henry County, and the Iowa side of the river.</p>
<p>People choosing a doctor, dentist, attorney, or advisor are making a decision based on trust. Before they call, they want to know who they will be working with, whether that person has the right experience, what the process will be like, and whether other people have had a good experience. A professional website is where those questions get answered.</p>
<p>For Moline practices and firms, we build websites that include:</p>
<ul>
<li><strong>Individual pages for each service or practice area,</strong> so you can be found for specific needs like dental implants, sports injury rehab, estate planning, or small business tax preparation</li>
<li><strong>Provider and professional bios</strong> with photos, education, credentials, and a personal touch</li>
<li><strong>Insurance, payment, and new-patient information</strong> that answers common questions before the first call</li>
<li><strong>Appointment requests and scheduling links</strong> that are easy to use on a phone</li>
<li><strong>Reviews and testimonials</strong> presented in a way that respects patient and client privacy</li>
<li><strong>Accessibility and security best practices,</strong> including SSL, secure form handling, and clear, readable design</li>
</ul>
<p>Search engines evaluate health, legal, and financial websites with extra care, looking for signs of real expertise and trustworthiness. We help you demonstrate those qualities with clear authorship, accurate and helpful content, and structured data that connects your practice to your providers and your Moline location.</p>
<p>If you operate multiple offices across the Quad Cities, we can also build location pages with the details patients need for each one, including hours, providers, parking, and directions, while keeping your brand consistent across every location.</p>`,
      },
    ],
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
      { q: 'How many pages does a small business website need?', a: 'Many small businesses can start with five to eight pages: a home page, a page for each main service, an about page, and a contact page. We can add more pages, such as a project gallery or helpful articles, as your business and budget grow.' },
      { q: 'Can you help my business get wedding and event inquiries from The Bend?', a: 'Yes. We build websites for event vendors and hospitality businesses with strong photo galleries, clear packages, inquiry forms that ask the right questions, and content that helps you get found by couples and planners searching for vendors in the Quad Cities.' },
      { q: 'Why does my business only show up in Google Maps near my office?', a: 'Google’s map results rely heavily on how close a business is to the person searching. You can still reach nearby towns by setting accurate service areas on your Google Business Profile, building service-area content on your website, and earning reviews and mentions from customers in those communities.' },
      { q: 'Should I put prices on my contractor website?', a: 'Many contractors do well by explaining what affects the price of common jobs and sharing typical ranges where possible. It builds trust, answers a top customer question, and helps filter out inquiries that are not a good fit, even if every final quote is different.' },
    ],
    nearby: ['web-design-moline-il', 'web-design-le-claire-ia', 'web-design-rock-island-il', 'web-design-bettendorf-ia'],
    sections: [
      {
        heading: 'Turning East Moline Searches Into Jobs for Contractors',
        html: `<p>East Moline has a strong base of trades and home service companies, many of them family-owned and built on years of referrals. Referrals are still valuable, but the way people act on them has changed. When a neighbor recommends a plumber, the homeowner usually looks the company up before calling. If the website is outdated, slow, or hard to use on a phone, many of them will call someone else.</p>
<p>A contractor website has one main job: to turn a person with a problem into a phone call or a quote request. For East Moline electricians, plumbers, HVAC companies, roofers, concrete contractors, and general contractors, we build sites that do that by focusing on the basics that matter most:</p>
<ul>
<li><strong>Your phone number everywhere.</strong> A tap-to-call button at the top of every page, visible without scrolling on a phone</li>
<li><strong>A clear list of services.</strong> Separate pages for the work you want more of, such as panel upgrades, water heater replacement, furnace repair, or roof replacement</li>
<li><strong>Proof you do good work.</strong> Real project photos, reviews, years in business, and your license and insurance information</li>
<li><strong>Your service area.</strong> East Moline, Moline, Silvis, Hampton, Carbon Cliff, Rock Island, and any other communities you cover</li>
<li><strong>Emergency information.</strong> If you offer after-hours or emergency service, make it obvious</li>
</ul>
<p>Behind the scenes, every form submission is emailed to you and saved securely, so you never lose a lead because a message got buried. Combined with a fully optimized Google Business Profile and a simple process for asking customers for reviews, this kind of site helps East Moline contractors compete with much larger companies that spend heavily on advertising.</p>`,
      },
      {
        heading: 'Hospitality and Events Along The Bend Riverfront',
        html: `<p>The riverfront area in East Moline known as The Bend has become one of the most talked-about developments in the Quad Cities, with event space, lodging, dining, and new public space along the Mississippi. It has brought weddings, conferences, concerts, and visitors to a part of the region that many people used to simply drive past.</p>
<p>That growth creates opportunities for East Moline restaurants, bars, caterers, photographers, florists, rental companies, salons, and other businesses that serve events and visitors. People planning a wedding or a corporate event research vendors carefully, often months in advance. Guests visiting for the weekend search for places to eat, drink, and relax nearby.</p>
<p>We help East Moline hospitality and event businesses make the most of that traffic with websites that:</p>
<ul>
<li>Show off your work with high-quality galleries of events, menus, venues, and spaces</li>
<li>Present packages, capacity, and pricing ranges clearly so planners can tell quickly whether you are a fit</li>
<li>Include inquiry forms that ask the right questions, such as date, guest count, and budget</li>
<li>Highlight your proximity to riverfront venues and the rest of the Quad Cities</li>
<li>Collect and display reviews from couples, planners, and guests</li>
</ul>
<p>Wedding and event searches are highly competitive across the region. Detailed, helpful content, such as a guide to planning an event on the East Moline riverfront or a page about your experience with specific venues, can set your business apart and earn trust long before the first phone call.</p>`,
      },
      {
        heading: 'A Smart Website Plan for a Small Budget',
        html: `<p>Many East Moline businesses are small operations where every dollar matters. We understand that, and we do not believe a small business needs a large, expensive website to get results. What it needs is the right website, built well, with room to grow.</p>
<p>For businesses watching their budget, we often recommend starting with a focused core site and adding to it over time:</p>
<ol>
<li><strong>Start with the essentials.</strong> A fast, professional home page, a page for each of your main services, an about page that tells your story, and a contact page with an easy form and click-to-call. For many small businesses, five to eight well-written pages is enough to start winning customers.</li>
<li><strong>Set up your Google Business Profile properly.</strong> This free listing is often the single biggest source of calls for a local business, and it costs nothing but time to optimize.</li>
<li><strong>Build reviews steadily.</strong> A simple habit of asking every happy customer for a review can do more for local rankings than almost anything else.</li>
<li><strong>Add content as you grow.</strong> As budget allows, add pages for additional services, a project gallery, or helpful articles that answer customer questions.</li>
</ol>
<p>This approach gets you online quickly with a site that looks professional and works well, without paying for features you do not need yet. Because we build on a solid foundation, nothing has to be thrown away later; your site simply grows with your business.</p>
<p>Our hosting and maintenance plan is available for $450 per year, and every website we develop includes management free for the first year, which keeps your ongoing costs predictable.</p>`,
      },
      {
        heading: 'Reaching Customers in Silvis, Hampton, Carbon Cliff, and Beyond',
        html: `<p>East Moline sits at the eastern edge of the Illinois Quad Cities, surrounded by smaller communities like Silvis, Hampton, Carbon Cliff, Barstow, and Coal Valley, with Port Byron and Cordova a short drive up the river. For many East Moline businesses, especially contractors and service providers, those towns are an important part of the customer base. Yet many local businesses only ever show up in search results for their own city.</p>
<p>Google’s local results are heavily influenced by distance. A business located in East Moline will naturally rank best for searches made nearby, and less well for searches made across town or in neighboring communities. You cannot change where your office is, but you can make sure Google and potential customers understand the full area you serve. We do that in a few ways:</p>
<ul>
<li><strong>Service areas on your Google Business Profile.</strong> If you travel to customers, we list the cities and towns you actually cover.</li>
<li><strong>A clear service-area section on your website.</strong> Customers in Silvis or Hampton should immediately see that you work in their town.</li>
<li><strong>Real local proof.</strong> Project photos, reviews, and short case studies from jobs in specific communities show that you genuinely work there, which is far more convincing than a page that just repeats town names.</li>
<li><strong>Consistent listings.</strong> Your name, address, and phone number should match exactly across directories, social profiles, and industry sites.</li>
<li><strong>Local connections.</strong> Sponsorships, community events, and partnerships with other local businesses often lead to mentions and links that strengthen your local visibility.</li>
</ul>
<p>Over time, these signals help your business show up for more searches across Rock Island County and the wider Quad Cities. Many of our clients also reach customers on the Iowa side, in <a href="/web-design-bettendorf-ia/">Bettendorf</a> and <a href="/web-design-le-claire-ia/">LeClaire</a>, which are just across the I-80 and I-74 bridges.</p>`,
      },
      {
        heading: 'Answering Customer Questions Before the Phone Rings',
        html: `<p>Every East Moline business gets the same handful of questions over and over. How much does it cost? Do you come out to my town? How soon can you get here? Do you offer financing? What brands do you work on? Each of those questions is a chance to earn trust, and each one is also a search that someone is typing into Google right now.</p>
<p>One of the most effective and affordable ways to improve a small business website is to answer those questions directly on it. We help East Moline businesses turn everyday conversations into helpful content, such as:</p>
<ul>
<li><strong>Pricing guidance.</strong> Even if every job is different, explaining what affects the price, and giving typical ranges where you can, helps customers feel comfortable calling.</li>
<li><strong>“What to expect” pages.</strong> Walking customers through your process, from the first call to the finished job, reduces anxiety and sets clear expectations.</li>
<li><strong>Frequently asked questions.</strong> A well-organized FAQ section answers common concerns and can appear in search results and AI-generated answers.</li>
<li><strong>Short how-to and maintenance tips.</strong> Simple advice, like how to tell when a water heater needs replacing or how to prepare a furnace for winter, shows your expertise and attracts people early in their search.</li>
<li><strong>Seasonal reminders.</strong> Content timed to the seasons, such as storm damage, frozen pipes, or spring tune-ups, can bring in steady traffic year after year.</li>
</ul>
<p>Customers who read these pages tend to arrive better informed and more ready to hire, which saves you time on the phone. They also give Google more reasons to show your business for a wider range of searches across East Moline and the Quad Cities.</p>
<p>You know your customers’ questions better than anyone. We can turn a short conversation with you into clear, well-written pages, or help you get started with a simple plan you can continue on your own.</p>`,
      },
    ],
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
      { q: 'My business is run from my home. Can I keep my address private?', a: 'Yes. Google allows service-area businesses to hide their street address and show the towns they serve instead. We set up your Google Business Profile and website this way so you can reach customers without publishing your home address.' },
      { q: 'Why does my business show up in the wrong place on Google Maps?', a: 'Rural addresses sometimes map incorrectly. We can correct your map pin, make sure your address is formatted the same everywhere online, and verify that your Google Business Profile shows customers the right location.' },
      { q: 'Is it worth having a website for a seasonal business?', a: 'Yes. Seasonal businesses depend on being found at the right moment. A website with accurate seasonal hours, photos, and directions, kept in sync with Google, helps travelers and locals choose you when they are ready to visit.' },
      { q: 'Do I need social media if I have a website?', a: 'Social media is useful for sharing news and photos with people who already follow you, but you do not control it, and posts are hard to find later. A website is the home base you own, where hours, services, and contact details always live. Many Princeton businesses do well with a simple website plus one social account they actually keep up with.' },
      { q: 'Can a church or civic club in Princeton get an affordable website?', a: 'Yes. Community organizations usually need only a few pages: who you are, when you meet, upcoming events, and how to get involved or give. We keep these sites simple, affordable, and easy for volunteers to update.' },
      { q: 'How do people find a business in a small town like Princeton online?', a: 'Mostly through Google Maps and simple phone searches like “near me.” A complete Google Business Profile with accurate hours, photos, and reviews, linked to a fast website, is the most effective way for a small-town business to show up when locals and travelers search.' },
    ],
    nearby: ['web-design-le-claire-ia', 'web-design-clinton-ia', 'web-design-bettendorf-ia', 'web-design-davenport-ia'],
    sections: [
      {
        heading: 'From Word of Mouth to Found Online',
        html: `<p>In a town the size of Princeton, reputation travels fast. Most local businesses were built on handshakes, referrals, and years of showing up for their neighbors. That will always matter. But the way people act on a referral has changed. When someone hears “you should call so-and-so,” the very next thing they usually do is search for the business on their phone.</p>
<p>What they find in that moment shapes their decision. If they see a clear, professional website with your services, photos, reviews, and an easy way to reach you, the referral turns into a customer. If they find nothing, an outdated page, or a Facebook profile that has not been updated in a year, they may hesitate or call someone else who looks more established online.</p>
<p>For a Princeton business, a website does not need to be complicated to do its job. It needs to:</p>
<ul>
<li>Confirm that you are a real, active, trustworthy business</li>
<li>Explain what you do and who you serve in plain language</li>
<li>Show your work, your team, or your place with real photos</li>
<li>Make it effortless to call, email, request a quote, or get directions</li>
<li>Load quickly on a phone, including on rural cellular connections</li>
</ul>
<p>A website also works for you when you are busy. It answers the same questions you hear every week, such as your hours, the areas you serve, and what you charge for common jobs, so customers arrive better informed and ready to do business.</p>
<p>The best part is that a good website amplifies your word of mouth rather than replacing it. Every happy customer who leaves a review and every referral who looks you up becomes part of a cycle that brings in more of the same kind of customer.</p>`,
      },
      {
        heading: 'Getting a Rural Business on the Map',
        html: `<p>Small-town and rural businesses face some unique challenges with Google. Addresses along rural routes may not map correctly. Businesses run from a home or a farm may not want their address shown publicly. And because Google’s local results depend heavily on how close a business is to the searcher, a company in Princeton can be overlooked by customers in LeClaire, Bettendorf, or Davenport unless it takes a few extra steps.</p>
<p>We help Princeton businesses solve these problems:</p>
<ul>
<li><strong>Correcting your map location.</strong> We make sure your Google Business Profile pin is in the right place, and that your address is formatted consistently everywhere it appears online.</li>
<li><strong>Service-area businesses.</strong> If you travel to customers, Google allows you to hide your address and list the towns you serve instead. That protects your privacy and helps you appear in the communities where you actually work.</li>
<li><strong>Complete, active profiles.</strong> Accurate categories, services, hours, photos, and regular updates tell Google your business is active and relevant.</li>
<li><strong>Consistent listings.</strong> Your name, address, and phone number should match across Google, Apple Maps, Bing, Facebook, and local directories.</li>
<li><strong>Reviews.</strong> In small markets, even a modest number of recent, detailed reviews can make a big difference in where you appear.</li>
</ul>
<p>We pair this with a website that clearly lists the area you serve. A Princeton contractor who works throughout northern Scott County and into Clinton County, for example, should say so on the site, supported by real project photos and reviews from customers in those towns. That combination helps you reach customers well beyond Princeton’s city limits.</p>`,
      },
      {
        heading: 'Reaching Travelers on the Great River Road',
        html: `<p>Princeton sits along US-67, part of the Great River Road that follows the Mississippi through Iowa. On pleasant weekends, the drive between LeClaire and Clinton brings a steady stream of sightseers, motorcyclists, boaters, anglers, birdwatchers, and families heading out for a day on the water. Many of them are looking for a place to stop.</p>
<p>Those travelers almost always search on their phones, often with simple searches like “restaurant near me,” “bait shop,” “ice cream,” “gas station,” or “boat launch near Princeton Iowa.” Businesses that show up in those results with accurate hours, good photos, and solid reviews get the stop. Businesses that are missing or out of date get passed by.</p>
<p>For Princeton businesses that serve visitors, we focus on a few things:</p>
<ul>
<li><strong>Accurate, current hours,</strong> including seasonal changes, holiday hours, and special events, kept in sync between your website and Google</li>
<li><strong>Clear descriptions</strong> of what you offer, so you appear for the right searches</li>
<li><strong>Photos</strong> of your food, your shop, your view of the river, or your rentals, because visitors choose with their eyes</li>
<li><strong>Easy directions and parking information,</strong> especially for visitors arriving by car, motorcycle, or boat</li>
<li><strong>Connections to nearby attractions,</strong> such as river access and wildlife areas, which give visitors more reasons to stop</li>
</ul>
<p>Seasonal businesses benefit from planning ahead. We can help you publish spring updates before the first warm weekend and keep your information current through the fall, so you are ready when the traffic returns.</p>`,
      },
      {
        heading: 'Keeping Your Website Simple to Run',
        html: `<p>Most small business owners in Princeton wear every hat: owner, salesperson, bookkeeper, and often the person doing the actual work. The last thing you need is a website that requires constant attention or technical skills you do not have time to learn. We design our small-business websites to be low-maintenance from day one.</p>
<p>Here is how we keep things simple:</p>
<ul>
<li><strong>Easy updates.</strong> Your site is set up so common changes, such as hours, prices, photos, or a short announcement, are straightforward if you want to make them yourself.</li>
<li><strong>Or we handle it.</strong> Our <a href="/managed-services/">managed website services</a> include two hours of edits every month. Just send us an email or give us a call with what you need changed.</li>
<li><strong>Security and backups.</strong> We keep software up to date, monitor for problems, and back up your site daily, so you never have to worry about a hacked or broken website.</li>
<li><strong>Reliable hosting.</strong> Your site runs on <a href="/fast-cloud-hosting/">fast cloud hosting</a> with SSL included, so it loads quickly and securely for every visitor.</li>
<li><strong>Predictable costs.</strong> Hosting and maintenance are available for $450 per year, and every website we develop includes management free for the first year.</li>
</ul>
<p>And because we are only about ten minutes away in LeClaire, you are never dealing with a faceless support ticket system. If something needs attention, you can call us directly, and if it would help to sit down together, we can come to you.</p>
<p>A good website should give you more time to run your business, not take time away from it. That is the standard we hold ourselves to for every Princeton client.</p>`,
      },
      {
        heading: 'Websites for Princeton Churches, Clubs, and Community Groups',
        html: `<p>In a small community like Princeton, churches, civic clubs, volunteer organizations, and community groups are at the heart of town life. They organize events, support neighbors in need, welcome newcomers, and keep traditions going. Increasingly, they also need a simple way to share information online.</p>
<p>When a new family moves to the area, one of the first things they do is search for local churches, youth activities, and community events. When someone wants to volunteer, donate, or rent a hall, they look online for details. An organization without a website, or with one that has not been updated in years, can easily be overlooked.</p>
<p>We build simple, affordable websites for community organizations that include:</p>
<ul>
<li><strong>Service times, meeting schedules, and event calendars</strong> that are easy to keep current</li>
<li><strong>Information for newcomers,</strong> such as what to expect on a first visit, where to park, and who to contact</li>
<li><strong>Online giving and donations</strong> through secure, trusted payment providers</li>
<li><strong>Volunteer sign-up and contact forms</strong> that go straight to the right person</li>
<li><strong>Photo galleries</strong> that show the life of your community and the impact of your work</li>
<li><strong>Accessibility best practices,</strong> so older members and people using assistive technology can use the site comfortably</li>
</ul>
<p>Many community organizations are run by volunteers who change from year to year, so we design these sites to be simple to hand off. Updates are straightforward, and if no one has time, our maintenance plan includes monthly edits so the site never goes stale.</p>
<p>A clear, welcoming website helps your organization reach more people in Princeton and the surrounding area, and it gives members an easy way to stay connected between gatherings.</p>`,
      },
    ],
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
      { q: 'How can my Clinton business compete with larger Quad Cities companies?', a: 'Lean into what makes you local: convenience, relationships, and knowledge of the area. A complete Google Business Profile, a fast website with detailed service pages, and steady reviews often give Clinton businesses an edge for searches made in and around Clinton.' },
      { q: 'Can you build a careers page to help us hire in Clinton County?', a: 'Yes. We build careers pages with clear job listings, information about your workplace and benefits, team photos, and mobile-friendly applications, and we can add job posting structured data so openings can appear in Google’s job search results.' },
      { q: 'Can a website help my business get customers from Fulton and DeWitt?', a: 'Yes. We set up your Google Business Profile service areas and create content that speaks to customers in the surrounding Iowa and Illinois communities you serve, so you can be found by more of the region.' },
      { q: 'Can my farm market or orchard take orders or reservations online?', a: 'Yes. We can add online ordering, pre-orders, timed-entry tickets, or reservations for farm markets, orchards, pumpkin patches, and seasonal events, along with clear information about hours, prices, and what is in season.' },
      { q: 'Is it worth investing in SEO in a smaller market like Clinton?', a: 'Often more so than in a big city. Competition for many Clinton searches is light, so a well-built website and a complete Google Business Profile can earn top positions quickly, and those rankings tend to hold for a long time with modest ongoing effort.' },
    ],
    nearby: ['web-design-princeton-ia', 'web-design-le-claire-ia', 'web-design-bettendorf-ia', 'web-design-east-moline-il'],
    sections: [
      {
        heading: 'A Regional Hub That Serves Two States',
        html: `<p>Clinton sits on Iowa’s far eastern edge, on a wide bend of the Mississippi, with the Gateway Bridge and the US-30 corridor connecting it to Fulton and northwestern Illinois. That location has made Clinton a regional center for shopping, healthcare, education, and work for decades. Customers come from Camanche, Low Moor, DeWitt, Goose Lake, Charlotte, and the farms of Clinton County, as well as from Fulton, Morrison, Albany, and other Illinois communities across the river.</p>
<p>For Clinton businesses, that regional reach is a big opportunity, but it also creates a challenge online. Search results are shaped by where the searcher is. A customer in Fulton or DeWitt may see different businesses than a customer in downtown Clinton, even when they search for the same thing. Your website and local listings need to make it clear that you serve the whole region.</p>
<p>We help Clinton businesses do that by:</p>
<ul>
<li>Setting up Google Business Profile service areas that include the Iowa and Illinois communities you actually serve</li>
<li>Writing content that speaks to customers across the region, such as delivery areas, travel fees, or directions from nearby towns</li>
<li>Showcasing projects, reviews, and customer stories from different communities</li>
<li>Keeping your business information consistent on Iowa and Illinois directories, chambers of commerce, and industry sites</li>
<li>Making sure customers on both sides of the river can find you whether they search for “Clinton,” “Fulton,” or the services you provide</li>
</ul>
<p>When a website reflects the full area a business serves, it can bring in customers who might otherwise default to a larger company in the Quad Cities.</p>`,
      },
      {
        heading: 'Competing With Quad Cities Businesses for Local Customers',
        html: `<p>Clinton customers have choices. The Quad Cities are less than an hour’s drive away, and many residents commute, shop, and receive services there. When someone in Clinton searches for a dentist, an accountant, a contractor, or a place to eat, Quad Cities businesses with large marketing budgets may appear alongside local ones. Clinton businesses need to make the case for choosing local, and the website is where that case is made.</p>
<p>Fortunately, Clinton businesses have advantages that bigger competitors cannot easily match:</p>
<ul>
<li><strong>Convenience.</strong> No drive down US-67 or across the river. We help you emphasize location, hours, parking, and how quickly you can respond.</li>
<li><strong>Relationships.</strong> Long-time customers, community involvement, and personal service. A strong about page, team photos, and real reviews tell that story.</li>
<li><strong>Local knowledge.</strong> Familiarity with local homes, businesses, regulations, and conditions. Helpful content that reflects this builds trust.</li>
<li><strong>Proximity in search.</strong> Google strongly favors nearby businesses in map results, so a well-optimized Clinton business often has a natural edge over Quad Cities competitors for searches made in Clinton.</li>
</ul>
<p>The key is to give Google and potential customers everything they need. A complete Google Business Profile, a fast website with detailed service pages, and a steady flow of reviews can help a Clinton business own its hometown search results. From there, if you want to grow, the same tools can help you reach customers in Camanche, DeWitt, Fulton, and even the Quad Cities themselves.</p>
<p>Many Clinton businesses are surprised by how little competition there is for specific local searches. With focused content and a solid technical foundation, it is often possible to rank well in a matter of weeks, not years.</p>`,
      },
      {
        heading: 'Websites for Clinton’s Industrial and Healthcare Employers',
        html: `<p>Clinton’s history is rooted in industry. In the late 1800s it was famous for its lumber mills, and the city remains a manufacturing and processing center today, with major agricultural processing, chemical, and industrial employers alongside smaller manufacturers, fabricators, trucking companies, and suppliers. Healthcare is another pillar of the local economy, with a regional medical center, clinics, senior-care facilities, and specialty practices serving the whole county.</p>
<p>Industrial and healthcare organizations face similar challenges online. They need to communicate credibility to customers, patients, and partners, and they need to recruit skilled people in a competitive labor market. Many talented workers in the Clinton area also consider jobs in the Quad Cities, so a strong online presence can help an employer stand out.</p>
<p>For these organizations, we build websites that include:</p>
<ul>
<li>Clear, organized information about services, capabilities, or specialties</li>
<li>Professional bios and credentials for providers and key staff</li>
<li>Careers pages that show the work environment, benefits, and opportunities, with mobile-friendly applications</li>
<li>Patient or customer resources, such as forms, FAQs, and contact information for specific departments</li>
<li>Accessibility best practices so every visitor can use the site, including older patients and people using assistive technology</li>
<li>Secure hosting, SSL, and careful handling of form submissions</li>
</ul>
<p>We also help these organizations measure what their website is doing, from how many people view job openings to how many patients request appointments online, so improvements are based on real data rather than guesswork.</p>`,
      },
      {
        heading: 'Helping Downtown Clinton and Riverfront Businesses Draw Visitors',
        html: `<p>Clinton’s riverfront and downtown give the city a lot to offer visitors. Riverview Park stretches along the Mississippi, the Clinton Area Showboat Theatre stages summer productions aboard a historic riverboat, and minor league and summer collegiate baseball has a long tradition in town. The Sawmill Museum tells the story of the city’s lumber era, and events along the river draw people from across eastern Iowa and northwestern Illinois.</p>
<p>Downtown restaurants, shops, coffee houses, and service businesses benefit when those visitors can find them. Most visitors decide where to go by searching on their phones, often just before or after an event. That means local businesses need:</p>
<ul>
<li>A Google Business Profile with accurate hours, photos, and attributes, especially on event days</li>
<li>A mobile-friendly website with a menu, product highlights, or service list that is easy to scan</li>
<li>Content that connects your business to nearby attractions, like “dinner before the show” or “where to eat after the game”</li>
<li>Online ordering, reservations, or gift cards where they make sense</li>
<li>A steady stream of reviews, which matter even more to visitors who do not know the area</li>
</ul>
<p>Local businesses can also support each other online. Event partnerships, community guides, and links between local business websites help visitors discover more of Clinton and strengthen each business’s presence in search results.</p>
<p>Whether you run a shop downtown, a restaurant near the river, or a service business that benefits from visitors, we can help you turn Clinton’s attractions into steady customers for your business. Call us at <strong>(563) 279-4361</strong> to talk about your goals.</p>`,
      },
      {
        heading: 'Websites for Agricultural Businesses Across Clinton County',
        html: `<p>Agriculture is woven into the economy of Clinton County. Beyond the city limits, the county is farm country, and a wide range of businesses serve the people who work the land: seed and chemical dealers, equipment sales and repair shops, grain and livestock services, custom harvesting and application operators, veterinarians, agricultural lenders, crop insurance agents, and farm markets selling directly to consumers.</p>
<p>Agricultural customers are practical. They want to know what you offer, whether you have it in stock or can get it, what it costs, and how quickly you can help, especially during planting and harvest when every hour counts. Many of them now look up businesses on a phone from a tractor cab or a pickup truck. A website that answers their questions quickly earns their trust and their business.</p>
<p>For agricultural businesses in and around Clinton, we often build websites with:</p>
<ul>
<li><strong>Clear product and service listings,</strong> including the brands you carry and the services you provide in the field or in your shop</li>
<li><strong>Seasonal hours and contact information,</strong> such as extended hours during planting and harvest or after-hours service numbers</li>
<li><strong>Service areas</strong> that cover the towns and townships you reach, on both sides of the river if you serve Illinois customers</li>
<li><strong>Inventory or equipment listings</strong> for used equipment, parts, or products, which can be kept current with simple updates</li>
<li><strong>Online ordering or reservations</strong> for farm markets, pumpkin patches, CSA shares, and seasonal products</li>
</ul>
<p>Direct-to-consumer farms in particular can benefit from a good website. Families from Clinton and the Quad Cities actively search for orchards, berry farms, Christmas tree farms, and farm stands, and they want to know hours, prices, and what is in season before they make the drive.</p>
<p>Whatever part of the ag economy you serve, we can build a site that respects your customers’ time and keeps working for you through every season.</p>`,
      },
    ],
  },
];
