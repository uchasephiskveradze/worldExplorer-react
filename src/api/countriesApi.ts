import axios from 'axios';
import type { Language } from '../i18n/translations';
import type { CountryDetail, CountrySummary } from '../types/country';
import { countryMatchesSearch } from '../utils/countryNames';

const COUNTRIES_URL =
  'https://cdn.jsdelivr.net/npm/world-countries@5.1.0/countries.json';

const POPULATION_URL =
  'https://countriesnow.space/api/v0.1/countries/population';

const POPULATION_FALLBACK_URL =
  'https://cdn.jsdelivr.net/npm/country-json@2.3.0/src/country-by-population.json';

const POPULATION_NAME_ALIASES: Record<string, string> = {
  Czechia: 'Czech Republic',
  'DR Congo': 'The Democratic Republic of Congo',
  'Republic of the Congo': 'Congo',
  'Timor-Leste': 'East Timor',
  Türkiye: 'Turkey',
  Fiji: 'Fiji Islands',
  Micronesia: 'Micronesia, Federated States of',
  'Vatican City': 'Holy See (Vatican City State)',
  'São Tomé and Príncipe': 'Sao Tome and Principe',
  'United States Virgin Islands': 'Virgin Islands, U.S.',
  'British Virgin Islands': 'Virgin Islands, British',
  'Saint Helena, Ascension and Tristan da Cunha': 'Saint Helena',
};

const POPULATION_OVERRIDES: Record<string, number> = {
  ALA: 30_344,
  ATF: 400,
  BLM: 9_932,
  SHN: 5_634,
  BES: 30_000,
  BVT: 0,
  CCK: 544,
  COK: 17_564,
  CUW: 155_000,
  CXR: 1_699,
  ESH: 597_000,
  FLK: 3_662,
  GGY: 63_026,
  HMD: 0,
  IOT: 0,
  IMN: 84_000,
  JEY: 103_267,
  MAC: 686_607,
  MAF: 32_156,
  PCN: 47,
  REU: 896_175,
  SGS: 30,
  SXM: 41_486,
  TWN: 23_928_140,
  UNK: 1_873_160,
};

interface RawCountry {
  name: { common: string; official: string };
  cca2: string;
  cca3: string;
  capital?: string[];
  region: string;
  subregion?: string;
  area?: number;
  borders?: string[];
  languages?: Record<string, string>;
  currencies?: Record<string, { name: string; symbol: string }>;
  latlng?: [number, number];
}

interface PopulationEntry {
  country: string;
  iso3: string;
  populationCounts: { year: number; value: number }[];
}

let countriesCache: CountryDetail[] | null = null;
let countriesLoadPromise: Promise<CountryDetail[]> | null = null;

interface PopulationSources {
  primary: Map<string, number>;
  byName: Map<string, number>;
}

let populationCache: PopulationSources | null = null;
let populationLoadPromise: Promise<PopulationSources> | null = null;

function buildFlagUrls(cca2: string) {
  const code = cca2.toLowerCase();
  return {
    svg: `https://flagcdn.com/${code}.svg`,
    png: `https://flagcdn.com/w320/${code}.png`,
    alt: `Flag of ${cca2}`,
  };
}

function buildTimezones(latlng?: [number, number]): string[] {
  if (!latlng) return ['UTC'];
  const offset = Math.round(latlng[1] / 15);
  const sign = offset >= 0 ? '+' : '-';
  return [`UTC${sign}${Math.abs(offset).toString().padStart(2, '0')}:00`];
}

function buildMaps(latlng?: [number, number]) {
  if (!latlng) return undefined;
  const [lat, lng] = latlng;
  return {
    googleMaps: `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`,
    openStreetMaps: `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lng}#map=5/${lat}/${lng}`,
  };
}

function toCountryDetail(
  raw: RawCountry,
  population: number,
): CountryDetail {
  return {
    name: raw.name,
    cca2: raw.cca2,
    cca3: raw.cca3,
    capital: raw.capital,
    population,
    region: raw.region,
    subregion: raw.subregion,
    area: raw.area,
    flags: buildFlagUrls(raw.cca2),
    borders: raw.borders?.length ? raw.borders : undefined,
    languages: raw.languages,
    currencies: raw.currencies,
    timezones: buildTimezones(raw.latlng),
    continents: raw.region ? [raw.region] : undefined,
    maps: buildMaps(raw.latlng),
    latlng: raw.latlng,
  };
}

function resolvePopulation(
  raw: RawCountry,
  primary: Map<string, number>,
  byName: Map<string, number>,
): number {
  const fromPrimary = primary.get(raw.cca3);
  if (fromPrimary != null) {
    return fromPrimary;
  }

  const alias = POPULATION_NAME_ALIASES[raw.name.common] ?? raw.name.common;
  const fromName = byName.get(alias.toLowerCase());
  if (fromName != null) {
    return fromName;
  }

  return POPULATION_OVERRIDES[raw.cca3] ?? 0;
}

function loadPopulationSources(): Promise<PopulationSources> {
  if (populationCache) {
    return Promise.resolve(populationCache);
  }

  populationLoadPromise ??= (async () => {
    const primary = new Map<string, number>();
    const byName = new Map<string, number>();

    try {
      const [{ data: populationData }, fallbackData] = await Promise.all([
        axios.get<{ data: PopulationEntry[] }>(POPULATION_URL, {
          timeout: 20000,
        }),
        axios.get<{ country: string; population: number }[]>(
          POPULATION_FALLBACK_URL,
          { timeout: 20000 },
        ),
      ]);

      for (const entry of populationData.data) {
        const latest = entry.populationCounts.at(-1);
        if (latest && entry.iso3) {
          primary.set(entry.iso3, latest.value);
        }
      }

      for (const entry of fallbackData.data) {
        byName.set(entry.country.toLowerCase(), entry.population);
      }
    } catch {
    }

    populationCache = { primary, byName };
    return populationCache;
  })();

  return populationLoadPromise;
}

function getCountries(): Promise<CountryDetail[]> {
  if (countriesCache) {
    return Promise.resolve(countriesCache);
  }

  countriesLoadPromise ??= (async () => {
    const [{ data: rawCountries }, populationSources] = await Promise.all([
      axios.get<RawCountry[]>(COUNTRIES_URL, { timeout: 20000 }),
      loadPopulationSources(),
    ]);

    countriesCache = rawCountries
      .map((raw) =>
        toCountryDetail(
          raw,
          resolvePopulation(
            raw,
            populationSources.primary,
            populationSources.byName,
          ),
        ),
      )
      .sort((a, b) => a.name.common.localeCompare(b.name.common));

    return countriesCache;
  })();

  return countriesLoadPromise;
}

function findByCode(
  countries: CountryDetail[],
  code: string,
): CountryDetail | undefined {
  const normalized = code.toUpperCase();
  return countries.find(
    (country) =>
      country.cca3 === normalized || country.cca2 === normalized,
  );
}

function toSummary(country: CountryDetail): CountrySummary {
  const {
    borders,
    languages,
    currencies,
    timezones,
    continents,
    maps,
    coatOfArms,
    ...summary
  } = country;
  void borders;
  void languages;
  void currencies;
  void timezones;
  void continents;
  void maps;
  void coatOfArms;
  return summary;
}

export async function fetchAllCountries(): Promise<CountrySummary[]> {
  const countries = await getCountries();
  return countries.map(toSummary);
}

export async function fetchCountryByCode(
  code: string,
): Promise<CountryDetail> {
  const countries = await getCountries();
  const country = findByCode(countries, code);

  if (!country) {
    throw new Error('Country not found');
  }

  return country;
}

export async function fetchCountriesByRegion(
  region: string,
): Promise<CountrySummary[]> {
  const countries = await getCountries();
  return countries
    .filter((country) => country.region === region)
    .map(toSummary);
}

export async function searchCountries(
  query: string,
  language: Language = 'en',
): Promise<CountrySummary[]> {
  const countries = await getCountries();

  return countries
    .filter((country) => countryMatchesSearch(country, query, language))
    .map(toSummary);
}
