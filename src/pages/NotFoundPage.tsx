import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import './NotFoundPage.scss';

function NotFoundPage() {
  const { t } = useLanguage();

  return (
    <div className="not-found-page container">
      <div className="not-found-page__glow" aria-hidden="true" />
      <h1>404</h1>
      <p>{t('notFound.title')}</p>
      <Link to="/" className="btn btn--primary btn--lg">
        {t('notFound.back')}
      </Link>
    </div>
  );
}

export default NotFoundPage;
