export const pages = {
  '/': ['Petvet Care | Dr. Rajpal Singh, Darbhanga',
    'Home veterinary visits for cattle, pets and birds across Darbhanga and Mithila. Dr. Rajpal Singh comes to your courtyard.'],
  '/services': ['Services | Petvet Care, Darbhanga',
    'Cattle and buffalo care, dog and cat visits, poultry care, vaccination and emergency calls in Darbhanga.'],
  '/about': ['Dr. Rajpal Singh | Petvet Care, Darbhanga',
    'Meet Dr. Rajpal Singh, the founder of Petvet Care, and learn about his home visits across Mithila.'],
  '/contact': ['Contact Dr. Rajpal Singh | Petvet Care, Darbhanga',
    'Book a veterinary home visit in Darbhanga. Call or send a WhatsApp message with your village and animal.'],
};

export function pageUrl(path) {
  return 'https://drpetvet.in' + (path === '/' ? '/' : path + '/');
}
