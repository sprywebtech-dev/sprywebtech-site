// Google reviews shown in the homepage reviews section (src/components/sections/GoogleReviews.astro).
// Copied by hand from the Google Business Profile. When a new review comes in, add it to the top
// of `reviews` and update `googleReviews.count` (and `rating` if it changes).
//
// No Review or AggregateRating structured data is generated from this on purpose: Google does not
// show star rich results for reviews a business publishes about itself, and marking them up can
// be treated as self-serving review markup.

export type GoogleReview = {
  name: string; // as shown to visitors (first name + last initial, or the reviewing business)
  date: string; // month and year, so it never goes stale
  rating: number;
  text: string;
};

export const googleReviews = {
  rating: 5.0,
  count: 9, // total Google reviews, including the two that are a star rating only
};

export const reviews: GoogleReview[] = [
  {
    name: 'Melinda P.',
    date: 'December 2026',
    rating: 5,
    text: 'Excellent service! Very respectful, kind, fast service. Extremely professional. Detailed. Understanding and so helpful. Highly recommend Doug and his team. They are the absolute best!!!!',
  },
  {
    name: 'Junk Removal Quad Cities',
    date: 'July 2025',
    rating: 5,
    text: 'My customer base doubles every 6 months with this web site developer. They incorporate SEO with beautiful web user aesthetics to get me the maximum ROI.',
  },
  {
    name: 'Timothy G.',
    date: 'July 2025',
    rating: 5,
    text: 'I find the team to be knowledgeable, and I appreciate the work they have done for me. I had my website redone by them and I couldn’t be happier with the results.',
  },
  {
    name: 'Jada V.',
    date: 'July 2022',
    rating: 5,
    text: 'Absolutely enjoy Mr.Doug communicates well and is efficient, and honest you pay for what you get and you will get great quality and peace in knowing your site is taken care of.',
  },
  {
    name: 'Shelly C.',
    date: 'June 2022',
    rating: 5,
    text: 'It’s great to have additional resources when designing & building websites in Wordpress. Spry Web Tech is a welcome company to use when I simply cannot get all the work I need done. I would highly recommend them.',
  },
  {
    name: 'Hassan B.',
    date: 'June 2022',
    rating: 5,
    text: 'Awesome communication and delivers before you expect. I have more than 10 sites and I only let Doug work on them. I highly recommend him.',
  },
  {
    name: 'Jeff K.',
    date: 'June 2022',
    rating: 5,
    text: 'Best web design available. Quality and timely. I’ve been doing business with them regularly since I found them. Extremely knowledgeable. No project too big or small. Very affordable. None better!',
  },
];
