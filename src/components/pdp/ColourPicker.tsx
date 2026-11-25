import { COPY } from '../../data/copy';
import type { ColourOption } from '../../types/models';
import './ColourPicker.css';

interface ColourPickerProps {
  colours: readonly ColourOption[];
  selectedColourId: string | null;
  onNonInteractiveColourTap: () => void;
}

export function ColourPicker({
  colours,
  selectedColourId,
  onNonInteractiveColourTap,
}: ColourPickerProps) {
  const activeColour = colours.find((c) => c.id === selectedColourId) ?? colours[0];

  return (
    <section className="pdp-colours" aria-labelledby="pdp-colour-heading">
      <div className="pdp-colours__header">
        <h2 id="pdp-colour-heading" className="pdp-colours__title">
          {COPY.screens.product.colourHeading}
        </h2>
        <span className="pdp-colours__active-label">{activeColour?.label ?? ''}</span>
      </div>

      <div className="pdp-colours__list">
        {colours.map((colour) => {
          const isSelected = colour.id === activeColour?.id;
          return (
            <button
              key={colour.id}
              type="button"
              className={`pdp-colours__item ${isSelected ? 'pdp-colours__item--selected' : ''}`}
              aria-pressed={isSelected}
              aria-disabled={!colour.interactive || undefined}
              onClick={() => {
                if (!colour.interactive) {
                  onNonInteractiveColourTap();
                }
              }}
            >
              {colour.swatchSrc ? (
                <img
                  src={colour.swatchSrc}
                  alt={colour.label}
                  width={60}
                  height={80}
                  className="pdp-colours__thumb"
                />
              ) : (
                <span
                  className="pdp-colours__swatch"
                  style={{ backgroundColor: colour.hex }}
                  aria-hidden="true"
                />
              )}
              <span className="pdp-colours__label">{colour.label}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
