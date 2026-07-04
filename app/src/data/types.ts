export interface Product {
  id: string;
  storeId: string;
  name: string;
  category: string;
  price: number;
  unitLabel: string;
  emoji: string;
  description: string;
  nutrition: string;
}

export interface Store {
  id: string;
  name: string;
  logoEmoji: string;
  bannerEmoji: string;
  rating: number;
  etaLabel: string;
  distance: string;
  deliveryFee: number;
  deliveryFeeLabel: string;
  categories: string[];
}
