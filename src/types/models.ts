export type SizeLabel = 'S' | 'M' | 'L' | 'XL' | 'XXL';

export interface ProductImage {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface ColourOption {
  id: string;
  label: string;
  hex: string;
  interactive: boolean;
  swatchSrc?: string;
}

export interface SizeOption {
  label: SizeLabel;
  available: boolean;
}

export interface ProductInfoRow {
  label: string;
  value: string;
}

export interface RatingDistributionRow {
  stars: 5 | 4 | 3 | 2 | 1;
  percent: number;
}

export interface OpinionMetricRow {
  label: string;
  percent: number;
  highlight?: boolean;
}

export interface RatingsSummary {
  average: number;
  count: number;
  isDemoData: true;
  distribution?: readonly RatingDistributionRow[];
  sizeAndFitOpinion?: readonly OpinionMetricRow[];
  qualityOpinion?: readonly OpinionMetricRow[];
}

export interface Product {
  id: string;
  brand: string;
  name: string;
  colourId: string;
  colours: ColourOption[];
  priceInr: number;
  mrpInr: number;
  offerPriceInr?: number;
  couponCode?: string;
  images: ProductImage[];
  sizes: SizeOption[];
  info: ProductInfoRow[];
  ratings: RatingsSummary;
  tryOnAssetId: string | null;
}

export interface CatalogueItem {
  id: string;
  brand: string;
  name: string;
  priceInr: number;
  mrpInr: number;
  offerPriceInr?: number;
  rating: number;
  ratingCount: number;
  tagLabel?: string;
  image: ProductImage;
  isDemoProduct: boolean;
}

export interface TryOnAsset {
  id: string;
  modelLabel: string;
  before: ProductImage;
  after: ProductImage;
  thumb: ProductImage;
  garmentProductId: string;
}

export type TryOnStatus = 'idle' | 'processing' | 'success' | 'failed' | 'cancelled';

export type PhotoSource = 'sample' | 'upload-simulated';

export interface TryOnState {
  photoSource: PhotoSource | null;
  consentAcknowledged: boolean;
  status: TryOnStatus;
  attempt: number;
}

export interface BagItem {
  id: string;
  productId: string;
  colourId: string;
  size: SizeLabel;
  priceInr: number;
  mrpInr: number;
  quantity: number;
  addedAt: number;
}

export interface DemoControlsState {
  simulateFailureNextRun: boolean;
}

export interface AppState {
  selectedProductId: string | null;
  selectedColourId: string | null;
  selectedSize: SizeLabel | null;
  sizeSheetOpen: boolean;
  sizeError: boolean;
  tryOn: TryOnState;
  demo: DemoControlsState;
  bag: BagItem[];
}
