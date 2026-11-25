import shirt01 from '../assets/catalogue/shirt-01.webp';
import { DEMO_PRODUCT_ID } from '../lib/constants';
import type { CatalogueItem } from '../types/models';

export const CATALOGUE_ITEMS: readonly CatalogueItem[] = [
  {
    id: DEMO_PRODUCT_ID,
    brand: 'BUDA JEANS CO',
    name: 'Men Regular Fit Shirt with Spread Collar',
    priceInr: 380,
    mrpInr: 999,
    image: {
      id: 'catalogue-shirt-01',
      src: shirt01,
      alt: 'BUDA JEANS CO Men Regular Fit Brown Shirt',
      width: 600,
      height: 800,
    },
    isDemoProduct: true,
  },
];
