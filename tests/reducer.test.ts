import { describe, expect, it } from 'vitest';
import { DEMO_PRODUCT_ID } from '../src/lib/constants';
import {
  addToBagAttempt,
  cancelGeneration,
  choosePhoto,
  closeSizeSheet,
  generationFailed,
  generationSucceeded,
  openSizeSheet,
  removeBagItem,
  resetDemo,
  resetTryOn,
  selectProduct,
  selectSize,
  setConsent,
  startGeneration,
  toggleSimulateFailure,
  updateBagItemQuantity,
} from '../src/state/actions';
import { appReducer, createBagItemId, initialAppState } from '../src/state/reducer';

describe('appReducer', () => {
  it('selects a valid product and resets size and try-on state', () => {
    const withSize = {
      ...initialAppState,
      selectedSize: 'M' as const,
      tryOn: {
        photoSource: 'sample' as const,
        consentAcknowledged: true,
        status: 'success' as const,
        attempt: 2,
      },
    };

    const next = appReducer(withSize, selectProduct(DEMO_PRODUCT_ID));
    expect(next.selectedProductId).toBe(DEMO_PRODUCT_ID);
    expect(next.selectedColourId).toBe('brown');
    expect(next.selectedSize).toBeNull();
    expect(next.tryOn.status).toBe('idle');
    expect(next.tryOn.photoSource).toBeNull();
    expect(next.tryOn.consentAcknowledged).toBe(false);
  });

  it('accepts available sizes and rejects unavailable sizes (XXL)', () => {
    const selected = appReducer(initialAppState, selectProduct(DEMO_PRODUCT_ID));

    const valid = appReducer(selected, selectSize('L'));
    expect(valid.selectedSize).toBe('L');

    const unavailable = appReducer(valid, selectSize('XXL'));
    expect(unavailable.selectedSize).toBe('L');
  });

  it('never derives or mutates selectedSize from any try-on action', () => {
    let state = appReducer(initialAppState, selectProduct(DEMO_PRODUCT_ID));
    expect(state.selectedSize).toBeNull();

    state = appReducer(state, choosePhoto('sample'));
    expect(state.selectedSize).toBeNull();

    state = appReducer(state, setConsent(true));
    expect(state.selectedSize).toBeNull();

    state = appReducer(state, startGeneration());
    expect(state.selectedSize).toBeNull();

    state = appReducer(state, generationSucceeded());
    expect(state.selectedSize).toBeNull();

    state = appReducer(state, generationFailed());
    expect(state.selectedSize).toBeNull();

    state = appReducer(state, cancelGeneration());
    expect(state.selectedSize).toBeNull();

    state = appReducer(state, resetTryOn());
    expect(state.selectedSize).toBeNull();
  });

  it('opens size sheet with error when adding to bag without a size', () => {
    const selected = appReducer(initialAppState, selectProduct(DEMO_PRODUCT_ID));
    const next = appReducer(selected, addToBagAttempt(1000));

    expect(next.sizeError).toBe(true);
    expect(next.sizeSheetOpen).toBe(true);
    expect(next.bag).toHaveLength(0);
  });

  it('adds item to bag with quantity 1 when an available size is selected', () => {
    let state = appReducer(initialAppState, selectProduct(DEMO_PRODUCT_ID));
    state = appReducer(state, openSizeSheet());
    state = appReducer(state, selectSize('M'));
    state = appReducer(state, addToBagAttempt(1700000000000));

    expect(state.sizeSheetOpen).toBe(false);
    expect(state.sizeError).toBe(false);
    expect(state.bag).toEqual([
      {
        id: createBagItemId(DEMO_PRODUCT_ID, 'brown', 'M'),
        productId: DEMO_PRODUCT_ID,
        colourId: 'brown',
        size: 'M',
        priceInr: 380,
        mrpInr: 999,
        quantity: 1,
        addedAt: 1700000000000,
      },
    ]);
  });

  it('blocks accidental rapid double-taps while incrementing quantity on intentional re-add', () => {
    let state = appReducer(initialAppState, selectProduct(DEMO_PRODUCT_ID));
    state = appReducer(state, selectSize('M'));
    state = appReducer(state, addToBagAttempt(10000));
    expect(state.bag[0]?.quantity).toBe(1);

    // Rapid tap 200ms later is ignored
    state = appReducer(state, addToBagAttempt(10200));
    expect(state.bag).toHaveLength(1);
    expect(state.bag[0]?.quantity).toBe(1);

    // Intentional re-add 1000ms later increments quantity
    state = appReducer(state, addToBagAttempt(11000));
    expect(state.bag).toHaveLength(1);
    expect(state.bag[0]?.quantity).toBe(2);

    // Different size creates a separate bag item
    state = appReducer(state, selectSize('L'));
    state = appReducer(state, addToBagAttempt(11100));
    expect(state.bag).toHaveLength(2);
    expect(state.bag[1]?.size).toBe('L');
    expect(state.bag[1]?.quantity).toBe(1);
  });

  it('updates bag item quantity with bounds [1..10] and removes items', () => {
    let state = appReducer(initialAppState, selectProduct(DEMO_PRODUCT_ID));
    state = appReducer(state, selectSize('S'));
    state = appReducer(state, addToBagAttempt(1000));

    const itemId = createBagItemId(DEMO_PRODUCT_ID, 'brown', 'S');
    state = appReducer(state, updateBagItemQuantity(itemId, 1));
    expect(state.bag[0]?.quantity).toBe(2);

    state = appReducer(state, updateBagItemQuantity(itemId, -1));
    expect(state.bag[0]?.quantity).toBe(1);

    // Cannot decrement below 1
    state = appReducer(state, updateBagItemQuantity(itemId, -1));
    expect(state.bag[0]?.quantity).toBe(1);

    state = appReducer(state, removeBagItem(itemId));
    expect(state.bag).toHaveLength(0);
  });

  it('clears sizeError when closing the size sheet', () => {
    let state = appReducer(initialAppState, selectProduct(DEMO_PRODUCT_ID));
    state = appReducer(state, addToBagAttempt(1000));
    expect(state.sizeError).toBe(true);

    state = appReducer(state, closeSizeSheet());
    expect(state.sizeSheetOpen).toBe(false);
    expect(state.sizeError).toBe(false);
  });

  it('consumes simulateFailureNextRun on generation failure and preserves consent on cancel', () => {
    let state = appReducer(initialAppState, selectProduct(DEMO_PRODUCT_ID));
    state = appReducer(state, choosePhoto('upload-simulated'));
    state = appReducer(state, setConsent(true));
    state = appReducer(state, toggleSimulateFailure());
    expect(state.demo.simulateFailureNextRun).toBe(true);

    state = appReducer(state, startGeneration());
    expect(state.tryOn.status).toBe('processing');
    expect(state.tryOn.attempt).toBe(1);

    state = appReducer(state, generationFailed());
    expect(state.tryOn.status).toBe('failed');
    expect(state.demo.simulateFailureNextRun).toBe(false);

    state = appReducer(state, startGeneration());
    state = appReducer(state, cancelGeneration());
    expect(state.tryOn.status).toBe('idle');
    expect(state.tryOn.photoSource).toBe('upload-simulated');
    expect(state.tryOn.consentAcknowledged).toBe(true);
  });

  it('resets everything on RESET_DEMO', () => {
    let state = appReducer(initialAppState, selectProduct(DEMO_PRODUCT_ID));
    state = appReducer(state, selectSize('S'));
    state = appReducer(state, addToBagAttempt(1000));
    state = appReducer(state, toggleSimulateFailure());

    const reset = appReducer(state, resetDemo());
    expect(reset).toEqual(initialAppState);
  });
});
