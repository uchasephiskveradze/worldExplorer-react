import { useEffect } from 'react';
import { useFavorites } from '../../contexts/FavoritesContext';
import { useLanguage } from '../../contexts/LanguageContext';
import './Toast.scss';

function Toast() {
  const { toast, clearToast } = useFavorites();
  const { t } = useLanguage();

  useEffect(() => {
    if (!toast) return;

    const timer = window.setTimeout(clearToast, 2500);
    return () => window.clearTimeout(timer);
  }, [toast, clearToast]);

  if (!toast) return null;

  const message =
    toast === 'added' ? t('favorites.added') : t('favorites.removed');

  return (
    <div className="toast" role="status">
      {message}
    </div>
  );
}

export default Toast;
