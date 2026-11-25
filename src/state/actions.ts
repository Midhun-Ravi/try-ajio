import type { PhotoSource, SizeLabel } from '../types/models';

export type AppAction =
  | { type: 'SELECT_PRODUCT'; productId: string }
  | { type: 'SELECT_SIZE'; size: SizeLabel }
  | { type: 'OPEN_SIZE_SHEET' }
  | { type: 'CLOSE_SIZE_SHEET' }
  | { type: 'ADD_TO_BAG_ATTEMPT'; timestamp: number }
  | { type: 'UPDATE_BAG_ITEM_QUANTITY'; itemId: string; delta: 1 | -1 }
  | { type: 'REMOVE_BAG_ITEM'; itemId: string }
  | { type: 'CHOOSE_PHOTO'; source: PhotoSource }
  | { type: 'SET_CONSENT'; acknowledged: boolean }
  | { type: 'START_GENERATION' }
  | { type: 'GENERATION_SUCCEEDED' }
  | { type: 'GENERATION_FAILED' }
  | { type: 'CANCEL_GENERATION' }
  | { type: 'RESET_TRYON' }
  | { type: 'TOGGLE_SIMULATE_FAILURE' }
  | { type: 'RESET_DEMO' };

export const selectProduct = (productId: string): AppAction => ({
  type: 'SELECT_PRODUCT',
  productId,
});

export const selectSize = (size: SizeLabel): AppAction => ({
  type: 'SELECT_SIZE',
  size,
});

export const openSizeSheet = (): AppAction => ({
  type: 'OPEN_SIZE_SHEET',
});

export const closeSizeSheet = (): AppAction => ({
  type: 'CLOSE_SIZE_SHEET',
});

export const addToBagAttempt = (timestamp: number = Date.now()): AppAction => ({
  type: 'ADD_TO_BAG_ATTEMPT',
  timestamp,
});

export const updateBagItemQuantity = (itemId: string, delta: 1 | -1): AppAction => ({
  type: 'UPDATE_BAG_ITEM_QUANTITY',
  itemId,
  delta,
});

export const removeBagItem = (itemId: string): AppAction => ({
  type: 'REMOVE_BAG_ITEM',
  itemId,
});

export const choosePhoto = (source: PhotoSource): AppAction => ({
  type: 'CHOOSE_PHOTO',
  source,
});

export const setConsent = (acknowledged: boolean): AppAction => ({
  type: 'SET_CONSENT',
  acknowledged,
});

export const startGeneration = (): AppAction => ({
  type: 'START_GENERATION',
});

export const generationSucceeded = (): AppAction => ({
  type: 'GENERATION_SUCCEEDED',
});

export const generationFailed = (): AppAction => ({
  type: 'GENERATION_FAILED',
});

export const cancelGeneration = (): AppAction => ({
  type: 'CANCEL_GENERATION',
});

export const resetTryOn = (): AppAction => ({
  type: 'RESET_TRYON',
});

export const toggleSimulateFailure = (): AppAction => ({
  type: 'TOGGLE_SIMULATE_FAILURE',
});

export const resetDemo = (): AppAction => ({
  type: 'RESET_DEMO',
});
