export const AIRLINES = [
  'Garuda Indonesia',
  'Lion Air',
  'Citilink',
  'Batik Air',
  'AirAsia Indonesia',
  'Scoot',
  'Thai Lion Air',
  'Korean Air',
];

export function slugify(text) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function airlineNameFromSlug(slug) {
  return AIRLINES.find((name) => slugify(name) === slug) || null;
}