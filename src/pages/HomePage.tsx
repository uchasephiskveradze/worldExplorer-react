import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchAllCountries } from '../api/countriesApi';
import CountryGrid from '../components/countries/CountryGrid';
import LoadingSpinner from '../components/common/LoadingSpinner';
import Modal from '../components/common/Modal';
import Icon from '../components/common/Icon';
import { useLanguage } from '../contexts/LanguageContext';
import { useSessionStorage } from '../hooks/useStorage';
import { regionLabels } from '../i18n/translations';
import { FEATURED_COUNTRY_CODES, formatPopulation } from '../utils/formatters';
import type { CountrySummary } from '../types/country';
import './HomePage.scss';

function HomePage() {
  const { t, language, getCountryName } = useLanguage();
  const [countries, setCountries] = useState<CountrySummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalCountry, setModalCountry] = useState<CountrySummary | null>(null);
  const [recentSearches, setRecentSearches] = useSessionStorage<string[]>(
    'world-explorer-recent',
    [],
  );

  useEffect(() => {
    let active = true;

    fetchAllCountries()
      .then((data) => {
        if (active) setCountries(data);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const featuredCountries = useMemo(
    () =>
      FEATURED_COUNTRY_CODES.map((code) =>
        countries.find(
          (country) =>
            country.cca3 === code || country.cca2 === code,
        ),
      ).filter(Boolean) as CountrySummary[],
    [countries],
  );

  const handleQuickView = (country: CountrySummary) => {
    setModalCountry(country);
    setRecentSearches((prev) => {
      const filtered = prev.filter((name) => name !== country.name.common);
      return [country.name.common, ...filtered].slice(0, 5);
    });
  };

  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero__content">
          <h1>{t('hero.title')}</h1>
          <p>{t('hero.subtitle')}</p>
          <Link to="/explore" className="btn btn--primary btn--lg">
            {t('hero.cta')}
          </Link>
        </div>

        <div className="hero__stats">
          <div className="hero__stat">
            <strong>{countries.length || '—'}</strong>
            <span>{t('hero.stats.countries')}</span>
          </div>
          <div className="hero__stat">
            <strong>5</strong>
            <span>{t('hero.stats.regions')}</span>
          </div>
          <div className="hero__stat">
            <strong>∞</strong>
            <span>{t('hero.stats.explore')}</span>
          </div>
        </div>
      </section>

      {recentSearches.length > 0 && (
        <section className="container page-section home-recent">
          <div className="section-heading">
            <Icon name="history" />
            <h2>{t('home.recent')}</h2>
          </div>
          <div className="home-recent__chips">
            {recentSearches.map((name) => {
              const country = countries.find(
                (item) => item.name.common === name,
              );
              const label = country ? getCountryName(country) : name;

              return (
              <Link
                key={name}
                to={`/explore?search=${encodeURIComponent(name)}`}
                className="chip"
              >
                {label}
              </Link>
              );
            })}
          </div>
        </section>
      )}

      <section className="container page-section">
        <div className="section-header-row">
          <div>
            <h2>{t('home.featured')}</h2>
            <p>
              {language === 'ka'
                ? 'აღმოაჩინე პოპულარული მიმართულებები მსოფლიოს გარშემო'
                : 'Discover popular destinations around the world'}
            </p>
          </div>
          <Link to="/explore" className="link-arrow">
            {language === 'ka' ? 'ყველას ნახვა' : 'View all'}
            <Icon name="arrow_forward" />
          </Link>
        </div>

        {loading ? (
          <LoadingSpinner label={t('explore.loading')} />
        ) : (
          <CountryGrid
            countries={featuredCountries}
            onQuickView={handleQuickView}
            variant="home"
          />
        )}
      </section>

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
            <Link
              to={`/country/${modalCountry.cca3}`}
              className="btn btn--primary"
              style={{ width: '100%' }}
              onClick={() => setModalCountry(null)}
            >
              {t('card.viewDetails')}
            </Link>
          </div>
        )}
      </Modal>
    </div>
  );
}

export default HomePage;
