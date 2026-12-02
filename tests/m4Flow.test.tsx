import { act, fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { COPY } from '../src/data/copy';
import { MORROW_BROWN_SHIRT } from '../src/data/products';
import { GENERATION_MS } from '../src/lib/constants';
import { AppRoutes } from '../src/router';
import { AppProvider } from '../src/state/AppProvider';
import { initialAppState } from '../src/state/reducer';
import type { AppState } from '../src/types/models';

function renderFlow(initialRoute = '/', initialState: AppState = initialAppState) {
  return render(
    <AppProvider initialState={initialState}>
      <MemoryRouter initialEntries={[initialRoute]}>
        <AppRoutes />
      </MemoryRouter>
    </AppProvider>,
  );
}

const resultReadyState: AppState = {
  ...initialAppState,
  selectedProductId: MORROW_BROWN_SHIRT.id,
  selectedColourId: 'brown',
  tryOn: {
    photoSource: 'sample',
    consentAcknowledged: true,
    status: 'success',
    attempt: 1,
  },
};

describe('M4 size selection sheet and shopping bag', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('opens SizeSheet from TRY result, preserves size, rejects XXL, and restores focus on dismiss', async () => {
    const user = userEvent.setup();
    renderFlow('/try/result', { ...resultReadyState, selectedSize: 'L' });

    const selectSizeBtn = screen.getByRole('button', { name: COPY.screens.result.selectSizeCta });
    await user.click(selectSizeBtn);

    const dialog = screen.getByRole('dialog', { name: COPY.screens.sizeSheet.title });
    expect(within(dialog).getByText(MORROW_BROWN_SHIRT.brand)).toBeTruthy();
    expect(within(dialog).getByText('₹380')).toBeTruthy();
    expect(within(dialog).getByText(COPY.screens.sizeSheet.helperNote)).toBeTruthy();
    expect(within(dialog).queryByText(/recommended/i)).toBeNull();

    const lBtn = within(dialog).getByRole('button', { name: 'L' });
    expect(lBtn.getAttribute('aria-pressed')).toBe('true');

    const xxlBtn = within(dialog).getByRole('button', { name: /XXL/i });
    expect(xxlBtn.getAttribute('aria-disabled')).toBe('true');
    await user.click(xxlBtn);
    expect(lBtn.getAttribute('aria-pressed')).toBe('true');

    // Dismiss via Escape restores focus to originating button on Result screen
    fireEvent.keyDown(dialog, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(document.activeElement).toBe(selectSizeBtn);
  });

  it('requires valid size in SizeSheet when opened from PDP Add To Bag and adds item to Bag', async () => {
    const user = userEvent.setup();
    renderFlow(`/product/${MORROW_BROWN_SHIRT.id}`);

    const pdpAddBtn = screen.getByRole('button', { name: COPY.screens.product.addToBagCta });
    await user.click(pdpAddBtn);

    const dialog = screen.getByRole('dialog', { name: COPY.screens.sizeSheet.title });
    const sheetAddBtn = within(dialog).getByRole<HTMLButtonElement>('button', {
      name: COPY.screens.sizeSheet.addToBagCta,
    });
    expect(sheetAddBtn.disabled).toBe(true);
    expect(within(dialog).getByRole('alert').textContent).toBe(
      COPY.screens.sizeSheet.missingSizePrompt,
    );

    await user.click(within(dialog).getByRole('button', { name: 'M' }));
    expect(sheetAddBtn.disabled).toBe(false);

    await user.click(sheetAddBtn);

    expect(screen.getByRole('heading', { level: 1, name: COPY.screens.bag.heading })).toBeTruthy();
    expect(screen.getByText(COPY.screens.bag.addedBanner)).toBeTruthy();
    expect(screen.getByText('Colour: Brown')).toBeTruthy();
    expect(screen.getByText('Size: M')).toBeTruthy();
    expect(screen.getByRole('link', { name: `${COPY.app.bagAriaLabel} (1)` })).toBeTruthy();
  });

  it('supports quantity adjustments, subtotal calculations, item removal, and empty bag state', async () => {
    const user = userEvent.setup();
    renderFlow('/bag', {
      ...initialAppState,
      bag: [
        {
          id: `${MORROW_BROWN_SHIRT.id}__brown__M`,
          productId: MORROW_BROWN_SHIRT.id,
          colourId: 'brown',
          size: 'M',
          priceInr: 380,
          mrpInr: 999,
          quantity: 1,
          addedAt: 1000,
        },
      ],
    });

    const incBtn = screen.getByRole('button', { name: /Increase quantity for size M/i });
    const decBtn = screen.getByRole<HTMLButtonElement>('button', {
      name: /Decrease quantity for size M/i,
    });

    expect(decBtn.disabled).toBe(true);
    expect(screen.getAllByText('₹380').length).toBeGreaterThanOrEqual(2);

    await user.click(incBtn);
    expect(decBtn.disabled).toBe(false);
    expect(screen.getByRole('link', { name: `${COPY.app.bagAriaLabel} (2)` })).toBeTruthy();

    const summary = screen.getByRole('region', {
      name: new RegExp(COPY.screens.bag.summaryHeading.replace(/[()]/g, '\\$&')),
    });
    expect(within(summary).getByText('₹760')).toBeTruthy();
    expect(within(summary).getByText('₹1,998')).toBeTruthy();
    expect(within(summary).getByText('-₹1,238')).toBeTruthy();

    await user.click(decBtn);
    expect(screen.getByRole('link', { name: `${COPY.app.bagAriaLabel} (1)` })).toBeTruthy();

    await user.click(screen.getByRole('button', { name: /Remove/i }));
    expect(screen.getByText(COPY.screens.bag.emptyHeading)).toBeTruthy();
    expect(screen.getByRole('link', { name: `${COPY.app.bagAriaLabel} (0)` })).toBeTruthy();
  });

  it('completes the full catalogue -> PDP -> TRY -> SizeSheet -> Bag -> Continue Shopping journey', () => {
    vi.useFakeTimers();
    renderFlow('/');

    fireEvent.click(screen.getByRole('link', { name: /MORROW WEAVE/i }));
    fireEvent.click(screen.getByRole('button', { name: COPY.screens.product.tryOnAriaLabel }));

    fireEvent.click(
      screen.getByRole('radio', {
        name: new RegExp(COPY.screens.photoSelect.sampleOptionTitle, 'i'),
      }),
    );
    fireEvent.click(screen.getByRole('checkbox', { name: COPY.screens.photoSelect.consentLabel }));
    fireEvent.click(screen.getByRole('button', { name: COPY.screens.photoSelect.continueCta }));

    act(() => {
      vi.advanceTimersByTime(GENERATION_MS);
    });

    expect(
      screen.getByRole('heading', { level: 1, name: COPY.screens.result.heading }),
    ).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: COPY.screens.result.selectSizeCta }));

    const dialog = screen.getByRole('dialog', { name: COPY.screens.sizeSheet.title });
    fireEvent.click(within(dialog).getByRole('button', { name: 'XL' }));
    fireEvent.click(
      within(dialog).getByRole('button', { name: COPY.screens.sizeSheet.addToBagCta }),
    );

    expect(screen.getByRole('heading', { level: 1, name: COPY.screens.bag.heading })).toBeTruthy();
    expect(screen.getByText('Size: XL')).toBeTruthy();
    expect(screen.getByRole('link', { name: `${COPY.app.bagAriaLabel} (1)` })).toBeTruthy();

    fireEvent.click(screen.getByRole('link', { name: COPY.screens.bag.continueShoppingCta }));
    expect(
      screen.getByRole('heading', { level: 1, name: COPY.screens.listing.heading }),
    ).toBeTruthy();
    expect(screen.getByRole('link', { name: `${COPY.app.bagAriaLabel} (1)` })).toBeTruthy();
  });
});
