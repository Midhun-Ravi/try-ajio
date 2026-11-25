import { describe, expect, it } from 'vitest';
import { DEMO_PRODUCT_ID } from '../src/lib/constants';
import { initialAppState } from '../src/state/reducer';
import {
  selectActiveProduct,
  selectBagCount,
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
});
