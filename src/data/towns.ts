// Town pages. Geography is limited to county and direction. Practice facts restate the site's own pages.
export type Town = { slug: string; name: string; where: string; from: string; intro: string };
export const towns: Town[] = [
  { slug: 'dentist-winneconne-wi', name: 'Winneconne', where: 'northwest of Oshkosh', from: 'southeast',
    intro: 'Winneconne families are part of our practice. Our Witzel Avenue office in Oshkosh offers family dentistry and dentures with a personal touch.' },
  { slug: 'dentist-omro-wi', name: 'Omro', where: 'west of Oshkosh', from: 'east',
    intro: 'Patients from Omro come to our Witzel Avenue office in Oshkosh for family dentistry, dentures and restorative care from one familiar team.' }
];
