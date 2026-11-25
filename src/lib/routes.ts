export const ROUTES = {
  LISTING: '/',
  PRODUCT_PATTERN: '/product/:productId',
  TRY_PHOTO: '/try/photo',
  TRY_GENERATING: '/try/generating',
  TRY_RESULT: '/try/result',
  BAG: '/bag',
} as const;

export function productRoute(productId: string): string {
  return `/product/${encodeURIComponent(productId)}`;
}
