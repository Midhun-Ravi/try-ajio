import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { COPY } from '../data/copy';
import { getProductById } from '../data/products';
import { useFocusOnMount } from '../hooks/useFocusOnMount';
import { computeDiscountPercent, formatInr } from '../lib/format';
import { ROUTES } from '../lib/routes';
import { selectProduct } from '../state/actions';
import { useAppDispatch, useAppState } from '../state/AppProvider';
import { NotFoundScreen } from './NotFoundScreen';
import './screenPlaceholder.css';

export function ProductScreen() {
  const { productId } = useParams<{ productId: string }>();
  const product = getProductById(productId);
  const state = useAppState();
  const dispatch = useAppDispatch();
  const headingRef = useFocusOnMount(`product-${productId ?? ''}`);

  useEffect(() => {
    if (product && state.selectedProductId !== product.id) {
      dispatch(selectProduct(product.id));
    }
  }, [dispatch, product, state.selectedProductId]);

  if (!product) {
    return <NotFoundScreen />;
  }

  const discount = computeDiscountPercent(product.mrpInr, product.priceInr);

  return (
    <section className="screen-placeholder" aria-labelledby="product-heading">
      <h1
        id="product-heading"
        ref={headingRef}
        tabIndex={-1}
        className="screen-placeholder__heading"
      >
        {COPY.screens.product.heading}
      </h1>

      <div className="screen-placeholder__card">
        <p className="screen-placeholder__meta">{`${product.brand} — ${product.name}`}</p>
        <p className="screen-placeholder__meta tabular-nums">
          {`${formatInr(product.priceInr)} · MRP ${formatInr(product.mrpInr)} · ${String(discount)}% off`}
        </p>
        <p className="screen-placeholder__note">{COPY.screens.product.placeholderNote}</p>

        <div className="screen-placeholder__actions">
          <Link to={ROUTES.TRY_PHOTO} className="screen-placeholder__link">
            {COPY.screens.product.tryOnCta}
          </Link>
          <Link
            to={ROUTES.BAG}
            className="screen-placeholder__link screen-placeholder__link--secondary"
          >
            {COPY.screens.product.bagCta}
          </Link>
        </div>
      </div>
    </section>
  );
}
