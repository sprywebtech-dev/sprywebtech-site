// FAQ content for each service page. Rendered by <Faq /> and emitted as FAQPage JSON-LD,
// so the visible text and the schema can never drift apart. Answers may contain simple HTML links.
import type { Faq } from '../lib/schema';

const areaLinks =
  '<a href="/web-design-davenport-ia/">Davenport</a>, <a href="/web-design-bettendorf-ia/">Bettendorf</a>, <a href="/web-design-rock-island-il/">Rock Island</a>, <a href="/web-design-moline-il/">Moline</a>, <a href="/web-design-east-moline-il/">East Moline</a>, <a href="/web-design-princeton-ia/">Princeton</a>, <a href="/web-design-clinton-ia/">Clinton</a>, and our home base of <a href="/web-design-le-claire-ia/">Le Claire</a>';

export const faqs: Record<string, Faq[]> = {
  // Website Development (/quad-cities-web-design/): the FAQ that was already on the WordPress page.
  webDesign: [
    { q: 'Do you work with businesses across the entire Quad Cities?', a: `Yes. Spry Web Tech serves businesses throughout the Quad Cities region, including ${areaLinks}. We work with clients across Iowa and Illinois and can handle projects remotely or with scheduled meetings as needed.` },
    { q: 'Do I need to be located in the Quad Cities to work with you?', a: 'No. Many clients work with us remotely. As long as your business serves customers in the Quad Cities region (or beyond), we can design and build a website that fits your goals and market.' },
    { q: 'What types of websites do you build?', a: 'We build custom WordPress websites, including business websites, service-based sites, portfolios, lead-generation sites, and eCommerce websites. We also redesign outdated websites and improve speed, SEO structure, and usability.' },
    { q: 'Can you redesign my existing website without changing everything?', a: 'Yes. If your site has a solid foundation, we can refresh the design, reorganize content for better conversion, improve performance, and modernize the user experience without starting from scratch.' },
    { q: 'Will my new website be mobile-friendly and fast?', a: 'Yes. Every website we build is responsive (mobile-first) and optimized for speed. Fast load times and strong mobile usability are key for both SEO and lead generation.' },
    { q: 'Can you help my site show up on Google for Quad Cities searches?', a: 'Yes. We build pages with SEO best practices (site structure, headings, internal links, and schema when appropriate). For stronger rankings, we can also provide ongoing <a href="/search-engine-optimization/">SEO services</a> including content strategy and optimization.' },
    { q: 'Do you provide hosting and ongoing maintenance?', a: 'Yes. We offer secure <a href="/fast-cloud-hosting/">hosting</a>, SSL, updates, backups, and monitoring. <a href="/managed-services/">Maintenance</a> helps keep your website fast, secure, and performing well over time.' },
    { q: 'How long does a typical website project take?', a: 'Most projects take a few weeks depending on complexity, the number of pages, and how quickly content is finalized. We’ll give you a clear timeline after reviewing your goals and scope.' },
    { q: 'Can you help my website generate more leads?', a: 'Yes. We can help improve page layout, calls-to-action, and messaging so your site is built to convert visitors into leads—especially for service businesses in the Quad Cities.' },
    { q: 'What do you need from me to get started?', a: 'Usually: your goals, examples of websites you like, your services, your logo/branding (if available), and any existing website content. If you don’t have content, we can help write or refine it.' },
  ],

  seo: [
    { q: 'What does local SEO in the Quad Cities involve?', a: 'Local SEO helps your business show up when people nearby search for what you offer, such as “plumber near me” or “Davenport accountant.” It combines an optimized Google Business Profile, accurate business listings, location-focused website content, technical SEO, schema markup, and a steady flow of genuine customer reviews.' },
    { q: 'Can my business rank in cities where I don’t have an office?', a: `Yes, if you genuinely serve customers there. Service-area businesses can rank across the region by setting service areas in their Google Business Profile and publishing helpful, city-specific pages. We use this approach for ${areaLinks}, without creating thin “doorway” pages that Google penalizes.` },
    { q: 'How long does it take to see SEO results?', a: 'Most businesses see early movement in two to three months and stronger, compounding results in six to twelve months. Timing depends on your competition, the current state of your website, and how much content and authority you build along the way.' },
    { q: 'Do you guarantee first-page rankings?', a: 'No reputable SEO company can guarantee rankings, because Google controls its results. What we do promise is transparent work, clear monthly reporting, and proven practices that steadily grow your visibility, traffic, and leads.' },
    { q: 'Do you optimize for AI search tools like Google AI Overviews and ChatGPT?', a: 'Yes. AI-powered answers rely on clear, well-structured, trustworthy content. We add structured data (schema), answer common customer questions directly, strengthen your business’s entity signals, and can set up an <a href="/what-is-a-llms-txt-file-a-complete-guide-for-website-owners/">llms.txt file</a> so AI tools understand your site.' },
    { q: 'Will you work on my Google Business Profile?', a: 'Yes. Your Google Business Profile is one of the most important local ranking factors. We help optimize categories, services, service areas, photos, and posts, and we help you build a simple process for earning more customer reviews.' },
    { q: 'Do I need a new website to start SEO?', a: 'Not always. We start with an SEO audit of your current site. If it is fast, secure, and built on a solid platform, we optimize what you have. If it is holding you back, we will explain why and recommend a <a href="/quad-cities-web-design/">redesign</a> only when it makes sense.' },
    { q: 'How do you report on SEO progress?', a: 'You receive clear reports showing keyword rankings, organic traffic, Google Business Profile activity, and the leads your website generates, along with a plain-English summary of what we did and what comes next.' },
  ],

  marketing: [
    { q: 'What is included in website marketing?', a: 'Website marketing covers the activities that bring qualified visitors to your site and turn them into customers: search engine optimization, Google Ads and pay-per-click campaigns, content marketing, email campaigns, social media support, and conversion rate optimization.' },
    { q: 'Should I invest in SEO or pay-per-click ads?', a: 'It depends on your goals and timeline. Pay-per-click delivers traffic right away, while SEO builds long-term visibility that keeps working without paying for every click. Many Quad Cities businesses use both. We break down the trade-offs in our article <a href="/ppc-vs-seo-which-is-the-better-investment-for-your-business/">PPC vs SEO</a>.' },
    { q: 'Can you target customers in specific Quad Cities communities?', a: `Yes. Ads and content can be targeted to the exact communities you serve, whether that is all of the Quad Cities or specific cities such as ${areaLinks}.` },
    { q: 'How much should a small business spend on website marketing?', a: 'There is no single right number. We recommend starting with a budget that fits your goals, measuring the leads and sales it produces, and then scaling what works. During your free consultation we will suggest a realistic starting point for your market.' },
    { q: 'How do you measure marketing results?', a: 'We set up conversion tracking for calls, form submissions, and other key actions so you can see exactly which campaigns produce leads. Regular reports show your traffic, cost per lead, and return on investment.' },
    { q: 'Do you help turn more website visitors into leads?', a: 'Yes. Conversion rate optimization is part of our approach. We improve calls-to-action, forms, page layout, page speed, and trust signals so more visitors contact you. Read more in <a href="/maximizing-lead-conversion-turning-visitors-into-leads/">Maximizing Lead Conversion</a>.' },
  ],

  managed: [
    { q: 'What are managed website services?', a: 'Managed website services make us your website department. We handle WordPress core, theme, and plugin updates, security monitoring and malware scanning, daily backups, performance optimization, broken-link repair, and content changes, so you can focus on running your business.' },
    { q: 'How often is my website updated and backed up?', a: 'Routine website and server updates are performed twice a week, and critical security updates are applied within 6 hours of a vulnerability being reported. Your website, database, and files are backed up daily, with 15 days of backups stored on remote, secure servers.' },
    { q: 'How much do website hosting and maintenance cost?', a: 'Our WordPress hosting and maintenance plan is $450 per year and includes hosting, SSL, daily backups, security monitoring, updates, and 2 hours of custom site edits every month. Every website we develop includes website management free for the first year. See the full <a href="/website-hosting-maintenance-and-business-email-service/">hosting and maintenance terms</a>.' },
    { q: 'Why not just hire in-house IT staff?', a: 'A full-time web or IT employee is a significant expense. Managed services give Quad Cities businesses access to an experienced team for a fraction of the cost, with no hiring, training, or payroll overhead.' },
    { q: 'Can you manage a website someone else built?', a: 'Yes. We start with a review of your current website, hosting, and security, fix any urgent problems, and then take over ongoing care. Most WordPress websites can be brought under management quickly.' },
    { q: 'What happens if my website gets hacked or goes down?', a: 'Our monitoring alerts us quickly, and we work to restore your site from clean backups, remove malware, and close the security hole that caused the problem. For critical site-down issues, clients can call or text (563) 279-4361.' },
    { q: 'Can you make updates and content changes for me?', a: 'Yes. Our maintenance plan includes 2 hours of custom site edits every month for things like adding blog posts, new pages, banners, coupons, images, and text changes. Requests are typically completed within 2–3 business days.' },
    { q: 'Do you offer managed services outside the Quad Cities?', a: `Yes. Website management is handled remotely, so we support businesses anywhere. Locally, we work with clients in ${areaLinks}.` },
    { q: 'Do managed services include hosting and business email?', a: 'They can. Many clients bundle management with our <a href="/fast-cloud-hosting/">fast cloud hosting</a> and business email. See our <a href="/website-hosting-maintenance-and-business-email-service/">hosting, maintenance, and email terms of service</a> for details.' },
  ],

  hosting: [
    { q: 'What makes your cloud hosting fast?', a: 'We host websites on Google Cloud servers with redundant, scalable infrastructure that is tuned for WordPress. Faster load times improve search rankings, user experience, and conversions.' },
    { q: 'What uptime can I expect?', a: 'Our WordPress hosting includes a 99.9% uptime commitment, excluding scheduled maintenance, backed by redundant servers and proactive monitoring.' },
    { q: 'Is an SSL certificate included?', a: 'Yes. SSL certificate management is included, so your site loads securely over HTTPS, which visitors and Google both expect.' },
    { q: 'Do you back up hosted websites?', a: 'Yes. We run daily automated backups and keep 15 days of backups on remote, secure servers, so your site can be restored quickly if something goes wrong.' },
    { q: 'Can you move my website from my current host?', a: 'Yes. We handle the migration of your website, database, and domain settings, and we plan the move carefully to minimize downtime and protect your search rankings.' },
    { q: 'Do you offer business email hosting?', a: 'Yes. We provide professional business email that uses your own domain name. See our <a href="/business-email-terms-of-service/">business email terms of service</a> for details.' },
    { q: 'Can my hosting grow with my business?', a: 'Yes. Cloud hosting scales with you, so resources can be increased as your traffic grows without rebuilding your website.' },
    { q: 'Who do I contact if I need hosting support?', a: 'You work directly with our local team in LeClaire, Iowa, not an overseas call center. Email info@sprywebtech.com, or call or text (563) 279-4361 for critical issues.' },
  ],

  appDev: [
    { q: 'What kinds of applications do you build?', a: 'We build custom web applications, customer portals, online booking and ordering systems, internal business tools, and integrations that connect your website with the software you already use, such as CRMs, payment processors, and scheduling tools.' },
    { q: 'Do you build mobile apps?', a: 'We focus on web applications and progressive web apps that work on phones, tablets, and desktops from a single codebase. For many small and mid-sized businesses, that is faster and more affordable than separate iOS and Android apps.' },
    { q: 'How does the application development process work?', a: 'We start with a discovery and requirements consultation to understand your goals, users, and workflow. Then we plan features, design the interface, build and test in stages, and launch with training and ongoing support.' },
    { q: 'How long does it take to build a custom application?', a: 'It depends on scope. A focused tool or integration may take a few weeks, while larger platforms take several months. You will receive a timeline and milestones after the requirements phase.' },
    { q: 'Can you connect my website to the software I already use?', a: 'Usually, yes. Many business systems offer APIs, which allow us to connect forms, orders, customer data, and scheduling so information flows automatically instead of being re-entered by hand.' },
    { q: 'Do you provide support after launch?', a: 'Yes. We offer ongoing maintenance, security updates, hosting, and feature enhancements so your application keeps running smoothly as your business grows.' },
    { q: 'Do you work with Quad Cities businesses in person?', a: `Yes. We are based in LeClaire, Iowa, and work with businesses in ${areaLinks}. Meetings can be in person or remote, whichever works best for you.` },
  ],
};
