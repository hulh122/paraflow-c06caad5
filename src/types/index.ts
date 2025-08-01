// Labubu App Types
export interface LabubuProduct {
  id: string;
  name: string;
  price: number;
  image: string;
  status: 'available' | 'presale' | 'soldout' | 'limited';
  statusText: string;
  statusColor: string;
}

export interface BlindBoxSeries {
  id: string;
  name: string;
  description: string;
  image: string;
  price: number;
  rareRate?: string;
  rareColor?: string;
}

export interface DrawResult {
  id: string;
  name: string;
  image: string;
  rarity: 'common' | 'rare' | 'special';
}

export interface User {
  id: string;
  name: string;
  email: string;
}