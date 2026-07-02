import { useLanguage } from '../../contexts/LanguageContext';
import Icon from '../common/Icon';
import './Footer.scss';

function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <div className="footer__logo">
            <Icon name="public" filled />
            <span>World Explorer</span>
          </div>
          <p className="footer__desc">{t('footer.text')}</p>
        </div>

        <div className="footer__meta">
          <a
            href="https://github.com/mledoze/countries"
            target="_blank"
            rel="noreferrer"
          >
            Data: world-countries + CountriesNow
          </a>
          <p className="footer__copy">© 2026</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
