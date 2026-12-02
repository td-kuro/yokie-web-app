export const siteConfig = {
  name: 'Yokie Scent Studio',
  shortName: 'YOKIE SCENT',
  description: 'Bespoke sensory workshops, portable fragrance tools, and mind-wellness activations.',
  email: 'yokiehome_scentbar@gmail.com',
  location: 'Melbourne CBD & South Melbourne Pop-Ups',
  instagramHandle: '@yokiescents_melb_workshop',
  // Profile link used by the footer.
  instagramUrl: 'https://www.instagram.com/yokiescents_melb_workshop/',
  // Profile behind the Workshop Moments "view more" tile and link (src/pages/home/GallerySection.jsx).
  galleryInstagramUrl: 'https://www.instagram.com/createwithyokiescents/',
  // Default booking calendar. A workshop's own `bookingUrls` or `calendlyUrl` (src/data/workshops.js) take priority.
  calendlyUrl: 'https://calendly.com/yokiehome-scentbar',
  // Set to true to show the At-Home DIY Craft Kits section, the cart and the shop links.
  shopEnabled: false,
  // Your Google "write a review" link. Once set, a "Leave us a Google review" button appears under the reviews.
  googleReviewUrl: '',
};

// Includes `link` only while the shop is switched on.
// Links are written as seen from the homepage ('#workshops', 'terms/'); siteHref() in
// src/utils/links.js adjusts them on other pages.
const shopLink = (link) => (siteConfig.shopEnabled ? [link] : []);

export const mainNavLinks = [
  { href: '#home', label: 'Home' },
  { href: '#workshops', label: 'Workshops' },
  { href: '#about', label: 'About' },
  ...shopLink({ href: '#shop', label: 'DIY Kits' }),
  { href: '#gallery', label: 'Pop-Ups' },
];

export const footerLinks = [
  { href: '#workshops', label: 'Book Workshop' },
  { href: '#about', label: 'Our Story' },
  ...shopLink({ href: '#shop', label: 'At-Home Kits' }),
  { href: 'terms/', label: 'Terms & Conditions' },
  { href: 'terms/#refund-policy', label: 'Refund Policy' },
];
