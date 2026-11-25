import { COPY } from '../../data/copy';
import type { SizeLabel, SizeOption } from '../../types/models';
import './SizeChips.css';

interface SizeChipsProps {
  sizes: readonly SizeOption[];
  selectedSize: SizeLabel | null;
  sizeError: boolean;
  onSelectSize: (size: SizeLabel) => void;
  onSizeChartTap: () => void;
}

export function SizeChips({
  sizes,
  selectedSize,
  sizeError,
  onSelectSize,
  onSizeChartTap,
}: SizeChipsProps) {
  return (
    <section id="pdp-size-section" className="pdp-sizes" aria-labelledby="pdp-size-heading">
      <div className="pdp-sizes__header">
        <h2 id="pdp-size-heading" tabIndex={-1} className="pdp-sizes__title">
          {COPY.screens.product.sizeHeading}
        </h2>
        <button type="button" className="pdp-sizes__chart-btn" onClick={onSizeChartTap}>
          {COPY.screens.product.sizeChartLabel}
        </button>
      </div>

      {sizeError ? (
        <p className="pdp-sizes__error" role="alert">
          {COPY.screens.product.sizePromptError}
        </p>
      ) : null}

      <div className="pdp-sizes__list" role="group" aria-label={COPY.screens.product.sizeHeading}>
        {sizes.map((size) => {
          const isSelected = selectedSize === size.label;
          return (
            <button
              key={size.label}
              type="button"
              className={`pdp-sizes__chip ${
                isSelected ? 'pdp-sizes__chip--selected' : ''
              } ${!size.available ? 'pdp-sizes__chip--unavailable' : ''}`}
              aria-pressed={size.available ? isSelected : undefined}
              aria-disabled={!size.available || undefined}
              onClick={() => {
                if (size.available) {
                  onSelectSize(size.label);
                }
              }}
            >
              <span className="pdp-sizes__label">{size.label}</span>
              {!size.available ? (
                <span className="sr-only">{` (${COPY.screens.product.outOfStockLabel})`}</span>
              ) : null}
            </button>
          );
        })}
      </div>
    </section>
  );
}
