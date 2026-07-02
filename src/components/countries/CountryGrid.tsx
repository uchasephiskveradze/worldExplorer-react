import type { CountrySummary } from '../../types/country';
import CountryCard from './CountryCard';

interface CountryGridProps {
  countries: CountrySummary[];
  onQuickView?: (country: CountrySummary) => void;
  variant?: 'home' | 'explore';
}

function CountryGrid({
  countries,
  onQuickView,
  variant = 'explore',
}: CountryGridProps) {
  return (
    <div className="country-grid">
      {countries.map((country) => (
        <CountryCard
          key={country.cca3}
          country={country}
          onQuickView={onQuickView}
          variant={variant}
        />
      ))}
    </div>
  );
}

export default CountryGrid;
