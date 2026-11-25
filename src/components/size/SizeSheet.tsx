import { useEffect, useId, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { COPY } from '../../data/copy';
import { computeDiscountPercent, formatInr } from '../../lib/format';
import { ROUTES } from '../../lib/routes';
import { addToBagAttempt, closeSizeSheet, selectSize } from '../../state/actions';
import { useAppDispatch, useAppState } from '../../state/AppProvider';
import type { Product } from '../../types/models';
import { CloseIcon } from '../icons/Icons';
import { Button } from '../ui/Button';
import './SizeSheet.css';

interface SizeSheetProps {
  open: boolean;
  product: Product;
}

export function SizeSheet({ open, product }: SizeSheetProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const restoreFocusRef = useRef(true);
  const titleId = useId();
  const disabledReasonId = useId();

  const state = useAppState();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }

    if (open) {
      if (!previousFocusRef.current && document.activeElement instanceof HTMLElement) {
        previousFocusRef.current = document.activeElement;
      }
      restoreFocusRef.current = true;

      if (!dialog.open) {
        if (typeof dialog.showModal === 'function') {
          dialog.showModal();
        } else {
          dialog.setAttribute('open', '');
        }
      }
      headingRef.current?.focus({ preventScroll: true });
    } else {
      if (dialog.open) {
        if (typeof dialog.close === 'function') {
          dialog.close();
        } else {
          dialog.removeAttribute('open');
        }
      }
      if (restoreFocusRef.current && previousFocusRef.current) {
        previousFocusRef.current.focus({ preventScroll: true });
      }
      previousFocusRef.current = null;
    }
  }, [open]);

  const handleDismiss = () => {
    restoreFocusRef.current = true;
    dispatch(closeSizeSheet());
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }

    const handleNativeClick = (event: MouseEvent) => {
      if (event.target === dialog) {
        restoreFocusRef.current = true;
        dispatch(closeSizeSheet());
      }
    };

    dialog.addEventListener('click', handleNativeClick);
    return () => {
      dialog.removeEventListener('click', handleNativeClick);
    };
  }, [dispatch]);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDialogElement>) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      handleDismiss();
    }
  };

  const heroImage = product.images[0];
  const activeColour =
    product.colours.find((c) => c.id === state.selectedColourId) ??
    product.colours.find((c) => c.id === product.colourId);
  const discount = computeDiscountPercent(product.mrpInr, product.priceInr);

  const selectedOption = state.selectedSize
    ? product.sizes.find((s) => s.label === state.selectedSize && s.available)
    : undefined;
  const canAdd = Boolean(selectedOption);

  const handleAddToBag = () => {
    if (!canAdd) {
      return;
    }
    restoreFocusRef.current = false;
    dispatch(addToBagAttempt(Date.now()));
    navigate(ROUTES.BAG, { state: { justAdded: true } });
  };

  return (
    <dialog
      ref={dialogRef}
      className="size-sheet"
      aria-labelledby={titleId}
      onClose={handleDismiss}
      onKeyDown={handleKeyDown}
    >
      {open ? (
        <div className="size-sheet__panel">
          <div className="size-sheet__header">
            <h2 id={titleId} ref={headingRef} tabIndex={-1} className="size-sheet__title">
              {COPY.screens.sizeSheet.title}
            </h2>
            <button
              type="button"
              className="size-sheet__close"
              onClick={handleDismiss}
              aria-label={COPY.screens.sizeSheet.closeAriaLabel}
            >
              <CloseIcon />
            </button>
          </div>

          <div className="size-sheet__product">
            {heroImage ? (
              <img
                src={heroImage.src}
                alt={heroImage.alt}
                width={heroImage.width}
                height={heroImage.height}
                className="size-sheet__thumb"
              />
            ) : null}
            <div className="size-sheet__meta">
              <p className="size-sheet__brand">{product.brand}</p>
              <p className="size-sheet__name">{product.name}</p>
              {activeColour ? (
                <p className="size-sheet__colour">{`Colour: ${activeColour.label}`}</p>
              ) : null}
              <p className="size-sheet__price-row tabular-nums">
                <span className="size-sheet__price">{formatInr(product.priceInr)}</span>
                <span className="size-sheet__mrp">{formatInr(product.mrpInr)}</span>
                <span className="size-sheet__discount">{`${String(discount)}% off`}</span>
              </p>
            </div>
          </div>

          {state.sizeError ? (
            <p className="size-sheet__error" role="alert">
              {COPY.screens.sizeSheet.missingSizePrompt}
            </p>
          ) : null}

          <div className="size-sheet__sizes" role="group" aria-label={COPY.screens.sizeSheet.title}>
            {product.sizes.map((size) => {
              const isSelected = state.selectedSize === size.label;
              return (
                <button
                  key={size.label}
                  type="button"
                  className={`size-sheet__chip ${isSelected ? 'size-sheet__chip--selected' : ''} ${
                    !size.available ? 'size-sheet__chip--unavailable' : ''
                  }`}
                  aria-pressed={size.available ? isSelected : undefined}
                  aria-disabled={!size.available || undefined}
                  onClick={() => {
                    if (size.available) {
                      dispatch(selectSize(size.label));
                    }
                  }}
                >
                  <span>{size.label}</span>
                  {!size.available ? (
                    <span className="size-sheet__oos">{COPY.screens.product.outOfStockLabel}</span>
                  ) : null}
                </button>
              );
            })}
          </div>

          <p className="size-sheet__helper">{COPY.screens.sizeSheet.helperNote}</p>

          <div className="size-sheet__actions">
            <Button
              variant="primary"
              fullWidth
              disabled={!canAdd}
              aria-describedby={!canAdd ? disabledReasonId : undefined}
              onClick={handleAddToBag}
            >
              {COPY.screens.sizeSheet.addToBagCta}
            </Button>

            {!canAdd ? (
              <p id={disabledReasonId} className="size-sheet__disabled-reason">
                {COPY.screens.sizeSheet.disabledReason}
              </p>
            ) : null}

            <Button variant="secondary" fullWidth onClick={handleDismiss}>
              {COPY.screens.sizeSheet.cancelCta}
            </Button>
          </div>
        </div>
      ) : null}
    </dialog>
  );
}
