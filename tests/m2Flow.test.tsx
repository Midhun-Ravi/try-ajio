import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { CATALOGUE_ITEMS } from '../src/data/catalogue';
import { COPY } from '../src/data/copy';
import { MORROW_BROWN_SHIRT } from '../src/data/products';
import { AppRoutes } from '../src/router';
import { AppProvider } from '../src/state/AppProvider';
import { initialAppState } from '../src/state/reducer';

function renderFlow(initialRoute = '/') {
  return render(
    <AppProvider initialState={initialAppState}>
      <MemoryRouter initialEntries={[initialRoute]}>
        <AppRoutes />
      </MemoryRouter>
    </AppProvider>,
  );
}

describe('M2 shopping flow: catalogue, PDP, gallery, and TRY entry point', () => {
  it('renders 5 catalogue products, shows demo toast for non-interactive items, and navigates to MORROW PDP', async () => {
    const user = userEvent.setup();
    renderFlow('/');

    for (const item of CATALOGUE_ITEMS) {
      expect(screen.getByText(item.brand)).toBeTruthy();
    }

    const demoCard = screen.getByRole('button', { name: /NORTHLINE/i });
    await user.click(demoCard);
    expect(screen.getByText(COPY.demoToasts.nonInteractiveProduct)).toBeTruthy();
    expect(
      screen.getByRole('heading', { level: 1, name: COPY.screens.listing.heading }),
    ).toBeTruthy();

    const morrowLink = screen.getByRole('link', { name: /MORROW WEAVE/i });
    await user.click(morrowLink);

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: `${MORROW_BROWN_SHIRT.brand} ${MORROW_BROWN_SHIRT.name}`,
      }),
    ).toBeTruthy();
    expect(screen.getByText('₹380')).toBeTruthy();
    expect(screen.getByText('MRP ₹999')).toBeTruthy();
    expect(screen.getByText('62% off')).toBeTruthy();
    expect(screen.getByText('My Product Details')).toBeTruthy();
    expect(screen.getByText('Customer Opinion')).toBeTruthy();
  });

  it('navigates across all 3 gallery images via next/previous controls and dots', async () => {
    const user = userEvent.setup();
    renderFlow(`/product/${MORROW_BROWN_SHIRT.id}`);

    const gallery = screen.getByRole('region', { name: 'Product gallery' });
    const images = within(gallery).getAllByRole('img');
    expect(images).toHaveLength(3);

    const pagination = within(gallery).getByRole('group', { name: 'Product image pagination' });
    const dots = within(pagination).getAllByRole('button');
    expect(dots[0]?.getAttribute('aria-current')).toBe('true');

    const nextBtn = within(gallery).getByRole('button', { name: 'Next product image' });
    await user.click(nextBtn);
    expect(dots[1]?.getAttribute('aria-current')).toBe('true');

    const thirdDot = dots[2];
    if (!thirdDot) {
      throw new Error('Expected third gallery dot');
    }
    await user.click(thirdDot);
    expect(thirdDot.getAttribute('aria-current')).toBe('true');
    expect(nextBtn.hasAttribute('disabled')).toBe(true);

    const prevBtn = within(gallery).getByRole('button', { name: 'Previous product image' });
    await user.click(prevBtn);
    expect(dots[1]?.getAttribute('aria-current')).toBe('true');
  });

  it('navigates from TRY ON ME button to /try/photo while preserving selected product context', async () => {
    const user = userEvent.setup();
    renderFlow('/');

    await user.click(screen.getByRole('link', { name: /MORROW WEAVE/i }));

    const tryOnBtn = screen.getByRole('button', { name: COPY.screens.product.tryOnAriaLabel });
    await user.click(tryOnBtn);

    expect(
      screen.getByRole('heading', { level: 1, name: COPY.screens.photoSelect.heading }),
    ).toBeTruthy();

    const backLink = screen.getByRole('link', { name: COPY.screens.photoSelect.backToProductCta });
    expect(backLink.getAttribute('href')).toBe(`/product/${MORROW_BROWN_SHIRT.id}`);
  });

  it('enforces size selection via SizeSheet before Add To Bag and keeps XXL non-selectable', async () => {
    const user = userEvent.setup();
    renderFlow(`/product/${MORROW_BROWN_SHIRT.id}`);

    const addBtn = screen.getByRole('button', { name: COPY.screens.product.addToBagCta });
    await user.click(addBtn);

    const dialog = screen.getByRole('dialog', { name: COPY.screens.sizeSheet.title });
    expect(within(dialog).getByRole('alert').textContent).toBe(
      COPY.screens.sizeSheet.missingSizePrompt,
    );

    const xxlBtn = within(dialog).getByRole('button', { name: /XXL/i });
    expect(xxlBtn.getAttribute('aria-disabled')).toBe('true');
    await user.click(xxlBtn);
    expect(xxlBtn.getAttribute('aria-pressed')).toBeNull();

    const mBtn = within(dialog).getByRole('button', { name: 'M' });
    await user.click(mBtn);
    expect(mBtn.getAttribute('aria-pressed')).toBe('true');

    await user.click(
      within(dialog).getByRole('button', { name: COPY.screens.sizeSheet.addToBagCta }),
    );
    expect(screen.getByRole('heading', { level: 1, name: COPY.screens.bag.heading })).toBeTruthy();
  });
});
