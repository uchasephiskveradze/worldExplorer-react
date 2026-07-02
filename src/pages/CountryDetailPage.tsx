import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { fetchCountryByCode } from '../api/countriesApi';
import CountryMap from '../components/countries/CountryMap';
import LoadingSpinner from '../components/common/LoadingSpinner';
import Icon from '../components/common/Icon';
import { useFavorites } from '../contexts/FavoritesContext';
import { useLanguage } from '../contexts/LanguageContext';
import { regionLabels } from '../i18n/translations';
import { formatArea, formatPopulation } from '../utils/formatters';
import type { CountryDetail } from '../types/country';
import './CountryDetailPage.scss';

function CountryDetailPage() {
  const { code } = useParams<{ code: string }>();
  const { t, language, getCountryName, getCountryNameByCode } = useLanguage();
  const { isFavorite, toggleFavorite } = useFavorites();
  const [country, setCountry] = useState<CountryDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!code) return;

    let active = true;
    setLoading(true);
    setError(false);

    fetchCountryByCode(code)
      .then((data) => {
        if (active) setCountry(data);
      })
      .catch(() => {
        if (active) setError(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [code]);

  if (loading) {
    return (
      <div className="country-detail-page container page-section">
        <LoadingSpinner label={t('country.loading')} />
      </div>
    );
  }

  if (error || !country) {
    return (
      <div className="country-detail-page container page-section">
        <p className="error-message">{t('country.error')}</p>
        <Link to="/explore" className="btn btn--primary">
          {t('country.back')}
        </Link>
      </div>
    );
  }

  const favorite = isFavorite(country.cca3);
  const languages = country.languages
    ? Object.values(country.languages).join(', ')
    : '—';
  const currencies = country.currencies
    ? Object.entries(country.currencies)
        .map(([code, value]) => `${value.name} (${code})`)
        .join(', ')
    : '—';

  const infoItems = [
    {
      icon: 'location_city',
      label: t('country.capital'),
      value: country.capital?.[0] ?? '—',
    },
    {
      icon: 'public',
      label: t('country.region'),
      value: regionLabels[language][country.region] ?? country.region,
    },
    {
      icon: 'map',
      label: t('country.subregion'),
      value: country.subregion ?? '—',
    },
    {
      icon: 'groups',
      label: t('country.population'),
      value: formatPopulation(country.population, language),
    },
    ...(country.area
      ? [
          {
            icon: 'square_foot',
            label: t('country.area'),
            value: formatArea(country.area, language),
          },
        ]
      : []),
    {
      icon: 'translate',
      label: t('country.languages'),
      value: languages,
      wide: true,
    },
    {
      icon: 'payments',
      label: t('country.currencies'),
      value: currencies,
      wide: true,
    },
    {
      icon: 'schedule',
      label: t('country.timezones'),
      value: country.timezones?.join(', ') ?? '—',
      wide: true,
    },
  ];

  const displayName = getCountryName(country);
  const officialName = getCountryName(country, 'official');

  return (
    <div className="country-detail-page container page-section">
      <Link to="/explore" className="back-link">
        <Icon name="arrow_back" />
        {t('country.back')}
      </Link>

      <div className="country-detail">
        <div className="country-detail__visual">
          <div className="country-detail__flag-card glass-card">
            <img
              src={country.flags.svg}
              alt={displayName}
              className="country-detail__flag"
            />
          </div>

          {country.coatOfArms?.svg && (
            <div className="country-detail__coat glass-card">
              <img src={country.coatOfArms.svg} alt="" />
              <div>
                <p className="country-detail__coat-label">
                  {language === 'ka' ? 'სახელმწიფო გერბი' : 'Coat of Arms'}
                </p>
                <p className="country-detail__coat-name">{displayName}</p>
              </div>
            </div>
          )}
        </div>

        <div className="country-detail__info">
          <div className="country-detail__header">
            <div>
              <h1>{displayName}</h1>
              <p className="country-detail__official">{officialName}</p>
            </div>
            <button
              type="button"
              className={`btn btn--ghost btn--pill country-detail__favorite ${favorite ? 'is-active' : ''}`}
              onClick={() => toggleFavorite(country)}
            >
              <Icon name="favorite" filled={favorite} />
              {favorite ? t('card.removeFavorite') : t('card.addFavorite')}
            </button>
          </div>

          <div className="country-detail__grid">
            {infoItems.map((item) => (
              <div
                key={item.label}
                className={`detail-stat glass-card ${item.wide ? 'detail-stat--wide' : ''}`}
              >
                <div className="detail-stat__icon">
                  <Icon name={item.icon} />
                </div>
                <div>
                  <p className="detail-stat__label">{item.label}</p>
                  <p className="detail-stat__value">{item.value}</p>
                </div>
              </div>
            ))}
          </div>

          {country.borders && country.borders.length > 0 && (
            <div className="country-detail__borders">
              <h3>{t('country.borders')}</h3>
              <div className="country-detail__border-chips">
                {country.borders.map((borderCode) => (
                  <Link
                    key={borderCode}
                    to={`/country/${borderCode}`}
                    className="chip"
                  >
                    {getCountryNameByCode(borderCode)}
                  </Link>
                ))}
              </div>
            </div>
          )}

          {country.latlng && (
            <section className="country-detail__map">
              <h3>{t('country.viewMap')}</h3>
              <CountryMap
                lat={country.latlng[0]}
                lng={country.latlng[1]}
                name={displayName}
              />
              {country.maps?.googleMaps && (
                <a
                  href={country.maps.googleMaps}
                  target="_blank"
                  rel="noreferrer"
                  className="country-detail__map-link link-arrow"
                >
                  {t('country.openInGoogleMaps')}
                  <Icon name="open_in_new" />
                </a>
              )}
            </section>
          )}
        </div>
      </div>
    </div>
  );
}

export default CountryDetailPage;
