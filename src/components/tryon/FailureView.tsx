import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { COPY } from '../../data/copy';
import { productRoute } from '../../lib/routes';
import type { Product } from '../../types/models';
import { AlertCircleIcon } from '../icons/Icons';
import { Button } from '../ui/Button';
import { ProductContextStrip } from './ProductContextStrip';
import './FailureView.css';

interface FailureViewProps {
  product: Product;
  colourId: string | null;
  onRetry: () => void;
  onChooseAnother: () => void;
}

export function FailureView({ product, colourId, onRetry, onChooseAnother }: FailureViewProps) {
  const failureHeadingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    failureHeadingRef.current?.focus({ preventScroll: true });
  }, []);

  return (
    <div className="failure-view">
      <ProductContextStrip product={product} colourId={colourId} />

      <div className="failure-view__panel">
        <span className="failure-view__icon" aria-hidden="true">
          <AlertCircleIcon />
        </span>

        <h1
          id="failure-heading"
          ref={failureHeadingRef}
          tabIndex={-1}
          className="failure-view__heading"
        >
          {COPY.screens.generating.failureHeading}
        </h1>

        <p className="failure-view__body">{COPY.screens.generating.failureBody}</p>

        <div className="failure-view__actions">
          <Button variant="primary" fullWidth onClick={onRetry}>
            {COPY.screens.generating.retryCta}
          </Button>
          <Button variant="secondary" fullWidth onClick={onChooseAnother}>
            {COPY.screens.generating.chooseAnotherCta}
          </Button>
          <Link to={productRoute(product.id)} className="failure-view__back-link">
            {COPY.screens.generating.backToProductCta}
          </Link>
        </div>
      </div>
    </div>
  );
}
