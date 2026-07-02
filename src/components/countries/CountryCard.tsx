import { Link } from 'react-router-dom';
import { useFavorites } from '../../contexts/FavoritesContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { regionLabels } from '../../i18n/translations';
import { formatPopulation } from '../../utils/formatters';
import Icon from '../common/Icon';
import type { CountrySummary } from '../../types/country';
import './CountryCard.scss';

interface CountryCardProps {
  country: CountrySummary;
  onQuickView?: (country: CountrySummary) => void;
  variant?: 'home' | 'explore';
}

function CountryCard({
  country,
  onQuickView,
  variant = 'explore',
}: CountryCardProps) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const { language, t, getCountryName } = useLanguage();
  const favorite = isFavorite(country.cca3);
  const region = regionLabels[language][country.region] ?? country.region;
  const displayName = getCountryName(country);

  return (
    <article className={`country-card country-card--${variant}`}>
      <div className="country-card__flag-wrap">
        <img
          src={country.flags.svg}
          alt={country.flags.alt ?? displayName}
          className="country-card__flag"
          loading="lazy"
          decoding="async"
        />
        <button
          type="button"
          className={`country-card__favorite ${favorite ? 'is-active' : ''}`}
          onClick={() => toggleFavorite(country)}
          aria-label={
            favorite ? t('card.removeFavorite') : t('card.addFavorite')
          }
        >
          <Icon name="favorite" filled={favorite} />
        </button>
        {variant === 'home' && (
          <div className="country-card__region-badge">
            <span>{region}</span>
          </div>
        )}
      </div>

      <div className="country-card__body">
        <div className="country-card__head">
          <h3 className="country-card__name">{displayName}</h3>
          {variant === 'explore' && (
            <p className="country-card__meta">{region}</p>
          )}
        </div>

        <div className="country-card__stats">
          <span>
            <Icon name="groups" />
            {formatPopulation(country.population, language)}
          </span>
          {country.capital?.[0] && (
            <span>
              <Icon name="location_city" />
              {country.capital[0]}
            </span>
          )}
        </div>

        <div className="country-card__actions">
          {onQuickView && (
            <button
              type="button"
              className="btn btn--ghost btn--sm"
              onClick={() => onQuickView(country)}
            >
              {t('card.quickView')}
            </button>
          )}
          <Link
            to={`/country/${country.cca3}`}
            className="btn btn--primary btn--sm"
          >
            {t('card.viewDetails')}
          </Link>
        </div>
      </div>
    </article>
  );
}

export default CountryCard;
