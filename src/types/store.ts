export type PageRoute =
  | 'home'
  | 'shop'
  | 'therapy'
  | 'recovery'
  | 'accessories'
  | 'virat-kohli'
  | 'learn-more'
  | 'product';

export type TherapyType = 'Percussion' | 'Air compression' | 'Heat' | 'Vibration' | 'Accessories';
export type BrandLine = 'Hypervolt' | 'Normatec' | 'Venom' | 'Vyper' | 'Hypersphere' | 'Hyperice';
export type BodyPart = 'Back' | 'Legs' | 'Shoulders' | 'Arms' | 'Hips' | 'Full Body';

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFeature {
  title: string;
  body: string;
  hasPhoto?: boolean;
  photoVariant?: 'athlete' | 'lineup';
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  brandLine: BrandLine;
  sku: string;
  price: number;
  mrp: number;
  discountPercent: number;
  shortDesc: string;
  therapy: TherapyType;
  categories: string[];
  bodyParts: BodyPart[];
  productType: string;
  isNew?: boolean;
  isFsaEligible?: boolean;
  visualType:
    | 'hypervolt-pro'
    | 'hypervolt-black'
    | 'hypervolt-grey'
    | 'hypervolt-go'
    | 'hypervolt-3-pro'
    | 'normatec-boots'
    | 'normatec-premier'
    | 'normatec-go'
    | 'normatec-hip'
    | 'normatec-arm'
    | 'venom-back'
    | 'venom-shoulder'
    | 'venom-shoulder-left'
    | 'venom-leg'
    | 'venom-go'
    | 'vyper-2'
    | 'vyper-3'
    | 'hypersphere-go'
    | 'battery'
    | 'backpack'
    | 'charger'
    | 'heads'
    | 'refill-pack'
    | 'case';
  highlights: string[];
  inTheBox: string[];
  specs: ProductSpec[];
  weightDimensions: {
    unit: string;
    manufacturer: string;
    countryOfOrigin: string;
  };
  description: string;
  features: ProductFeature[];
  similarIds: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface OrderRecord {
  id: string;
  createdAt: string;
  items: { name: string; quantity: number; price: number }[];
  total: number;
  paymentMethod: string;
  customerName: string;
  city: string;
  status: string;
}
