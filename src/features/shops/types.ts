export type ShopCategory = 'Clothing' | 'Food' | 'Electronics' | 'Household';

export interface Product {
  id: string;
  name: string;
  pricePkr: number;
  unit?: string;
  description: string;
  inStock: boolean;
  isFeatured?: boolean;
  materialOrSpec?: string;
}

export interface Review {
  id: string;
  author: string;
  neighborhood: string;
  rating: number;
  date: string;
  comment: string;
}

export interface DayHours {
  day:
    | 'Monday'
    | 'Tuesday'
    | 'Wednesday'
    | 'Thursday'
    | 'Friday'
    | 'Saturday'
    | 'Sunday';
  open: string;
  close: string;
  isClosed?: boolean;
  note?: string;
}

export interface MapCoordinates {
  /** Normalized SVG X coordinate (0-600) on the Dera Ghazi Khan city grid */
  x: number;
  /** Normalized SVG Y coordinate (0-360) on the Dera Ghazi Khan city grid */
  y: number;
  landmark: string;
  latLabel: string;
  lngLabel: string;
}

export interface Shop {
  id: string;
  name: string;
  category: ShopCategory;
  neighborhood: string;
  tagline: string;
  description: string;
  establishedYear: number;
  rating: number;
  reviewCount: number;
  phone: string;
  address: string;
  directionsHint: string;
  imageUrl?: string;
  accentTone: 'teal' | 'slate' | 'amber' | 'stone';
  featured: boolean;
  coordinates: MapCoordinates;
  hours: DayHours[];
  products: Product[];
  reviews: Review[];
}

export interface MatchedShopResult {
  shop: Shop;
  matchedProducts: Product[];
  matchedByShopFields: boolean;
}
