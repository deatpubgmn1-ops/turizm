import { CountryFilterKey, TravelItem } from '../types/travel';
import { uzbekistanAndRegionItems } from './uzbekistanAndRegion';
import { asiaAndIslandsItems } from './asiaAndIslands';
import { europeAndGlobalItems } from './europeAndGlobal';

export const TRAVEL_CATALOG: TravelItem[] = [
  ...uzbekistanAndRegionItems,
  ...asiaAndIslandsItems,
  ...europeAndGlobalItems,
];

export const COUNTRY_FILTERS: CountryFilterKey[] = [
  'Barchasi',
  "O'zbekiston",
  'Turkiya',
  'BAA',
  'Maldiv orollari',
  'Italiya',
  'Fransiya',
  'Yaponiya',
  'Janubiy Koreya',
  'Tailand',
  'Shveytsariya',
  'Boshqa davlatlar',
];

export function getItemBySlug(slug: string): TravelItem | undefined {
  return TRAVEL_CATALOG.find((item) => item.slug === slug);
}

export function getItemById(id: string): TravelItem | undefined {
  return TRAVEL_CATALOG.find((item) => item.id === id);
}

export function getFeaturedItems(): TravelItem[] {
  return TRAVEL_CATALOG.filter((item) => item.featured);
}

export function getCountrySummary(country: Exclude<CountryFilterKey, 'Barchasi'>) {
  const items = TRAVEL_CATALOG.filter((i) => i.countryFilter === country);
  const minPrice = items.reduce((min, item) => Math.min(min, item.priceUzs), Infinity);
  return {
    country,
    count: items.length,
    minPrice: Number.isFinite(minPrice) ? minPrice : 0,
    coverImage: items[0]?.image,
  };
}
