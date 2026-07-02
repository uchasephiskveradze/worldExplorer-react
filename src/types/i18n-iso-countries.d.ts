declare module 'i18n-iso-countries' {
  interface GetNameOptions {
    select?: 'all' | 'official' | 'alias';
  }

  export function registerLocale(locale: Record<string, unknown>): void;
  export function getName(
    countryCode: string | number,
    lang: string,
    options?: GetNameOptions,
  ): string | undefined;
  export function alpha3ToAlpha2(alpha3: string): string | undefined;
}

declare module 'i18n-iso-countries/langs/ka.json' {
  const value: Record<string, unknown>;
  export default value;
}
