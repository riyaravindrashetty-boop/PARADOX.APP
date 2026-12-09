export type ScreenId =
  | 'home'
  | 'shop'
  | 'product'
  | 'pair'
  | 'play'
  | 'club'
  | 'bag'
  | 'journal'
  | 'journal-article'
  | 'our-story'
  | 'classic-florals'
  | 'doxy-chat';

export type ShoeCategory =
  | 'Sneakers'
  | 'Slides'
  | 'Mules'
  | 'Flats'
  | 'Loafers'
  | 'Block Heels';

export interface Product {
  slug: string;
  name: string;
  cat: ShoeCategory;
  price: number;
  label: string;
  bg: string;
  img: string;
  description: string;
  comfortNote: string;
  qualityNote: string;
  designNote: string;
  pairWithSlugs: string[];
}

export interface ClassicFloralProduct {
  slug: string;
  name: string;
  bg: string;
  img: string;
}

export interface JournalArticle {
  slug: string;
  tag: string;
  tagBg: string;
  title: string;
  img?: string;
  isLogoCover?: boolean;
  paragraphs: string[];
}

export interface BagItem {
  productSlug: string;
  size: number;
  qty: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  recommendedProductSlug?: string;
  followUpChips?: string[];
}

export type HiddenSpotId = 'home' | 'pair' | 'journal' | 'florals' | 'play';
