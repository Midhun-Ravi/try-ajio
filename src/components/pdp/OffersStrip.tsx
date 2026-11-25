import { COPY } from '../../data/copy';
import { formatInr } from '../../lib/format';
import './OffersStrip.css';

interface OffersStripProps {
  offerPriceInr?: number;
  couponCode?: string;
  onOfferTap: () => void;
}

export function OffersStrip({ offerPriceInr, couponCode, onOfferTap }: OffersStripProps) {
  return (
    <section className="pdp-offers" aria-label="Promotional demo offers">
      <div className="pdp-offers__track">
        <button type="button" className="pdp-offers__card" onClick={onOfferTap}>
          <span className="pdp-offers__tag">{COPY.screens.product.couponTag}</span>
          {offerPriceInr !== undefined ? (
            <span className="pdp-offers__headline tabular-nums">
              {`${COPY.screens.product.couponTitle} ${formatInr(offerPriceInr)}`}
            </span>
          ) : null}
          <span className="pdp-offers__copy">{COPY.screens.product.couponBody}</span>
          {couponCode ? <span className="pdp-offers__code">{couponCode}</span> : null}
        </button>

        <button type="button" className="pdp-offers__card" onClick={onOfferTap}>
          <span className="pdp-offers__tag">{COPY.screens.product.bankTag}</span>
          <span className="pdp-offers__copy">{COPY.screens.product.bankBody}</span>
        </button>
      </div>
    </section>
  );
}
