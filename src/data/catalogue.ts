import shirt01 from '../assets/catalogue/shirt-01.webp';
import shirt02 from '../assets/catalogue/shirt-02.webp';
import shirt03 from '../assets/catalogue/shirt-03.webp';
import shirt04 from '../assets/catalogue/shirt-04.webp';
import shirt05 from '../assets/catalogue/shirt-05.webp';
import { DEMO_PRODUCT_ID } from '../lib/constants';
import type { CatalogueItem } from '../types/models';

export const CATALOGUE_ITEMS: readonly CatalogueItem[] = [
  {
    id: DEMO_PRODUCT_ID,
    brand: 'BUDA JEANS CO',
    name: 'Men Regular Fit Shirt with Spread Collar',
    priceInr: 380,
    mrpInr: 999,
    offerPriceInr: 266,
    rating: 3.3,
    ratingCount: 86,
    tagLabel: 'TRY READY',
    image: {
      id: 'catalogue-shirt-01',
      src: shirt01,
      alt: 'BUDA JEANS CO Men Regular Fit Brown Shirt',
      width: 600,
      height: 800,
    },
    isDemoProduct: true,
  },
  {
    id: 'demo-navy-shirt',
    brand: 'DEMO · NORTHLINE',
    name: 'Men Regular Fit Navy Cotton Shirt',
    priceInr: 572,
    mrpInr: 1499,
    rating: 4.1,
    ratingCount: 42,
    tagLabel: 'DEMO ONLY',
    image: {
      id: 'catalogue-shirt-02',
      src: shirt02,
      alt: 'Demo navy blue cotton casual shirt',
      width: 810,
      height: 1080,
    },
    isDemoProduct: false,
  },
  {
    id: 'demo-olive-shirt',
    brand: 'DEMO · VERDANT',
    name: 'Men Olive Green Casual Twill Shirt',
    priceInr: 649,
    mrpInr: 1699,
    rating: 4.0,
    ratingCount: 31,
    tagLabel: 'DEMO ONLY',
    image: {
      id: 'catalogue-shirt-03',
      src: shirt03,
      alt: 'Demo olive green casual twill shirt',
      width: 810,
      height: 1080,
    },
    isDemoProduct: false,
  },
  {
    id: 'demo-white-shirt',
    brand: 'DEMO · LINENCO',
    name: 'Men White Textured Linen Shirt',
    priceInr: 799,
    mrpInr: 1999,
    rating: 4.3,
    ratingCount: 64,
    tagLabel: 'DEMO ONLY',
    image: {
      id: 'catalogue-shirt-04',
      src: shirt04,
      alt: 'Demo white textured linen shirt',
      width: 810,
      height: 1080,
    },
    isDemoProduct: false,
  },
  {
    id: 'demo-striped-shirt',
    brand: 'DEMO · COASTAL',
    name: 'Men Blue Striped Regular Fit Shirt',
    priceInr: 699,
    mrpInr: 1799,
    rating: 3.9,
    ratingCount: 19,
    tagLabel: 'DEMO ONLY',
    image: {
      id: 'catalogue-shirt-05',
      src: shirt05,
      alt: 'Demo blue and white vertical striped shirt',
      width: 810,
      height: 1080,
    },
    isDemoProduct: false,
  },
];
