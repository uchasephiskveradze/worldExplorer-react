export type Language = 'ka' | 'en';

export type TranslationKey =
  | 'nav.home'
  | 'nav.explore'
  | 'nav.favorites'
  | 'nav.theme'
  | 'nav.language'
  | 'hero.title'
  | 'hero.subtitle'
  | 'hero.cta'
  | 'hero.stats.countries'
  | 'hero.stats.regions'
  | 'hero.stats.explore'
  | 'home.featured'
  | 'home.recent'
  | 'home.noRecent'
  | 'explore.title'
  | 'explore.search'
  | 'explore.allRegions'
  | 'explore.noResults'
  | 'explore.loading'
  | 'explore.error'
  | 'explore.results'
  | 'country.population'
  | 'country.capital'
  | 'country.region'
  | 'country.subregion'
  | 'country.area'
  | 'country.languages'
  | 'country.currencies'
  | 'country.timezones'
  | 'country.borders'
  | 'country.back'
  | 'country.loading'
  | 'country.error'
  | 'country.viewMap'
  | 'country.openInGoogleMaps'
  | 'favorites.title'
  | 'favorites.empty'
  | 'favorites.emptyHint'
  | 'favorites.remove'
  | 'favorites.added'
  | 'favorites.removed'
  | 'card.viewDetails'
  | 'card.quickView'
  | 'card.addFavorite'
  | 'card.removeFavorite'
  | 'modal.close'
  | 'footer.text'
  | 'notFound.title'
  | 'notFound.back';

const translations: Record<Language, Record<TranslationKey, string>> = {
  ka: {
    'nav.home': 'მთავარი',
    'nav.explore': 'აღმოაჩინე',
    'nav.favorites': 'ფავორიტები',
    'nav.theme': 'თემა',
    'nav.language': 'ენა',
    'hero.title': 'აღმოაჩინე მსოფლიო',
    'hero.subtitle':
      'გაეცანი ქვეყნებს, მათ კულტურას, ენებს და ისტორიას ერთ ადგილას',
    'hero.cta': 'დაიწყე მოგზაურობა',
    'hero.stats.countries': 'ქვეყანა',
    'hero.stats.regions': 'რეგიონი',
    'hero.stats.explore': 'აღმოჩენა',
    'home.featured': 'რჩეული ქვეყნები',
    'home.recent': 'ბოლო ძიებები',
    'home.noRecent': 'ჯერ არ გაქვს ძიების ისტორია',
    'explore.title': 'ქვეყნების კატალოგი',
    'explore.search': 'მოძებნე ქვეყანა...',
    'explore.allRegions': 'ყველა რეგიონი',
    'explore.noResults': 'შედეგი ვერ მოიძებნა',
    'explore.loading': 'იტვირთება...',
    'explore.error': 'მონაცემების ჩატვირთვა ვერ მოხერხდა',
    'explore.results': 'შედეგი',
    'country.population': 'მოსახლეობა',
    'country.capital': 'დედაქალაქი',
    'country.region': 'რეგიონი',
    'country.subregion': 'ქვე-რეგიონი',
    'country.area': 'ფართობი',
    'country.languages': 'ენები',
    'country.currencies': 'ვალუტები',
    'country.timezones': 'დროის სარტყელი',
    'country.borders': 'საზღვრები',
    'country.back': 'უკან',
    'country.loading': 'ქვეყანა იტვირთება...',
    'country.error': 'ქვეყანა ვერ მოიძებნა',
    'country.viewMap': 'რუკაზე ნახვა',
    'country.openInGoogleMaps': 'Google Maps-ში გახსნა',
    'favorites.title': 'ჩემი ფავორიტები',
    'favorites.empty': 'ფავორიტები ცარიელია',
    'favorites.emptyHint': 'დაამატე ქვეყნები გულის ღილაკით',
    'favorites.remove': 'წაშლა',
    'favorites.added': 'ფავორიტებში დაემატა',
    'favorites.removed': 'ფავორიტებიდან წაიშალა',
    'card.viewDetails': 'დეტალები',
    'card.quickView': 'სწრაფი ნახვა',
    'card.addFavorite': 'ფავორიტებში',
    'card.removeFavorite': 'წაშლა',
    'modal.close': 'დახურვა',
    'footer.text': 'World Explorer — React Final Project',
    'notFound.title': 'გვერდი ვერ მოიძებნა',
    'notFound.back': 'მთავარზე დაბრუნება',
  },
  en: {
    'nav.home': 'Home',
    'nav.explore': 'Explore',
    'nav.favorites': 'Favorites',
    'nav.theme': 'Theme',
    'nav.language': 'Language',
    'hero.title': 'Discover the World',
    'hero.subtitle':
      'Explore countries, cultures, languages and history in one place',
    'hero.cta': 'Start Exploring',
    'hero.stats.countries': 'Countries',
    'hero.stats.regions': 'Regions',
    'hero.stats.explore': 'Discovery',
    'home.featured': 'Featured Countries',
    'home.recent': 'Recent Searches',
    'home.noRecent': 'No search history yet',
    'explore.title': 'Country Catalog',
    'explore.search': 'Search for a country...',
    'explore.allRegions': 'All Regions',
    'explore.noResults': 'No results found',
    'explore.loading': 'Loading...',
    'explore.error': 'Failed to load data',
    'explore.results': 'results',
    'country.population': 'Population',
    'country.capital': 'Capital',
    'country.region': 'Region',
    'country.subregion': 'Subregion',
    'country.area': 'Area',
    'country.languages': 'Languages',
    'country.currencies': 'Currencies',
    'country.timezones': 'Timezones',
    'country.borders': 'Borders',
    'country.back': 'Back',
    'country.loading': 'Loading country...',
    'country.error': 'Country not found',
    'country.viewMap': 'View on Map',
    'country.openInGoogleMaps': 'Open in Google Maps',
    'favorites.title': 'My Favorites',
    'favorites.empty': 'No favorites yet',
    'favorites.emptyHint': 'Add countries using the heart button',
    'favorites.remove': 'Remove',
    'favorites.added': 'Added to favorites',
    'favorites.removed': 'Removed from favorites',
    'card.viewDetails': 'Details',
    'card.quickView': 'Quick View',
    'card.addFavorite': 'Add to favorites',
    'card.removeFavorite': 'Remove',
    'modal.close': 'Close',
    'footer.text': 'World Explorer — React Final Project',
    'notFound.title': 'Page not found',
    'notFound.back': 'Back to Home',
  },
};

export function translate(language: Language, key: TranslationKey): string {
  return translations[language][key];
}

export const regionLabels: Record<Language, Record<string, string>> = {
  ka: {
    Africa: 'აფრიკა',
    Americas: 'ამერიკა',
    Asia: 'აზია',
    Europe: 'ევროპა',
    Oceania: 'ოკეანეთი',
    Antarctic: 'ანტარქტიკა',
  },
  en: {
    Africa: 'Africa',
    Americas: 'Americas',
    Asia: 'Asia',
    Europe: 'Europe',
    Oceania: 'Oceania',
    Antarctic: 'Antarctic',
  },
};
