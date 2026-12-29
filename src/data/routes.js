export const pages = {
  '/': {
    name:'Petvet Care', title:'Veterinary Home Visits in Darbhanga | Dr. Rajpal Singh',
    description:'Dr. Rajpal Singh visits homes and farms in Darbhanga and nearby villages to care for cattle, dogs, cats and birds. Call Petvet Care or book on WhatsApp.',
    card:'petvet', alt:'Petvet Care in Darbhanga. A cow and puppy meet in a Mithila courtyard. पशु चिकित्सा, अहाँक अंगना धरि।',
    photos:['angna-1402.webp','About/12.webp'],
  },
  '/services': {
    name:'Veterinary services', title:'Veterinary Services for Cattle & Pets in Darbhanga | Petvet Care',
    description:'See which home visits Dr. Rajpal Singh offers in Darbhanga, including cattle care, dog and cat visits, poultry care, vaccination and emergency calls.',
    card:'services', alt:'हर पशु लेल सेवा. Veterinary care for cattle, dogs, cats and birds in Darbhanga.',
  },
  '/about': {
    name:'Dr. Rajpal Singh', title:'Dr. Rajpal Singh | Home Visit Vet in Darbhanga',
    description:'Meet Dr. Rajpal Singh, founder of Petvet Care in Sundarpur. Read about his home visits in Darbhanga, the animals he treats and how to arrange a visit.',
    card:'about', alt:'Dr. Rajpal Singh with a dog during a home visit in Darbhanga.',
    photos:['About/2.webp','About/9.webp','About/11.webp','About/7.webp'],
  },
  '/contact': {
    name:'Book a home visit', title:'Book a Vet Home Visit in Darbhanga | Petvet Care',
    description:'Call Dr. Rajpal Singh on +91 75420 45837 or WhatsApp +91 91172 56642 to request a home visit in Darbhanga. Include your village and animal.',
    card:'contact', alt:'Book a Petvet Care home visit. Call +91 75420 45837 or WhatsApp +91 91172 56642.',
  },
};
export const origin = 'https://drpetvet.in';
export const pageUrl = path => origin + path + (path === '/' ? '' : '/');
export const pathFor = pathname => pathname.replace(/\/+$/, '') || '/';
export const missing = {
  name:'Page not found', title:'Page Not Found | Petvet Care', description:'Find veterinary services or contact Petvet Care in Darbhanga.',
  card:'petvet', alt:'Petvet Care',
};
export function metadata(path) {
  const {title,description,card,alt} = pages[path] || missing;
  const url = pages[path] ? pageUrl(path) : origin + '/404.html';
  const image = origin + '/share/share-' + card + '.jpg';
  const robots = pages[path] ? 'index, follow, max-image-preview:large' : 'noindex, nofollow';
  return {title, url, meta:{
    description, robots, 'og:title':title, 'og:description':description, 'og:url':url,
    'og:image':image, 'og:image:secure_url':image, 'og:image:alt':alt,
    'twitter:title':title, 'twitter:description':description, 'twitter:image':image, 'twitter:image:alt':alt,
  }};
}
