import { COPY } from '../../data/copy';
import { formatInr } from '../../lib/format';
import './BagSummary.css';

interface BagSummaryProps {
  itemCount: number;
  mrpTotalInr: number;
  savingsInr: number;
  subtotalInr: number;
}

export function BagSummary({ itemCount, mrpTotalInr, savingsInr, subtotalInr }: BagSummaryProps) {
  return (
    <section className="bag-summary" aria-labelledby="bag-summary-heading">
      <h2 id="bag-summary-heading" className="bag-summary__heading">
        {`${COPY.screens.bag.summaryHeading} (${String(itemCount)} ${
          itemCount === 1 ? 'item' : 'items'
        })`}
      </h2>

      <dl className="bag-summary__rows tabular-nums">
        <div className="bag-summary__row">
          <dt>{COPY.screens.bag.totalMrpLabel}</dt>
          <dd>{formatInr(mrpTotalInr)}</dd>
        </div>
        <div className="bag-summary__row bag-summary__row--discount">
          <dt>{COPY.screens.bag.bagDiscountLabel}</dt>
          <dd>{`-${formatInr(savingsInr)}`}</dd>
        </div>
        <div className="bag-summary__row bag-summary__row--total">
          <dt>{COPY.screens.bag.subtotalLabel}</dt>
          <dd>{formatInr(subtotalInr)}</dd>
        </div>
      </dl>

      <p className="bag-summary__notice">{COPY.screens.bag.prototypeFooterNote}</p>
    </section>
  );
}
