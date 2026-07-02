import { NavLink } from 'react-router-dom';
import { useTheme } from '../../contexts/ThemeContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { useFavorites } from '../../contexts/FavoritesContext';
import Icon from '../common/Icon';
import './Header.scss';

function Header() {
  const { toggleTheme, isDark } = useTheme();
  const { language, toggleLanguage, t } = useLanguage();
  const { favorites } = useFavorites();

  return (
    <header className="header">
      <div className="header__bar">
        <div className="container header__top">
          <NavLink to="/" className="header__logo">
            <Icon name="public" filled className="header__logo-icon" />
            <span className="header__logo-text">World Explorer</span>
          </NavLink>

          <div className="header__actions">
          <button
            type="button"
            className="header__lang-btn"
            onClick={toggleLanguage}
            aria-label={t('nav.language')}
          >
            {language.toUpperCase()}
          </button>
          <button
            type="button"
            className="header__action-btn"
            onClick={toggleTheme}
            aria-label={t('nav.theme')}
          >
            <Icon name={isDark ? 'light_mode' : 'dark_mode'} />
          </button>
        </div>
      </div>
      </div>

      <nav className="header__nav" aria-label="Main navigation">
        <NavLink to="/" end className="header__link">
          <Icon name="home" className="header__link-icon" />
          <span>{t('nav.home')}</span>
        </NavLink>
        <NavLink to="/explore" className="header__link">
          <Icon name="travel_explore" className="header__link-icon" />
          <span>{t('nav.explore')}</span>
        </NavLink>
        <NavLink to="/favorites" className="header__link">
          <Icon name="favorite" className="header__link-icon" />
          <span>{t('nav.favorites')}</span>
          {favorites.length > 0 && (
            <span className="header__badge">{favorites.length}</span>
          )}
        </NavLink>
      </nav>
    </header>
  );
}

export default Header;
