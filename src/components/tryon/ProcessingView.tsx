import { useEffect, useState, type RefObject } from 'react';
import { COPY } from '../../data/copy';
import type { Product, TryOnAsset } from '../../types/models';
import { Button } from '../ui/Button';
import { ProductContextStrip } from './ProductContextStrip';
import './ProcessingView.css';

interface ProcessingViewProps {
  headingRef: RefObject<HTMLHeadingElement>;
  product: Product;
  colourId: string | null;
  tryOnAsset: TryOnAsset | null;
  onCancel: () => void;
}

export function ProcessingView({
  headingRef,
  product,
  colourId,
  tryOnAsset,
  onCancel,
}: ProcessingViewProps) {
  const [stepIndex, setStepIndex] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setStepIndex(1);
    }, 1500);
    return () => {
      window.clearTimeout(timer);
    };
  }, []);

  const currentStep =
    COPY.screens.generating.statusSteps[stepIndex] ?? COPY.screens.generating.statusSteps[0];

  return (
    <div className="processing-view">
      <ProductContextStrip product={product} colourId={colourId} />

      <div className="processing-view__panel">
        <div className="processing-view__visual">
          {tryOnAsset ? (
            <img
              src={tryOnAsset.thumb.src}
              alt={tryOnAsset.thumb.alt}
              width={tryOnAsset.thumb.width}
              height={tryOnAsset.thumb.height}
              className="processing-view__model-thumb"
            />
          ) : null}
          <div className="processing-view__spinner" aria-hidden="true" />
        </div>

        <h1
          id="generating-heading"
          ref={headingRef}
          tabIndex={-1}
          className="processing-view__heading"
        >
          {COPY.screens.generating.heading}
        </h1>

        <p className="processing-view__step" role="status" aria-live="polite">
          {currentStep}
        </p>

        <p className="processing-view__disclosure">{COPY.screens.generating.subline}</p>

        <Button variant="secondary" fullWidth onClick={onCancel}>
          {COPY.screens.generating.cancelCta}
        </Button>
      </div>
    </div>
  );
}
