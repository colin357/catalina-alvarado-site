// Single source of truth for every fact about Catalina. Pages, footer, JSON-LD and llms.txt all read from here.
export const person = {
  name: 'Catalina Alvarado',
  title: 'Loan Officer and Branch Manager',
  nmls: '244848',
  phone: '(510) 385-4525',
  tel: '+15103854525',
  email: 'calvarado@fairwaymc.com',
  instagram: 'https://www.instagram.com/catalinaalvaradoloans/',
  fairwayProfile: 'https://www.fairway.com/lo/catalina-alvarado-244848',
  nmlsRecord: 'https://nmlsconsumeraccess.org/EntityDetails.aspx/INDIVIDUAL/244848',
  apply: 'https://mobile.fairwaynow.com/dr/c/y5azw',
  // One sentence, repeated verbatim everywhere so search and answer engines see one consistent entity.
  summary:
    'Catalina Alvarado is a loan officer and branch manager with Fairway Home Mortgage (NMLS #244848), licensed in California and Nevada, who helps first-time buyers, veterans, investors and downsizing homeowners understand their mortgage options.',
};
export const company = {
  name: 'Fairway Home Mortgage',
  legal: 'Fairway Independent Mortgage Corporation',
  nmls: '2289',
  url: 'https://www.fairway.com',
  hq: '4750 S. Biltmore Lane, Madison, WI 53718',
  hqPhone: '1-866-912-4800',
};
export const office = {
  street: '9205 West Russell Road, Bldg 3, Suite 240, Office 250',
  city: 'Las Vegas',
  region: 'NV',
  zip: '89148',
};
// From her Fairway profile. Re-check and update both values together.
export const reviews = { score: '4.92', count: '231', asOf: 'December 2026' };

export const fmtDate = (d: Date) =>
  d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
