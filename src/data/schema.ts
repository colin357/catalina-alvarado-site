import { person, company, office } from './site';

export const ids = (site: URL) => ({
  person: new URL('/#catalina', site).href,
  business: new URL('/#business', site).href,
  website: new URL('/#website', site).href,
});

// Emitted on every page, so any single page fetched by an engine identifies who is behind it.
export function baseGraph(site: URL, portrait: string) {
  const id = ids(site);
  return [
    { '@type': 'WebSite', '@id': id.website, url: new URL('/', site).href, name: `${person.name}, ${company.name}`, inLanguage: 'en-US', publisher: { '@id': id.person } },
    {
      '@type': 'Person', '@id': id.person, name: person.name, jobTitle: person.title, description: person.summary,
      url: new URL('/about', site).href, image: new URL(portrait, site).href, telephone: person.tel, email: person.email,
      worksFor: { '@id': id.business },
      identifier: { '@type': 'PropertyValue', propertyID: 'NMLS', value: person.nmls, url: person.nmlsRecord },
      knowsAbout: ['First-time home buyer loans', 'VA loans', 'FHA loans', 'Refinancing', 'Investment property loans', 'Relocation mortgages', 'Downsizing', 'Down payment assistance'],
      sameAs: [person.fairwayProfile, person.nmlsRecord, person.instagram],
    },
    {
      '@type': ['FinancialService', 'LocalBusiness'], '@id': id.business, name: `${person.name}, ${company.name}`,
      url: new URL('/', site).href, image: new URL(portrait, site).href, telephone: person.tel, email: person.email,
      address: { '@type': 'PostalAddress', streetAddress: office.street, addressLocality: office.city, addressRegion: office.region, postalCode: office.zip, addressCountry: 'US' },
      areaServed: [{ '@type': 'State', name: 'California' }, { '@type': 'State', name: 'Nevada' }],
      employee: { '@id': id.person },
      parentOrganization: {
        '@type': 'Organization', name: company.name, legalName: company.legal, url: company.url,
        identifier: { '@type': 'PropertyValue', propertyID: 'NMLS', value: company.nmls },
      },
    },
  ];
}
export const crumbs = (site: URL, items: [string, string][]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: new URL(path, site).href })),
});
export const faqPage = (faqs: { q: string; a: string }[]) => ({
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});
