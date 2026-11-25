import { Link, useLocation } from 'react-router-dom';
import { BagItemCard } from '../components/bag/BagItemCard';
import { BagSummary } from '../components/bag/BagSummary';
import { BagIcon, CheckCircleIcon } from '../components/icons/Icons';
import { COPY } from '../data/copy';
import { useFocusOnMount } from '../hooks/useFocusOnMount';
import { ROUTES } from '../lib/routes';
import { removeBagItem, updateBagItemQuantity } from '../state/actions';
import { useAppDispatch, useAppState } from '../state/AppProvider';
import {
  selectBagCount,
  selectBagMrpTotalInr,
  selectBagSavingsInr,
  selectBagSubtotalInr,
} from '../state/selectors';
import './BagScreen.css';

function isJustAddedState(value: unknown): boolean {
  return (
    typeof value === 'object' &&
    value !== null &&
    'justAdded' in value &&
    (value as { justAdded?: unknown }).justAdded === true
  );
}

export function BagScreen() {
  const headingRef = useFocusOnMount('bag');
  const location = useLocation();
  const state = useAppState();
  const dispatch = useAppDispatch();

  const itemCount = selectBagCount(state);
  const mrpTotalInr = selectBagMrpTotalInr(state);
  const savingsInr = selectBagSavingsInr(state);
  const subtotalInr = selectBagSubtotalInr(state);
  const justAdded = isJustAddedState(location.state) && itemCount > 0;

  return (
    <section className="bag-screen" aria-labelledby="bag-heading">
      <h1 id="bag-heading" ref={headingRef} tabIndex={-1} className="bag-screen__heading">
        {COPY.screens.bag.heading}
      </h1>

      {justAdded ? (
        <div className="bag-screen__banner" role="status" aria-live="polite">
          <CheckCircleIcon />
          <span>{COPY.screens.bag.addedBanner}</span>
        </div>
      ) : null}

      {state.bag.length === 0 ? (
        <div className="bag-screen__empty">
          <span className="bag-screen__empty-icon" aria-hidden="true">
            <BagIcon />
          </span>
          <h2 className="bag-screen__empty-title">{COPY.screens.bag.emptyHeading}</h2>
          <p className="bag-screen__empty-body">{COPY.screens.bag.emptyBody}</p>
          <p className="bag-screen__empty-note">{COPY.screens.bag.prototypeFooterNote}</p>
          <Link to={ROUTES.LISTING} replace className="bag-screen__continue-btn">
            {COPY.screens.bag.continueShoppingCta}
          </Link>
        </div>
      ) : (
        <>
          <div className="bag-screen__items">
            {state.bag.map((item) => (
              <BagItemCard
                key={item.id}
                item={item}
                onUpdateQuantity={(itemId, delta) => {
                  dispatch(updateBagItemQuantity(itemId, delta));
                }}
                onRemove={(itemId) => {
                  dispatch(removeBagItem(itemId));
                }}
              />
            ))}
          </div>

          <BagSummary
            itemCount={itemCount}
            mrpTotalInr={mrpTotalInr}
            savingsInr={savingsInr}
            subtotalInr={subtotalInr}
          />

          <Link to={ROUTES.LISTING} replace className="bag-screen__continue-btn">
            {COPY.screens.bag.continueShoppingCta}
          </Link>
        </>
      )}
    </section>
  );
}
