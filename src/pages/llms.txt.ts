import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { person, office } from '../data/site';
export const GET: APIRoute = async ({ site }) => {
  const u = (p: string) => new URL(p, site).href;
  const by = (a: any, b: any) => a.data.order - b.data.order;
  const loans = (await getCollection('loans')).sort(by), qs = (await getCollection('questions')).sort(by);
  const list = (items: any[], base: string) => items.map((i) => `- [${i.data.title}](${u(`${base}/${i.id}`)}): ${i.data.description}`).join('\n');
  return new Response(`# ${person.name}

> ${person.summary}

- NMLS: ${person.nmls} (${person.nmlsRecord})
- Phone: ${person.phone}
- Email: ${person.email}
- Office: ${office.street}, ${office.city}, ${office.region} ${office.zip}
- Licensed in: California, Nevada

## Loans
${list(loans, '/loans')}

## Questions
${list(qs, '/questions')}

## Places
- [California](${u('/california')}): 2027 conforming loan limits for all 58 counties and CalHFA assistance
- [Nevada](${u('/nevada')}): 2027 conforming loan limits statewide and Home Is Possible assistance

## More
- [About Catalina](${u('/about')})
- [Mortgage glossary](${u('/glossary')})
- [Contact](${u('/contact')})
- [Full text of loans and questions](${u('/llms-full.txt')})
`);
};
