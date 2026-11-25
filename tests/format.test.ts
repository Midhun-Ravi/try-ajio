import { describe, expect, it } from 'vitest';
import { computeDiscountPercent, formatInr } from '../src/lib/format';

describe('format utilities', () => {
  it('formats INR amounts without decimals', () => {
    expect(formatInr(380)).toBe('₹380');
    expect(formatInr(999)).toBe('₹999');
    expect(formatInr(1299)).toBe('₹1,299');
    expect(formatInr(-50)).toBe('₹0');
  });

  it('computes discount percentage accurately', () => {
    expect(computeDiscountPercent(999, 380)).toBe(62);
    expect(computeDiscountPercent(2599, 572)).toBe(78);
    expect(computeDiscountPercent(1000, 1000)).toBe(0);
    expect(computeDiscountPercent(0, 380)).toBe(0);
  });
});
