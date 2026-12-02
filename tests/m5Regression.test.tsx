import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { CompareSlider } from '../src/components/tryon/CompareSlider';
import { COPY } from '../src/data/copy';
import { MORROW_BROWN_SHIRT } from '../src/data/products';
import { SAMPLE_MODEL_TRYON_ASSET } from '../src/data/tryonAssets';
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

describe('M5 regression checks', () => {
  it('completes standard shopping journey without TRY: PDP -> Select Size -> Add To Bag', async () => {
    const user = userEvent.setup();
    renderFlow(`/product/${MORROW_BROWN_SHIRT.id}`);

    const sBtn = screen.getByRole('button', { name: 'S' });
    await user.click(sBtn);
    expect(sBtn.getAttribute('aria-pressed')).toBe('true');

    await user.click(screen.getByRole('button', { name: COPY.screens.product.addToBagCta }));

    expect(screen.getByRole('heading', { level: 1, name: COPY.screens.bag.heading })).toBeTruthy();
    expect(screen.getByText('Size: S')).toBeTruthy();
    expect(screen.getByRole('link', { name: `${COPY.app.bagAriaLabel} (1)` })).toBeTruthy();
  });

  it('resets bag and failure simulation cleanly via Reset demo in AboutSheet', async () => {
    const user = userEvent.setup();
    renderFlow('/bag', {
      ...initialAppState,
      demo: { simulateFailureNextRun: true },
      bag: [
        {
          id: `${MORROW_BROWN_SHIRT.id}__brown__M`,
          productId: MORROW_BROWN_SHIRT.id,
          colourId: 'brown',
          size: 'M',
          priceInr: 380,
          mrpInr: 999,
          quantity: 2,
          addedAt: 1000,
        },
      ],
    });

    expect(screen.getByRole('link', { name: `${COPY.app.bagAriaLabel} (2)` })).toBeTruthy();

    const aboutBtn = screen.getByRole('button', { name: COPY.disclosure.aboutButton });
    await user.click(aboutBtn);

    const dialog = screen.getByRole('dialog', { name: COPY.disclosure.aboutTitle });
    const failureToggle = within(dialog).getByRole<HTMLInputElement>('checkbox', {
      name: COPY.disclosure.simulateFailureToggle,
    });
    expect(failureToggle.checked).toBe(true);

    await user.click(within(dialog).getByRole('button', { name: COPY.disclosure.resetDemoButton }));
    expect(within(dialog).getByText(COPY.disclosure.resetDemoDone)).toBeTruthy();
    expect(failureToggle.checked).toBe(false);

    await user.click(within(dialog).getByRole('button', { name: COPY.disclosure.closeButton }));
    expect(document.activeElement).toBe(aboutBtn);
    expect(screen.getByText(COPY.screens.bag.emptyHeading)).toBeTruthy();
    expect(screen.getByRole('link', { name: `${COPY.app.bagAriaLabel} (0)` })).toBeTruthy();
  });

  it('clamps CompareSlider visual handle inside stage at 0% and 100% without altering clip boundaries', async () => {
    const user = userEvent.setup();
    const { container } = render(
      <CompareSlider
        before={SAMPLE_MODEL_TRYON_ASSET.before}
        after={SAMPLE_MODEL_TRYON_ASSET.after}
      />,
    );

    const handle = container.querySelector<HTMLElement>('.compare-slider__handle');
    const beforeImg = container.querySelector<HTMLImageElement>('.compare-slider__img--before');
    expect(handle).toBeTruthy();
    expect(beforeImg).toBeTruthy();

    await user.click(screen.getByRole('button', { name: COPY.screens.result.afterLabel }));
    expect(handle?.style.left).toBe('22px');
    expect(beforeImg?.style.clipPath).toBe('inset(0 100% 0 0)');

    await user.click(screen.getByRole('button', { name: COPY.screens.result.beforeLabel }));
    expect(handle?.style.left).toBe('calc(100% - 22px)');
    expect(beforeImg?.style.clipPath).toBe('inset(0 0% 0 0)');
  });
});
