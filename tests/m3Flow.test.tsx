import { act, fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { COPY } from '../src/data/copy';
import { MORROW_BROWN_SHIRT } from '../src/data/products';
import { FAILURE_MS, GENERATION_MS } from '../src/lib/constants';
import { AppRoutes } from '../src/router';
import { AppProvider } from '../src/state/AppProvider';
import { initialAppState } from '../src/state/reducer';
import type { AppState } from '../src/types/models';

function renderAt(route: string, initialState: AppState = initialAppState) {
  return render(
    <AppProvider initialState={initialState}>
      <MemoryRouter initialEntries={[route]}>
        <AppRoutes />
      </MemoryRouter>
    </AppProvider>,
  );
}

const productSelectedState: AppState = {
  ...initialAppState,
  selectedProductId: MORROW_BROWN_SHIRT.id,
  selectedColourId: 'brown',
};

describe('M3 virtual try-on journey', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('gates generation on photo option and consent, and simulates upload without file inputs', async () => {
    const user = userEvent.setup();
    renderAt('/try/photo', productSelectedState);

    expect(
      screen.getByRole('heading', { level: 1, name: COPY.screens.photoSelect.heading }),
    ).toBeTruthy();
    expect(document.querySelector('input[type="file"]')).toBeNull();

    const continueBtn = screen.getByRole<HTMLButtonElement>('button', {
      name: COPY.screens.photoSelect.continueCta,
    });
    expect(continueBtn.disabled).toBe(true);
    expect(screen.getByText(COPY.screens.photoSelect.disabledReason)).toBeTruthy();

    const uploadCard = screen.getByRole('radio', {
      name: /Upload my photo/i,
    });
    await user.click(uploadCard);

    expect(screen.getByText(COPY.screens.photoSelect.uploadSheetTitle)).toBeTruthy();
    expect(document.querySelector('input[type="file"]')).toBeNull();

    await user.click(
      screen.getByRole('button', { name: COPY.screens.photoSelect.uploadSheetContinueCta }),
    );
    expect(screen.getByText(COPY.screens.photoSelect.uploadOptionSelectedNote)).toBeTruthy();
    expect(continueBtn.disabled).toBe(true);

    const consentCheckbox = screen.getByRole<HTMLInputElement>('checkbox', {
      name: COPY.screens.photoSelect.consentLabel,
    });
    await user.click(consentCheckbox);
    expect(continueBtn.disabled).toBe(false);

    await user.click(consentCheckbox);
    expect(continueBtn.disabled).toBe(true);
  });

  it('auto-advances after simulated generation duration and clears timer on cancel', () => {
    vi.useFakeTimers();

    renderAt('/try/photo', productSelectedState);

    fireEvent.click(
      screen.getByRole('radio', {
        name: new RegExp(COPY.screens.photoSelect.sampleOptionTitle, 'i'),
      }),
    );
    fireEvent.click(screen.getByRole('checkbox', { name: COPY.screens.photoSelect.consentLabel }));
    fireEvent.click(screen.getByRole('button', { name: COPY.screens.photoSelect.continueCta }));

    expect(
      screen.getByRole('heading', { level: 1, name: COPY.screens.generating.heading }),
    ).toBeTruthy();
    expect(screen.getByText(COPY.screens.generating.subline)).toBeTruthy();

    // Cancel before completion and verify no stale navigation happens later
    fireEvent.click(screen.getByRole('button', { name: COPY.screens.generating.cancelCta }));
    expect(
      screen.getByRole('heading', { level: 1, name: COPY.screens.photoSelect.heading }),
    ).toBeTruthy();

    act(() => {
      vi.advanceTimersByTime(GENERATION_MS + 1000);
    });
    expect(
      screen.getByRole('heading', { level: 1, name: COPY.screens.photoSelect.heading }),
    ).toBeTruthy();

    // Start again and let it complete
    fireEvent.click(screen.getByRole('button', { name: COPY.screens.photoSelect.continueCta }));
    act(() => {
      vi.advanceTimersByTime(GENERATION_MS);
    });

    expect(
      screen.getByRole('heading', { level: 1, name: COPY.screens.result.heading }),
    ).toBeTruthy();
  });

  it('supports simulated failure via Demo Controls and succeeds on Retry', () => {
    vi.useFakeTimers();

    renderAt('/try/photo', {
      ...productSelectedState,
      demo: { simulateFailureNextRun: true },
    });

    fireEvent.click(
      screen.getByRole('radio', {
        name: new RegExp(COPY.screens.photoSelect.sampleOptionTitle, 'i'),
      }),
    );
    fireEvent.click(screen.getByRole('checkbox', { name: COPY.screens.photoSelect.consentLabel }));
    fireEvent.click(screen.getByRole('button', { name: COPY.screens.photoSelect.continueCta }));

    act(() => {
      vi.advanceTimersByTime(FAILURE_MS);
    });

    expect(
      screen.getByRole('heading', { level: 1, name: COPY.screens.generating.failureHeading }),
    ).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: COPY.screens.generating.retryCta }));
    expect(
      screen.getByRole('heading', { level: 1, name: COPY.screens.generating.heading }),
    ).toBeTruthy();

    act(() => {
      vi.advanceTimersByTime(GENERATION_MS);
    });

    expect(
      screen.getByRole('heading', { level: 1, name: COPY.screens.result.heading }),
    ).toBeTruthy();
  });

  it('operates before/after comparison slider and returns to size selection preserving selected size', async () => {
    const user = userEvent.setup();
    renderAt('/try/result', {
      ...productSelectedState,
      selectedSize: 'M',
      tryOn: {
        photoSource: 'sample',
        consentAcknowledged: true,
        status: 'success',
        attempt: 1,
      },
    });

    expect(screen.getByText(COPY.screens.result.simulatedBadge)).toBeTruthy();
    expect(screen.getByText(COPY.screens.result.fitDisclaimer)).toBeTruthy();

    const range = screen.getByRole<HTMLInputElement>('slider', {
      name: COPY.screens.result.sliderAriaLabel,
    });
    expect(range.value).toBe('50');
    expect(range.getAttribute('aria-valuetext')).toBe('Showing 50% before and 50% after');

    await user.click(screen.getByRole('button', { name: COPY.screens.result.afterLabel }));
    expect(range.value).toBe('0');
    expect(range.getAttribute('aria-valuetext')).toBe('Showing 0% before and 100% after');

    await user.click(screen.getByRole('button', { name: COPY.screens.result.beforeLabel }));
    expect(range.value).toBe('100');

    fireEvent.keyDown(range, { key: 'Home' });
    expect(range.value).toBe('0');

    fireEvent.keyDown(range, { key: 'End' });
    expect(range.value).toBe('100');

    await user.click(screen.getByRole('button', { name: COPY.screens.result.selectSizeCta }));

    const dialog = screen.getByRole('dialog', { name: COPY.screens.sizeSheet.title });
    const mBtn = within(dialog).getByRole('button', { name: 'M' });
    expect(mBtn.getAttribute('aria-pressed')).toBe('true');

    await user.click(
      within(dialog).getByRole('button', { name: COPY.screens.sizeSheet.cancelCta }),
    );
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(
      screen.getByRole('heading', { level: 1, name: COPY.screens.result.heading }),
    ).toBeTruthy();
  });

  it('resets try-on when choosing another photo from result while preserving product context', async () => {
    const user = userEvent.setup();
    renderAt('/try/result', {
      ...productSelectedState,
      tryOn: {
        photoSource: 'sample',
        consentAcknowledged: true,
        status: 'success',
        attempt: 1,
      },
    });

    await user.click(screen.getByRole('button', { name: COPY.screens.result.chooseAnotherCta }));
    expect(
      screen.getByRole('heading', { level: 1, name: COPY.screens.photoSelect.heading }),
    ).toBeTruthy();
    expect(screen.getByText(MORROW_BROWN_SHIRT.brand)).toBeTruthy();
  });
});
