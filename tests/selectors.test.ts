import { describe, expect, it } from 'vitest';
import { DEMO_PRODUCT_ID } from '../src/lib/constants';
import { initialAppState } from '../src/state/reducer';
import {
  selectActiveProduct,
  selectBagCount,
  selectBagMrpTotalInr,
  selectBagSavingsInr,
  selectBagSubtotalInr,
  selectCanStartTryOn,
  selectCanViewResult,
} from '../src/state/selectors';
import type { AppState } from '../src/types/models';

describe('selectors', () => {
  it('returns null when no product is selected', () => {
    expect(selectActiveProduct(initialAppState)).toBeNull();
    expect(selectCanStartTryOn(initialAppState)).toBe(false);
    expect(selectCanViewResult(initialAppState)).toBe(false);
    expect(selectBagCount(initialAppState)).toBe(0);
    expect(selectBagSubtotalInr(initialAppState)).toBe(0);
    expect(selectBagMrpTotalInr(initialAppState)).toBe(0);
    expect(selectBagSavingsInr(initialAppState)).toBe(0);
  });

  it('validates try-on and result readiness correctly', () => {
    const readyForGen: AppState = {
      ...initialAppState,
      selectedProductId: DEMO_PRODUCT_ID,
      tryOn: {
        photoSource: 'sample',
        consentAcknowledged: true,
        status: 'idle',
        attempt: 0,
      },
    };
    expect(selectActiveProduct(readyForGen)?.id).toBe(DEMO_PRODUCT_ID);
    expect(selectCanStartTryOn(readyForGen)).toBe(true);
    expect(selectCanViewResult(readyForGen)).toBe(false);

    const readyForResult: AppState = {
      ...readyForGen,
      tryOn: { ...readyForGen.tryOn, status: 'success', attempt: 1 },
    };
    expect(selectCanViewResult(readyForResult)).toBe(true);
  });

  it('computes bag item count, MRP total, savings, and subtotal accurately', () => {
    const withBag: AppState = {
      ...initialAppState,
      bag: [
        {
          id: `${DEMO_PRODUCT_ID}__brown__M`,
          productId: DEMO_PRODUCT_ID,
          colourId: 'brown',
          size: 'M',
          priceInr: 380,
          mrpInr: 999,
          quantity: 2,
          addedAt: 1000,
        },
        {
          id: `${DEMO_PRODUCT_ID}__brown__L`,
          productId: DEMO_PRODUCT_ID,
          colourId: 'brown',
          size: 'L',
          priceInr: 380,
          mrpInr: 999,
          quantity: 1,
          addedAt: 2000,
        },
      ],
    };

    expect(selectBagCount(withBag)).toBe(3);
    expect(selectBagSubtotalInr(withBag)).toBe(1140);
    expect(selectBagMrpTotalInr(withBag)).toBe(2997);
    expect(selectBagSavingsInr(withBag)).toBe(1857);
  });
});
