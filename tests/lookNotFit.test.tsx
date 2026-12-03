import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { COPY } from '../src/data/copy';
import { MORROW_BROWN_SHIRT } from '../src/data/products';
import { AppRoutes } from '../src/router';
import { AppProvider } from '../src/state/AppProvider';
import { initialAppState } from '../src/state/reducer';
import type { AppState } from '../src/types/models';

// v1.1 "See the look, not the fit": a 4-person test found testers read the
// try-on preview as a fit guarantee. These tests lock in the messaging that
// the preview shows appearance only and that size is chosen separately.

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

function renderAt(route: string, state: AppState) {
  return render(
    <AppProvider initialState={state}>
      <MemoryRouter initialEntries={[route]}>
        <AppRoutes />
      </MemoryRouter>
    </AppProvider>,
  );
}

describe('v1.1 See the look, not the fit', () => {
  it('shows a "look, not fit" notice on the result screen before the comparison slider', () => {
    renderAt('/try/result', resultReadyState);

    const notice = screen.getByRole('complementary', {
      name: COPY.screens.result.lookNotFitHeading,
    });
    expect(within(notice).getByText(COPY.screens.result.lookNotFitBody)).toBeTruthy();

    const slider = screen.getByRole('slider', { name: COPY.screens.result.sliderAriaLabel });
    // Notice must come before the slider in reading order.
    expect(notice.compareDocumentPosition(slider) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it('ties fit guidance to the Select Size button and never recommends a size', () => {
    renderAt('/try/result', resultReadyState);

    const selectSize = screen.getByRole('button', { name: COPY.screens.result.selectSizeCta });
    const guidanceId = selectSize.getAttribute('aria-describedby');
    expect(guidanceId).toBeTruthy();
    expect(document.getElementById(guidanceId ?? '')?.textContent).toBe(
      COPY.screens.result.fitGuidance,
    );
    expect(screen.queryByText(/recommended size|your size is|fits you|perfect fit/i)).toBeNull();
  });

  it('repeats the message in the size sheet opened from the result', async () => {
    const user = userEvent.setup();
    renderAt('/try/result', resultReadyState);

    await user.click(screen.getByRole('button', { name: COPY.screens.result.selectSizeCta }));
    const dialog = screen.getByRole('dialog', { name: COPY.screens.sizeSheet.title });
    expect(within(dialog).getByText(COPY.screens.sizeSheet.helperNote)).toBeTruthy();
    expect(COPY.screens.sizeSheet.helperNote).toMatch(/look, not the fit/i);
  });

  it('sets the expectation on the photo screen before the try-on starts', () => {
    renderAt('/try/photo', { ...initialAppState, selectedProductId: MORROW_BROWN_SHIRT.id });
    expect(screen.getByText(COPY.screens.photoSelect.purposeBody)).toBeTruthy();
    expect(COPY.screens.photoSelect.purposeBody).toMatch(/not fit or size/i);
  });

  it('keeps all user-facing copy free of fit guarantees', () => {
    const allCopy = JSON.stringify(COPY);
    expect(allCopy).not.toMatch(/guaranteed fit|fits perfectly|true to size|accurate fit/i);
  });
});
