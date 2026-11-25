import { Link } from 'react-router-dom';
import { COPY } from '../data/copy';
import { useFocusOnMount } from '../hooks/useFocusOnMount';
import { productRoute, ROUTES } from '../lib/routes';
import { selectActiveProduct } from '../state/selectors';
import { useAppState } from '../state/AppProvider';
import './screenPlaceholder.css';

export function ResultScreen() {
  const headingRef = useFocusOnMount('result');
  const state = useAppState();
  const product = selectActiveProduct(state);

  return (
    <section className="screen-placeholder" aria-labelledby="result-heading">
      <h1
        id="result-heading"
        ref={headingRef}
        tabIndex={-1}
        className="screen-placeholder__heading"
      >
        {COPY.screens.result.heading}
      </h1>

      <p className="screen-placeholder__notice">{COPY.screens.result.simulatedBadge}</p>

      <div className="screen-placeholder__card">
        <p className="screen-placeholder__note">{COPY.screens.result.placeholderNote}</p>
        <p className="screen-placeholder__meta">{COPY.screens.result.fitDisclaimer}</p>
        <div className="screen-placeholder__actions">
          {product ? (
            <Link to={productRoute(product.id)} className="screen-placeholder__link">
              {COPY.screens.result.continueSizeCta}
            </Link>
          ) : null}
          <Link
            to={ROUTES.TRY_PHOTO}
            className="screen-placeholder__link screen-placeholder__link--secondary"
          >
            {COPY.screens.result.chooseAnotherCta}
          </Link>
        </div>
      </div>
    </section>
  );
}
