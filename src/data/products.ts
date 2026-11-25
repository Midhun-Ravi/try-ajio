import gallery01 from '../assets/product/buda-brown-shirt/gallery-01.webp';
import { DEFAULT_TRYON_ASSET_ID, DEMO_PRODUCT_ID } from '../lib/constants';
import type { Product } from '../types/models';
import { BUDA_SHIRT_SIZES } from './sizes';

export const BUDA_BROWN_SHIRT: Product = {
  id: DEMO_PRODUCT_ID,
  brand: 'BUDA JEANS CO',
  name: 'Men Regular Fit Shirt with Spread Collar',
  colourId: 'brown',
  colours: [
    { id: 'brown', label: 'Brown', hex: '#4b3124', interactive: true },
    { id: 'grey', label: 'Grey', hex: '#b6bcc2', interactive: false },
    { id: 'maroon', label: 'Maroon', hex: '#541e27', interactive: false },
    { id: 'navy', label: 'Navy', hex: '#144466', interactive: false },
  ],
  priceInr: 380,
  mrpInr: 999,
  images: [
    {
      id: 'buda-brown-01',
      src: gallery01,
      alt: 'BUDA JEANS CO Men Regular Fit Brown Shirt with Spread Collar',
      width: 810,
      height: 1080,
    },
  ],
  sizes: [...BUDA_SHIRT_SIZES],
  info: [
    { label: 'Fabric', value: 'Cotton' },
    { label: 'Sleeve', value: 'Full-Length' },
    { label: 'Collar', value: 'Spread Collar' },
    { label: 'Fit', value: 'Regular Fit' },
    { label: 'Primary Color', value: 'Brown' },
    { label: 'Package Contains', value: '1 shirt' },
  ],
  ratings: {
    average: 3.3,
    count: 86,
    isDemoData: true,
  },
  tryOnAssetId: DEFAULT_TRYON_ASSET_ID,
};

export const PRODUCTS_BY_ID: Readonly<Record<string, Product>> = {
  [BUDA_BROWN_SHIRT.id]: BUDA_BROWN_SHIRT,
};

export function getProductById(productId: string | null | undefined): Product | null {
  if (!productId) {
    return null;
  }
  return PRODUCTS_BY_ID[productId] ?? null;
}
