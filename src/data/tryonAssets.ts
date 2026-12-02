import afterMorrowBrown from '../assets/tryon/sample-model-01/after-morrow-brown.webp';
import beforeModel from '../assets/tryon/sample-model-01/before.webp';
import thumbModel from '../assets/tryon/sample-model-01/thumb.webp';
import { DEFAULT_TRYON_ASSET_ID, DEMO_PRODUCT_ID } from '../lib/constants';
import type { TryOnAsset } from '../types/models';

export const SAMPLE_MODEL_TRYON_ASSET: TryOnAsset = {
  id: DEFAULT_TRYON_ASSET_ID,
  modelLabel: 'Sample model',
  before: {
    id: 'sample-model-01-before',
    src: beforeModel,
    alt: 'Sample model wearing a plain white crew-neck t-shirt before virtual try-on',
    width: 810,
    height: 1080,
  },
  after: {
    id: 'sample-model-01-after-morrow-brown',
    src: afterMorrowBrown,
    alt: 'Sample model shown wearing the MORROW WEAVE brown regular fit shirt (simulated result)',
    width: 810,
    height: 1080,
  },
  thumb: {
    id: 'sample-model-01-thumb',
    src: thumbModel,
    alt: 'Thumbnail of sample model for simulated try-on',
    width: 300,
    height: 400,
  },
  garmentProductId: DEMO_PRODUCT_ID,
};

export const TRYON_ASSETS_BY_ID: Readonly<Record<string, TryOnAsset>> = {
  [SAMPLE_MODEL_TRYON_ASSET.id]: SAMPLE_MODEL_TRYON_ASSET,
};
