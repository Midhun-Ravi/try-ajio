import { useRef, useState } from 'react';
import { COPY } from '../../data/copy';
import type { ProductImage } from '../../types/models';
import { SliderHandleIcon } from '../icons/Icons';
import { SimulatedBadge } from './SimulatedBadge';
import './CompareSlider.css';

interface CompareSliderProps {
  before: ProductImage;
  after: ProductImage;
  initialPosition?: number;
}

function clampPosition(value: number): number {
  return Math.max(0, Math.min(100, Math.round(value)));
}

export function CompareSlider({ before, after, initialPosition = 50 }: CompareSliderProps) {
  const [position, setPosition] = useState<number>(() => clampPosition(initialPosition));
  const stageRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const updateFromClientX = (clientX: number) => {
    const stage = stageRef.current;
    if (!stage) {
      return;
    }
    const rect = stage.getBoundingClientRect();
    if (rect.width <= 0) {
      return;
    }
    const percent = ((clientX - rect.left) / rect.width) * 100;
    setPosition(clampPosition(percent));
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    if (typeof event.currentTarget.setPointerCapture === 'function') {
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    updateFromClientX(event.clientX);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) {
      return;
    }
    updateFromClientX(event.clientX);
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = false;
    if (typeof event.currentTarget.releasePointerCapture === 'function') {
      try {
        event.currentTarget.releasePointerCapture(event.pointerId);
      } catch {
        // Pointer may not have been captured in synthetic test environments.
      }
    }
  };

  const handleRangeKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Home') {
      event.preventDefault();
      setPosition(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      setPosition(100);
    }
  };

  const afterPercent = 100 - position;

  return (
    <div className="compare-slider">
      <div
        ref={stageRef}
        className="compare-slider__stage"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        <div className="compare-slider__images">
          <img
            src={after.src}
            alt={after.alt}
            width={after.width}
            height={after.height}
            className="compare-slider__img compare-slider__img--after"
            draggable={false}
          />

          <img
            src={before.src}
            alt={before.alt}
            width={before.width}
            height={before.height}
            className="compare-slider__img compare-slider__img--before"
            style={{ clipPath: `inset(0 ${String(afterPercent)}% 0 0)` }}
            draggable={false}
          />

          <SimulatedBadge />
        </div>

        <div
          className="compare-slider__divider"
          style={{ left: `${String(position)}%` }}
          aria-hidden="true"
        />

        <span
          className="compare-slider__handle"
          style={{
            left:
              position <= 0
                ? '22px'
                : position >= 100
                  ? 'calc(100% - 22px)'
                  : `clamp(22px, ${String(position)}%, calc(100% - 22px))`,
          }}
          aria-hidden="true"
        >
          <SliderHandleIcon />
        </span>

        <input
          type="range"
          min={0}
          max={100}
          step={5}
          value={position}
          className="compare-slider__range"
          aria-label={COPY.screens.result.sliderAriaLabel}
          aria-valuetext={`Showing ${String(position)}% before and ${String(afterPercent)}% after`}
          onKeyDown={handleRangeKeyDown}
          onChange={(event) => {
            setPosition(clampPosition(Number(event.target.value)));
          }}
        />
      </div>

      <div className="compare-slider__legend" role="group" aria-label="Quick comparison presets">
        <button
          type="button"
          className={`compare-slider__preset ${
            position === 100 ? 'compare-slider__preset--active' : ''
          }`}
          onClick={() => {
            setPosition(100);
          }}
        >
          {COPY.screens.result.beforeLabel}
        </button>

        <button
          type="button"
          className={`compare-slider__preset ${
            position === 50 ? 'compare-slider__preset--active' : ''
          }`}
          onClick={() => {
            setPosition(50);
          }}
        >
          {COPY.screens.result.splitLabel}
        </button>

        <button
          type="button"
          className={`compare-slider__preset ${
            position === 0 ? 'compare-slider__preset--active' : ''
          }`}
          onClick={() => {
            setPosition(0);
          }}
        >
          {COPY.screens.result.afterLabel}
        </button>
      </div>
    </div>
  );
}
