const inrFormatter = new Intl.NumberFormat('en-IN', {
  maximumFractionDigits: 0,
});

export function formatInr(amount: number): string {
  const safeAmount = Number.isFinite(amount) ? Math.max(0, Math.round(amount)) : 0;
  return `₹${inrFormatter.format(safeAmount)}`;
}

export function computeDiscountPercent(mrpInr: number, priceInr: number): number {
  if (!Number.isFinite(mrpInr) || !Number.isFinite(priceInr) || mrpInr <= 0) {
    return 0;
  }
  if (priceInr >= mrpInr) {
    return 0;
  }
  return Math.round(((mrpInr - priceInr) / mrpInr) * 100);
}
