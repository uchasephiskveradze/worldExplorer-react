import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  fetchAllCountries,
  fetchCountriesByRegion,
  searchCountries,
} from '../api/countriesApi';
import CountryGrid from '../components/countries/CountryGrid';
import LoadingSpinner from '../components/common/LoadingSpinner';
import Modal from '../components/common/Modal';
import Icon from '../components/common/Icon';
import { useLanguage } from '../contexts/LanguageContext';
import { useDebounce, useSessionStorage } from '../hooks/useStorage';
import { regionLabels } from '../i18n/translations';
import { REGIONS, formatPopulation } from '../utils/formatters';
import type { CountrySummary } from '../types/country';
import './ExplorePage.scss';

function ExplorePage() {
  const { t, language, getCountryName } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialSearch = searchParams.get('search') ?? '';

  const [countries, setCountries] = useState<CountrySummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [search, setSearch] = useState(initialSearch);
  const [region, setRegion] = useState('all');
  const [modalCountry, setModalCountry] = useState<CountrySummary | null>(null);
  const [, setRecentSearches] = useSessionStorage<string[]>(
    'world-explorer-recent',
    [],
  );

  const debouncedSearch = useDebounce(search.trim(), 450);

  const loadCountries = useCallback(async () => {
    setLoading(true);
    setError(false);

    try {
      let data: CountrySummary[];

      if (debouncedSearch.length >= 2) {
        data = await searchCountries(debouncedSearch, language);
      } else if (region !== 'all') {
        data = await fetchCountriesByRegion(region);
      } else {
        data = await fetchAllCountries();
      }

      setCountries(data);
    } catch {
      setError(true);
      setCountries([]);
    } finally {
      setLoading(false);
    }
  }, [debouncedSearch, region, language]);

  useEffect(() => {
    loadCountries();
  }, [loadCountries]);

  useEffect(() => {
    if (debouncedSearch) {
      setSearchParams({ search: debouncedSearch }, { replace: true });
    } else {
      setSearchParams({}, { replace: true });
    }
  }, [debouncedSearch, setSearchParams]);

  const resultLabel = useMemo(
    () => `${countries.length} ${t('explore.results')}`,
    [countries.length, t],
  );

  const handleQuickView = (country: CountrySummary) => {
    setModalCountry(country);
    setRecentSearches((prev) => {
      const filtered = prev.filter((name) => name !== country.name.common);
      return [country.name.common, ...filtered].slice(0, 5);
    });
  };

  return (
    <div className="explore-page container page-section">
      <header className="explore-page__header">
        <div>
          <h1>{t('explore.title')}</h1>
          <p>{resultLabel}</p>
        </div>

        <div className="explore-filters">
          <div className="input-wrap">
            <Icon name="search" />
            <input
              type="search"
              className="input"
              placeholder={t('explore.search')}
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              aria-label={t('explore.search')}
            />
          </div>

          <div className="select-wrap">
            <select
              className="select"
              value={region}
              onChange={(event) => setRegion(event.target.value)}
              aria-label={t('explore.allRegions')}
            >
              <option value="all">{t('explore.allRegions')}</option>
              {REGIONS.map((item) => (
                <option key={item} value={item}>
                  {regionLabels[language][item]}
                </option>
              ))}
            </select>
            <Icon name="expand_more" />
          </div>
        </div>
      </header>

      {loading && <LoadingSpinner label={t('explore.loading')} />}

      {!loading && error && (
        <p className="error-message">{t('explore.error')}</p>
      )}

      {!loading && !error && countries.length === 0 && (
        <p className="empty-message">{t('explore.noResults')}</p>
      )}

      {!loading && !error && countries.length > 0 && (
        <CountryGrid countries={countries} onQuickView={handleQuickView} />
      )}

      <Modal
        isOpen={Boolean(modalCountry)}
        onClose={() => setModalCountry(null)}
        title=""
        closeLabel={t('modal.close')}
        wide
      >
        {modalCountry && (
          <div className="modal-country">
            <img
              src={modalCountry.flags.svg}
              alt={getCountryName(modalCountry)}
              className="modal-country__flag"
            />
            <span className="modal-country__badge">
              {regionLabels[language][modalCountry.region] ?? modalCountry.region}
            </span>
            <h2 className="modal-country__title">{getCountryName(modalCountry)}</h2>
            <div className="modal-country__rows">
              <div className="modal-country__row">
                <span>{t('country.capital')}</span>
                <span>{modalCountry.capital?.[0] ?? '—'}</span>
              </div>
              <div className="modal-country__row">
                <span>{t('country.population')}</span>
                <span>
                  {formatPopulation(modalCountry.population, language)}
                </span>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

export default ExplorePage;
