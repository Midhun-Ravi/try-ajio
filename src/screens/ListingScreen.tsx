import { Link } from 'react-router-dom';
import { CATALOGUE_ITEMS } from '../data/catalogue';
import { COPY } from '../data/copy';
import { useFocusOnMount } from '../hooks/useFocusOnMount';
import { computeDiscountPercent, formatInr } from '../lib/format';
import { productRoute } from '../lib/routes';
import './screenPlaceholder.css';

export function ListingScreen() {
  const headingRef = useFocusOnMount('listing');
  const demoItem = CATALOGUE_ITEMS[0];

  return (
    <section className="screen-placeholder" aria-labelledby="listing-heading">
      <h1
        id="listing-heading"
        ref={headingRef}
        tabIndex={-1}
        className="screen-placeholder__heading"
      >
        {COPY.screens.listing.heading}
      </h1>

      <div className="screen-placeholder__card">
        <p className="screen-placeholder__note">{COPY.screens.listing.placeholderNote}</p>
        {demoItem ? (
          <p className="screen-placeholder__meta">
            {`${demoItem.brand} · ${formatInr(demoItem.priceInr)} (${String(
              computeDiscountPercent(demoItem.mrpInr, demoItem.priceInr),
            )}% off)`}
          </p>
        ) : null}
        <div className="screen-placeholder__actions">
          {demoItem ? (
            <Link to={productRoute(demoItem.id)} className="screen-placeholder__link">
              {COPY.screens.listing.demoProductLinkLabel}
            </Link>
          ) : null}
        </div>
      </div>
    </section>
  );
}
