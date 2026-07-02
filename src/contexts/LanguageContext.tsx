import { createContext, useContext, type ReactNode } from 'react';
import { useLocalStorage } from '../hooks/useStorage';
import {
  translate,
  type Language,
  type TranslationKey,
} from '../i18n/translations';
import {
  getCountryDisplayName,
  getCountryNameByCca3,
} from '../utils/countryNames';
import type { CountryName } from '../types/country';

interface CountryNameSource {
  name: CountryName;
  cca2: string;
}

interface LanguageContextValue {
  language: Language;
  toggleLanguage: () => void;
  t: (key: TranslationKey) => string;
  getCountryName: (
    country: CountryNameSource,
    variant?: 'common' | 'official',
  ) => string;
  getCountryNameByCode: (cca3: string, fallback?: string) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useLocalStorage<Language>(
    'world-explorer-language',
    'ka',
  );

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'ka' ? 'en' : 'ka'));
  };

  const t = (key: TranslationKey) => translate(language, key);

  const getCountryName = (
    country: CountryNameSource,
    variant: 'common' | 'official' = 'common',
  ) => getCountryDisplayName(country, language, variant);

  const getCountryNameByCode = (cca3: string, fallback = cca3) =>
    getCountryNameByCca3(cca3, language, fallback);

  return (
    <LanguageContext.Provider
      value={{ language, toggleLanguage, t, getCountryName, getCountryNameByCode }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
}
