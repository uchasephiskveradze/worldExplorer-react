import { Link } from 'react-router-dom';
import { useFavorites } from '../contexts/FavoritesContext';
import { useLanguage } from '../contexts/LanguageContext';
import Icon from '../components/common/Icon';
import { regionLabels } from '../i18n/translations';
import './FavoritesPage.scss';

function FavoritesPage() {
  const { favorites, removeFavorite } = useFavorites();
  const { t, language, getCountryNameByCode } = useLanguage();

  return (
    <div className="favorites-page container page-section">
      <header className="favorites-page__header">
        <div>
          <h1>{t('favorites.title')}</h1>
          {favorites.length > 0 ? (
            <p>
              {language === 'ka'
                ? `თქვენ გაქვთ ${favorites.length} შენახული ქვეყანა`
                : `You have ${favorites.length} saved countries`}
            </p>
          ) : (
            <span className="favorites-page__count">0</span>
          )}
        </div>
      </header>

      {favorites.length === 0 ? (
        <div className="favorites-empty glass-card">
          <div className="favorites-empty__glow" aria-hidden="true" />
          <div className="favorites-empty__icon">
            <Icon name="favorite" />
          </div>
          <h2>{t('favorites.empty')}</h2>
          <p>{t('favorites.emptyHint')}</p>
          <Link to="/explore" className="btn btn--primary btn--lg">
            {t('hero.cta')}
          </Link>
        </div>
      ) : (
        <ul className="favorites-list">
          {favorites.map((item) => (
            <li key={item.cca3} className="favorites-item glass-card">
              <img src={item.flag} alt={getCountryNameByCode(item.cca3, item.name)} className="favorites-item__flag" />
              <div className="favorites-item__info">
                <Link to={`/country/${item.cca3}`} className="favorites-item__name">
                  {getCountryNameByCode(item.cca3, item.name)}
                </Link>
                <span>
                  {regionLabels[language][item.region] ?? item.region}
                </span>
              </div>
              <button
                type="button"
                className="btn btn--ghost btn--sm"
                onClick={() => removeFavorite(item.cca3)}
              >
                {t('favorites.remove')}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default FavoritesPage;
