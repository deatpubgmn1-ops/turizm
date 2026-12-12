export type CatalogType = 'destination' | 'hotel' | 'tour';

export type CountryFilterKey =
  | 'Barchasi'
  | "O'zbekiston"
  | 'Turkiya'
  | 'BAA'
  | 'Maldiv orollari'
  | 'Italiya'
  | 'Fransiya'
  | 'Yaponiya'
  | 'Janubiy Koreya'
  | 'Tailand'
  | 'Shveytsariya'
  | 'Boshqa davlatlar';

export type ImageFocus = 'center' | 'left' | 'right' | 'top' | 'bottom';

export interface TravelInfo {
  bestSeason: string;
  visa: string;
  currency: string;
  flightTime: string;
  climate: string;
  recommendedStay: string;
}

export interface TravelItem {
  id: string;
  slug: string;
  title: string;
  type: CatalogType;
  country: string;
  countryFilter: Exclude<CountryFilterKey, 'Barchasi'>;
  city: string;
  priceUzs: number;
  priceUnit: 'kishi boshiga' | 'kecha uchun' | 'paket uchun';
  duration: string;
  rating: number;
  image: string;
  imageFocus: ImageFocus;
  shortDescription: string;
  description: string;
  attractions: string[];
  highlights: string[];
  travelInfo: TravelInfo;
  featured?: boolean;
  hotelStars?: number;
}

export interface GuestSelection {
  adults: number;
  children: number;
}

export interface SearchFilters {
  query: string;
  country: CountryFilterKey;
  type: 'all' | CatalogType;
  checkIn: string;
  checkOut: string;
  guests: GuestSelection;
  sortBy: 'recommended' | 'price-asc' | 'price-desc' | 'rating';
  onlyFavorites: boolean;
}

export interface DemoBooking {
  id: string;
  itemId: string;
  itemTitle: string;
  itemType: CatalogType;
  country: string;
  city: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  adults: number;
  children: number;
  tier: 'Standart' | 'Komfort' | 'Lyuks';
  fullName: string;
  phone: string;
  email: string;
  notes: string;
  totalUzs: number;
  createdAt: string;
  isDemo: true;
}
