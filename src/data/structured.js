import { pages, origin, metadata, pageUrl } from './routes.js';
import { site, CALL_PHONE, services } from './site.js';

const home = pageUrl('/');
const org = {'@id':home+'#org'};
const doctor = {'@id':home+'#rajpal'};
const website = {'@id':home+'#website'};
const business = {
  '@type':['VeterinaryCare','LocalBusiness'], ...org, url:home, name:site.name,
  logo:origin+'/logo.png', image:[origin+'/About/12.webp',origin+'/angna-1402.webp'],
  telephone:'+'+CALL_PHONE, description:pages['/'].description,
  address:{'@type':'PostalAddress', streetAddress:'Dera, near Hanuman Mandir & Bira Middle School, Sundarpur, Basdeopur',
    addressLocality:'Darbhanga', addressRegion:'Bihar', postalCode:'846005', addressCountry:'IN'},
  hasMap:site.mapUrl, areaServed:['Darbhanga','Sundarpur','Laheriasarai'],
  openingHoursSpecification:{
    '@type':'OpeningHoursSpecification', dayOfWeek:['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'],
    opens:'07:00', closes:'21:00',
  },
  founder:doctor, employee:doctor, sameAs:[site.instagram],
};

export function structuredData(path) {
  const graph = [];
  if (pages[path]) {
    const {title,url,meta} = metadata(path);
    const type = {'/about':'AboutPage','/services':'CollectionPage','/contact':'ContactPage'}[path] || 'WebPage';
    const current = {
      '@type':type, '@id':url+'#webpage', url, name:title, description:meta.description, inLanguage:['en-IN','mai'],
      isPartOf:website, about:org, primaryImageOfPage:{'@type':'ImageObject', url:meta['og:image'], width:1200, height:630, caption:meta['og:image:alt']},
    };
    const person = {'@type':'Person', ...doctor, name:site.doctor, url:pageUrl('/about'),
      jobTitle:'Veterinary doctor', image:origin+'/About/2.webp', worksFor:org};
    if (path === '/about') current.mainEntity = doctor;
    if (path === '/contact') current.mainEntity = org;
    if (path === '/services') {
      current.mainEntity = {'@type':'ItemList', itemListElement:services.map(({id,title,mai},i)=>({
        '@type':'ListItem', position:i+1, item:{
          '@type':'Service', name:title, alternateName:mai, url:url+'#'+id, provider:org, areaServed:'Darbhanga',
        },
      }))};
    }
    graph.push({'@type':'WebSite', ...website, url:home, name:site.name, inLanguage:['en-IN','mai'], publisher:org},business,person,current);
    if(path !== '/') {
      current.breadcrumb = {'@id':url+'#breadcrumb'};
      graph.push({'@type':'BreadcrumbList', ...current.breadcrumb, itemListElement:['/',path].map((route,i)=>({
        '@type':'ListItem', position:i+1, name:pages[route].name, item:pageUrl(route),
      }))});
    }
  }
  return {'@context':'https://schema.org','@graph':graph};
}
