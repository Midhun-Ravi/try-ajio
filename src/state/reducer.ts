import { getProductById } from '../data/products';
import type { AppState, TryOnState } from '../types/models';
import type { AppAction } from './actions';

export const initialTryOnState: TryOnState = {
  photoSource: null,
  consentAcknowledged: false,
  status: 'idle',
  attempt: 0,
};

export const initialAppState: AppState = {
  selectedProductId: null,
  selectedColourId: null,
  selectedSize: null,
  sizeSheetOpen: false,
  sizeError: false,
  tryOn: { ...initialTryOnState },
  demo: {
    simulateFailureNextRun: false,
  },
  bag: [],
};

export function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SELECT_PRODUCT': {
      const product = getProductById(action.productId);
      if (!product) {
        return {
          ...state,
          selectedProductId: null,
          selectedColourId: null,
          selectedSize: null,
          sizeSheetOpen: false,
          sizeError: false,
          tryOn: { ...initialTryOnState },
        };
      }
      return {
        ...state,
        selectedProductId: product.id,
        selectedColourId: product.colourId,
        selectedSize: null,
        sizeSheetOpen: false,
        sizeError: false,
        tryOn: { ...initialTryOnState },
      };
    }

    case 'SELECT_SIZE': {
      const product = getProductById(state.selectedProductId);
      if (!product) {
        return state;
      }
      const sizeOption = product.sizes.find((option) => option.label === action.size);
      if (!sizeOption || !sizeOption.available) {
        return state;
      }
      return {
        ...state,
        selectedSize: action.size,
        sizeError: false,
      };
    }

    case 'OPEN_SIZE_SHEET':
      return {
        ...state,
        sizeSheetOpen: true,
      };

    case 'CLOSE_SIZE_SHEET':
      return {
        ...state,
        sizeSheetOpen: false,
        sizeError: false,
      };

    case 'ADD_TO_BAG_ATTEMPT': {
      const product = getProductById(state.selectedProductId);
      if (!product) {
        return state;
      }
      const selectedOption = state.selectedSize
        ? product.sizes.find((option) => option.label === state.selectedSize && option.available)
        : undefined;

      if (!selectedOption || !state.selectedSize) {
        return {
          ...state,
          sizeError: true,
          sizeSheetOpen: true,
        };
      }

      const colourId = state.selectedColourId ?? product.colourId;
      return {
        ...state,
        sizeSheetOpen: false,
        sizeError: false,
        bag: [
          ...state.bag,
          {
            productId: product.id,
            colourId,
            size: state.selectedSize,
            priceInr: product.priceInr,
            mrpInr: product.mrpInr,
            addedAt: action.timestamp,
          },
        ],
      };
    }

    case 'CHOOSE_PHOTO':
      return {
        ...state,
        tryOn: {
          ...state.tryOn,
          photoSource: action.source,
        },
      };

    case 'SET_CONSENT':
      return {
        ...state,
        tryOn: {
          ...state.tryOn,
          consentAcknowledged: action.acknowledged,
        },
      };

    case 'START_GENERATION':
      return {
        ...state,
        tryOn: {
          ...state.tryOn,
          status: 'processing',
          attempt: state.tryOn.attempt + 1,
        },
      };

    case 'GENERATION_SUCCEEDED':
      return {
        ...state,
        tryOn: {
          ...state.tryOn,
          status: 'success',
        },
      };

    case 'GENERATION_FAILED':
      return {
        ...state,
        tryOn: {
          ...state.tryOn,
          status: 'failed',
        },
        demo: {
          ...state.demo,
          simulateFailureNextRun: false,
        },
      };

    case 'CANCEL_GENERATION':
      return {
        ...state,
        tryOn: {
          ...state.tryOn,
          status: 'idle',
        },
      };

    case 'RESET_TRYON':
      return {
        ...state,
        tryOn: { ...initialTryOnState },
      };

    case 'TOGGLE_SIMULATE_FAILURE':
      return {
        ...state,
        demo: {
          ...state.demo,
          simulateFailureNextRun: !state.demo.simulateFailureNextRun,
        },
      };

    case 'RESET_DEMO':
      return {
        ...initialAppState,
        tryOn: { ...initialTryOnState },
        demo: { simulateFailureNextRun: false },
        bag: [],
      };
  }
}
