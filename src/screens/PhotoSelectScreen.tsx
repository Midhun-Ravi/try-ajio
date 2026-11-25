import { Link } from 'react-router-dom';
import { COPY } from '../data/copy';
import { useFocusOnMount } from '../hooks/useFocusOnMount';
import { productRoute } from '../lib/routes';
import { selectActiveProduct } from '../state/selectors';
import { useAppState } from '../state/AppProvider';
import './screenPlaceholder.css';

export function PhotoSelectScreen() {
  const headingRef = useFocusOnMount('photo-select');
  const state = useAppState();
  const product = selectActiveProduct(state);

  return (
    <section className="screen-placeholder" aria-labelledby="photo-select-heading">
      <h1
        id="photo-select-heading"
        ref={headingRef}
        tabIndex={-1}
        className="screen-placeholder__heading"
      >
        {COPY.screens.photoSelect.heading}
      </h1>

      <p className="screen-placeholder__notice">{COPY.screens.photoSelect.simulatedBanner}</p>

      <div className="screen-placeholder__card">
        <p className="screen-placeholder__note">{COPY.screens.photoSelect.placeholderNote}</p>
        {product ? (
          <div className="screen-placeholder__actions">
            <Link
              to={productRoute(product.id)}
              className="screen-placeholder__link screen-placeholder__link--secondary"
            >
              {COPY.app.backAriaLabel}
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  );
}
