export interface CountryName {
  common: string;
  official: string;
}

export interface CountryFlags {
  png: string;
  svg: string;
  alt?: string;
}

export interface CountrySummary {
  name: CountryName;
  capital?: string[];
  population: number;
  region: string;
  subregion?: string;
  flags: CountryFlags;
  cca2: string;
  cca3: string;
  area?: number;
}

export interface CountryDetail extends CountrySummary {
  borders?: string[];
  languages?: Record<string, string>;
  currencies?: Record<string, { name: string; symbol: string }>;
  timezones?: string[];
  continents?: string[];
  maps?: { googleMaps: string; openStreetMaps: string };
  coatOfArms?: { png: string; svg: string };
  latlng?: [number, number];
}

export type Region =
  | 'Africa'
  | 'Americas'
  | 'Asia'
  | 'Europe'
  | 'Oceania'
  | 'Antarctic';

export interface FavoriteCountry {
  cca3: string;
  name: string;
  flag: string;
  region: string;
  addedAt: string;
}
