import gallery01 from '../assets/product/morrow-brown-shirt/gallery-01.webp';
import gallery02 from '../assets/product/morrow-brown-shirt/gallery-02.webp';
import gallery03 from '../assets/product/morrow-brown-shirt/gallery-03.webp';
import { DEFAULT_TRYON_ASSET_ID, DEMO_PRODUCT_ID } from '../lib/constants';
import type { Product } from '../types/models';
import { MORROW_SHIRT_SIZES } from './sizes';

export const MORROW_BROWN_SHIRT: Product = {
  id: DEMO_PRODUCT_ID,
  brand: 'MORROW WEAVE',
  name: 'Men Regular Fit Shirt with Spread Collar',
  colourId: 'brown',
  colours: [
    {
      id: 'brown',
      label: 'Brown',
      hex: '#4b3124',
      interactive: true,
      swatchSrc: gallery01,
    },
    { id: 'grey', label: 'Grey', hex: '#b6bcc2', interactive: false },
    { id: 'maroon', label: 'Maroon', hex: '#541e27', interactive: false },
    { id: 'navy', label: 'Navy', hex: '#144466', interactive: false },
  ],
  priceInr: 380,
  mrpInr: 999,
  offerPriceInr: 266,
  couponCode: 'NEW30',
  images: [
    {
      id: 'morrow-brown-01',
      src: gallery01,
      alt: 'MORROW WEAVE brown regular fit shirt front view on model',
      width: 810,
      height: 1080,
    },
    {
      id: 'morrow-brown-02',
      src: gallery02,
      alt: 'MORROW WEAVE brown regular fit shirt side profile view on model',
      width: 810,
      height: 1080,
    },
    {
      id: 'morrow-brown-03',
      src: gallery03,
      alt: 'MORROW WEAVE brown regular fit shirt rear view on model',
      width: 810,
      height: 1080,
    },
  ],
  sizes: [...MORROW_SHIRT_SIZES],
  info: [
    { label: 'Fabric', value: 'Cotton' },
    { label: 'Mood', value: 'Casual' },
    { label: 'Sleeve', value: 'Full-Length' },
    { label: 'Transparency', value: 'Opaque' },
    { label: 'Primary Color', value: 'Brown' },
    { label: 'Collar', value: 'Spread Collar' },
    { label: 'Fit', value: 'Regular Fit' },
    { label: 'Package Contains', value: '1 shirt' },
  ],
  ratings: {
    average: 3.3,
    count: 86,
    isDemoData: true,
    distribution: [
      { stars: 5, percent: 37 },
      { stars: 4, percent: 12 },
      { stars: 3, percent: 12 },
      { stars: 2, percent: 4 },
      { stars: 1, percent: 32 },
    ],
    sizeAndFitOpinion: [
      { label: 'Perfect', percent: 70, highlight: true },
      { label: 'Loose', percent: 3 },
      { label: 'Tight', percent: 11 },
      { label: 'Too Loose', percent: 3 },
      { label: 'Too Tight', percent: 11 },
    ],
    qualityOpinion: [
      { label: 'Excellent', percent: 26 },
      { label: 'Very Good', percent: 16 },
      { label: 'Average', percent: 20 },
      { label: 'Bad', percent: 6 },
      { label: 'Very Bad', percent: 30, highlight: true },
    ],
  },
  tryOnAssetId: DEFAULT_TRYON_ASSET_ID,
};

export const PRODUCTS_BY_ID: Readonly<Record<string, Product>> = {
  [MORROW_BROWN_SHIRT.id]: MORROW_BROWN_SHIRT,
};

export function getProductById(productId: string | null | undefined): Product | null {
  if (!productId) {
    return null;
  }
  return PRODUCTS_BY_ID[productId] ?? null;
}
