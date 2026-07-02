export function formatPopulation(value: number, language: 'ka' | 'en'): string {
  return new Intl.NumberFormat(language === 'ka' ? 'ka-GE' : 'en-US').format(
    value,
  );
}

export function formatArea(value: number, language: 'ka' | 'en'): string {
  const formatted = new Intl.NumberFormat(
    language === 'ka' ? 'ka-GE' : 'en-US',
  ).format(value);
  return `${formatted} km²`;
}

export const FEATURED_COUNTRY_CODES = ['GE', 'US', 'JP', 'FR', 'BR', 'AU'];

export const REGIONS = [
  'Africa',
  'Americas',
  'Asia',
  'Europe',
  'Oceania',
] as const;
