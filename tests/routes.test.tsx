import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { COPY } from '../src/data/copy';
import { MORROW_BROWN_SHIRT } from '../src/data/products';
import { DEMO_PRODUCT_ID } from '../src/lib/constants';
import { AppRoutes } from '../src/router';
import { AppProvider } from '../src/state/AppProvider';
import { initialAppState } from '../src/state/reducer';
import type { AppState } from '../src/types/models';

function renderAtRoute(route: string, initialState: AppState = initialAppState) {
  return render(
    <AppProvider initialState={initialState}>
      <MemoryRouter initialEntries={[route]}>
        <AppRoutes />
      </MemoryRouter>
    </AppProvider>,
  );
}

describe('AppRoutes and route guards', () => {
  it('renders the listing placeholder and persistent disclosure at /', () => {
    renderAtRoute('/');
    expect(
      screen.getByRole('heading', { level: 1, name: COPY.screens.listing.heading }),
    ).toBeTruthy();
    const footer = screen.getByRole('contentinfo');
    expect(within(footer).getByText(COPY.disclosure.persistentLine)).toBeTruthy();
  });

  it('renders product details for the known demo product and NotFound for unknown product ids', () => {
    renderAtRoute(`/product/${DEMO_PRODUCT_ID}`);
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: `${MORROW_BROWN_SHIRT.brand} ${MORROW_BROWN_SHIRT.name}`,
      }),
    ).toBeTruthy();

    renderAtRoute('/product/non-existent-shirt');
    expect(
      screen.getByRole('heading', { level: 1, name: COPY.screens.notFound.heading }),
    ).toBeTruthy();
  });

  it('redirects /try/photo to / when no product is selected', () => {
    renderAtRoute('/try/photo');
    expect(
      screen.getByRole('heading', { level: 1, name: COPY.screens.listing.heading }),
    ).toBeTruthy();
  });

  it('redirects /try/generating to /try/photo when product is selected but photo/consent missing', () => {
    const withProduct: AppState = {
      ...initialAppState,
      selectedProductId: DEMO_PRODUCT_ID,
      selectedColourId: 'brown',
    };
    renderAtRoute('/try/generating', withProduct);
    expect(
      screen.getByRole('heading', { level: 1, name: COPY.screens.photoSelect.heading }),
    ).toBeTruthy();
  });

  it('allows /try/generating when product, photo, and consent are present', () => {
    const ready: AppState = {
      ...initialAppState,
      selectedProductId: DEMO_PRODUCT_ID,
      selectedColourId: 'brown',
      tryOn: {
        photoSource: 'sample',
        consentAcknowledged: true,
        status: 'processing',
        attempt: 1,
      },
    };
    renderAtRoute('/try/generating', ready);
    expect(
      screen.getByRole('heading', { level: 1, name: COPY.screens.generating.heading }),
    ).toBeTruthy();
  });

  it('redirects /try/result to product PDP when status is not success', () => {
    const withProduct: AppState = {
      ...initialAppState,
      selectedProductId: DEMO_PRODUCT_ID,
      selectedColourId: 'brown',
    };
    renderAtRoute('/try/result', withProduct);
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: `${MORROW_BROWN_SHIRT.brand} ${MORROW_BROWN_SHIRT.name}`,
      }),
    ).toBeTruthy();
  });

  it('allows /try/result when status is success', () => {
    const succeeded: AppState = {
      ...initialAppState,
      selectedProductId: DEMO_PRODUCT_ID,
      selectedColourId: 'brown',
      tryOn: {
        photoSource: 'sample',
        consentAcknowledged: true,
        status: 'success',
        attempt: 1,
      },
    };
    renderAtRoute('/try/result', succeeded);
    expect(
      screen.getByRole('heading', { level: 1, name: COPY.screens.result.heading }),
    ).toBeTruthy();
  });

  it('shows empty bag state at /bag and NotFound for unknown routes', () => {
    renderAtRoute('/bag');
    expect(screen.getByText(COPY.screens.bag.emptyHeading)).toBeTruthy();

    renderAtRoute('/some/random/path');
    expect(
      screen.getByRole('heading', { level: 1, name: COPY.screens.notFound.heading }),
    ).toBeTruthy();
  });

  it('opens About & demo controls sheet and toggles failure simulation', async () => {
    const user = userEvent.setup();
    renderAtRoute('/');

    await user.click(screen.getByRole('button', { name: COPY.disclosure.aboutButton }));
    expect(screen.getByText(COPY.disclosure.hypothesisBody)).toBeTruthy();

    const toggle = screen.getByRole<HTMLInputElement>('checkbox', {
      name: COPY.disclosure.simulateFailureToggle,
    });
    expect(toggle.checked).toBe(false);
    await user.click(toggle);
    expect(toggle.checked).toBe(true);
  });
});
