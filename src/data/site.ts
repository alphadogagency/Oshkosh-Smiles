import services from './services.json';
import hubs from './hubs.json';

export const site = 'https://oshkoshsmiles.com';
export const phone = { href: 'tel:+19202336001', label: '(920) 233-6001' };
export const text = { href: 'sms:+19207171625', label: '(920) 717-1625' };
export const email = 'info@oshkoshsmiles.com';
export const directions = 'https://www.google.com/maps/dir/?api=1&destination=1218+Witzel+Avenue+Oshkosh+WI+54902';
export const googleProfile = 'https://g.page/Oshkosh-smiles-family-dentistry?share';

export const patientForms = [
  ['Adult Patient Information', '/docs/Oshkosh%20Smiles%20-%20Adult%20Patient%20Information%20Form.pdf'],
  ['Child Patient Information', '/docs/Oshkosh%20Smiles%20-%20Child%20Patient%20Information%20Form.pdf'],
  ['Patient Health History', '/docs/Oshkosh%20Smiles%20-%20Patient%20Health%20History.pdf'],
  ['Notice Of Privacy Practices', '/docs/Notice%20of%20Privacy%20Practices.pdf']
];

export const jotform = {
  contact: { id: '263484102978061', title: 'Contact Oshkosh Smiles', height: 539 },
  appointment: { id: '263484716795069', title: 'Request An Appointment', height: 539 },
  insurance: { id: '263483798431065', title: 'Insurance Question', height: 620 }
};

export const social = [
  ['Facebook', 'https://www.facebook.com/OshkoshSmiles/'],
  ['Instagram', 'https://www.instagram.com/oshkosh_smiles/'],
  ['LinkedIn', 'https://www.linkedin.com/company/hanneman-dustrude-dental/'],
  ['YouTube', 'https://www.youtube.com/channel/UCPexdgvO4xa3pGms10CU3gw'],
  ['X', 'https://twitter.com/oshkoshsmiles']
];

type Hub = { slug: string; h1: string; cards: { slug: string; label: string; src: string; alt: string }[] };
export const serviceGroups = (['family-dentistry', 'cosmetic-dentistry', 'patient-comfort'] as const).map(key => (hubs as Record<string, Hub>)[key]);
export const serviceList = services;

export const newPatientLinks = [
  ['Your First Visit', '/new-patients/'],
  ['Download Forms', '/download-forms/'],
  ['Financing & Insurance', '/financing-insurance/'],
  ['Insurance', '/insurance/']
];

export const dentistSchema = {
  '@context': 'https://schema.org', '@type': 'Dentist', '@id': `${site}/#practice`,
  name: 'Oshkosh Smiles', url: `${site}/`, telephone: '+1-920-233-6001', email,
  address: { '@type': 'PostalAddress', streetAddress: '1218 Witzel Avenue', addressLocality: 'Oshkosh', addressRegion: 'WI', postalCode: '54902', addressCountry: 'US' },
  openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'], opens: '07:30', closes: '17:00' }],
  description: 'Family dentistry and dentures in Oshkosh, Wisconsin. Open Monday through Thursday, 7:30 AM to 5 PM, and the first and third Friday of each month, 8 AM to noon.',
  sameAs: ['https://www.facebook.com/OshkoshSmiles/', 'https://www.instagram.com/oshkosh_smiles/']
};
