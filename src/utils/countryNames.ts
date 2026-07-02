import countries from 'i18n-iso-countries';
import ka from 'i18n-iso-countries/langs/ka.json';
import type { Language } from '../i18n/translations';
import type { CountryName } from '../types/country';

countries.registerLocale(ka);

interface CountryNameSource {
  name: CountryName;
  cca2: string;
}

export function getCountryDisplayName(
  country: CountryNameSource,
  language: Language,
  variant: 'common' | 'official' = 'common',
): string {
  if (language === 'en') {
    return variant === 'official' ? country.name.official : country.name.common;
  }

  const translated = countries.getName(
    country.cca2.toUpperCase(),
    'ka',
    variant === 'official' ? { select: 'official' } : undefined,
  );

  return (
    translated ??
    (variant === 'official' ? country.name.official : country.name.common)
  );
}

export function getCountryNameByCca3(
  cca3: string,
  language: Language,
  fallback = cca3,
): string {
  if (language === 'en') {
    return fallback;
  }

  const alpha2 = countries.alpha3ToAlpha2(cca3.toUpperCase());
  if (!alpha2) {
    return fallback;
  }

  return countries.getName(alpha2, 'ka') ?? fallback;
}

export function countryMatchesSearch(
  country: CountryNameSource & { cca3: string },
  query: string,
  language: Language,
): boolean {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return true;

  const localizedName = getCountryDisplayName(country, language).toLowerCase();
  const localizedOfficial = getCountryDisplayName(
    country,
    language,
    'official',
  ).toLowerCase();

  return (
    country.name.common.toLowerCase().includes(normalized) ||
    country.name.official.toLowerCase().includes(normalized) ||
    localizedName.includes(normalized) ||
    localizedOfficial.includes(normalized) ||
    country.cca2.toLowerCase() === normalized ||
    country.cca3.toLowerCase() === normalized
  );
}
