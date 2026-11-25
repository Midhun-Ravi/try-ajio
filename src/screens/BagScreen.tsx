import { Link } from 'react-router-dom';
import { COPY } from '../data/copy';
import { useFocusOnMount } from '../hooks/useFocusOnMount';
import { ROUTES } from '../lib/routes';
import { useAppState } from '../state/AppProvider';
import './screenPlaceholder.css';

export function BagScreen() {
  const headingRef = useFocusOnMount('bag');
  const state = useAppState();
  const isEmpty = state.bag.length === 0;

  return (
    <section className="screen-placeholder" aria-labelledby="bag-heading">
      <h1 id="bag-heading" ref={headingRef} tabIndex={-1} className="screen-placeholder__heading">
        {COPY.screens.bag.heading}
      </h1>

      <div className="screen-placeholder__card">
        {isEmpty ? (
          <>
            <p className="screen-placeholder__note">{COPY.screens.bag.emptyHeading}</p>
            <p className="screen-placeholder__meta">{COPY.screens.bag.emptyBody}</p>
          </>
        ) : (
          <p className="screen-placeholder__note">{COPY.screens.bag.placeholderNote}</p>
        )}

        <p className="screen-placeholder__meta">{COPY.screens.bag.prototypeFooterNote}</p>

        <div className="screen-placeholder__actions">
          <Link to={ROUTES.LISTING} replace className="screen-placeholder__link">
            {COPY.screens.bag.continueShoppingCta}
          </Link>
        </div>
      </div>
    </section>
  );
}
