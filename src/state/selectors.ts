import { getProductById } from '../data/products';
import type { AppState, Product } from '../types/models';

export function selectActiveProduct(state: AppState): Product | null {
  return getProductById(state.selectedProductId);
}

export function selectCanStartTryOn(state: AppState): boolean {
  return (
    selectActiveProduct(state) !== null &&
    state.tryOn.photoSource !== null &&
    state.tryOn.consentAcknowledged
  );
}

export function selectCanViewResult(state: AppState): boolean {
  return selectActiveProduct(state) !== null && state.tryOn.status === 'success';
}

export function selectBagCount(state: AppState): number {
  return state.bag.reduce((total, item) => total + item.quantity, 0);
}

export function selectBagSubtotalInr(state: AppState): number {
  return state.bag.reduce((total, item) => total + item.priceInr * item.quantity, 0);
}

export function selectBagMrpTotalInr(state: AppState): number {
  return state.bag.reduce((total, item) => total + item.mrpInr * item.quantity, 0);
}

export function selectBagSavingsInr(state: AppState): number {
  return Math.max(0, selectBagMrpTotalInr(state) - selectBagSubtotalInr(state));
}
