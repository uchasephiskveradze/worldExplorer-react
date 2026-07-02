import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { useLocalStorage } from '../hooks/useStorage';
import type { CountrySummary, FavoriteCountry } from '../types/country';

interface FavoritesContextValue {
  favorites: FavoriteCountry[];
  isFavorite: (cca3: string) => boolean;
  toggleFavorite: (country: CountrySummary) => void;
  removeFavorite: (cca3: string) => void;
  toast: string | null;
  clearToast: () => void;
}

const FavoritesContext = createContext<FavoritesContextValue | null>(null);

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useLocalStorage<FavoriteCountry[]>(
    'world-explorer-favorites',
    [],
  );
  const [toast, setToast] = useState<string | null>(null);

  const isFavorite = useCallback(
    (cca3: string) => favorites.some((item) => item.cca3 === cca3),
    [favorites],
  );

  const clearToast = useCallback(() => setToast(null), []);

  const toggleFavorite = useCallback(
    (country: CountrySummary) => {
      setFavorites((prev) => {
        const exists = prev.some((item) => item.cca3 === country.cca3);
        if (exists) {
          setToast('removed');
          return prev.filter((item) => item.cca3 !== country.cca3);
        }

        setToast('added');
        const next: FavoriteCountry = {
          cca3: country.cca3,
          name: country.name.common,
          flag: country.flags.svg,
          region: country.region,
          addedAt: new Date().toISOString(),
        };
        return [next, ...prev];
      });
    },
    [setFavorites, setToast],
  );

  const removeFavorite = useCallback(
    (cca3: string) => {
      setFavorites((prev) => prev.filter((item) => item.cca3 !== cca3));
      setToast('removed');
    },
    [setFavorites, setToast],
  );

  const value = useMemo(
    () => ({
      favorites,
      isFavorite,
      toggleFavorite,
      removeFavorite,
      toast,
      clearToast,
    }),
    [favorites, isFavorite, toggleFavorite, removeFavorite, toast, clearToast],
  );

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites must be used within FavoritesProvider');
  }
  return context;
}
