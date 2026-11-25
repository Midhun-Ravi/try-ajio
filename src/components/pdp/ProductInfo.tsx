import { COPY } from '../../data/copy';
import type { ProductInfoRow } from '../../types/models';
import './ProductInfo.css';

interface ProductInfoProps {
  rows: readonly ProductInfoRow[];
}

export function ProductInfo({ rows }: ProductInfoProps) {
  return (
    <section className="pdp-info" aria-labelledby="pdp-info-heading">
      <h2 id="pdp-info-heading" className="pdp-info__title">
        {COPY.screens.product.detailsHeading}
      </h2>

      <dl className="pdp-info__grid">
        {rows.map((row) => (
          <div key={row.label} className="pdp-info__cell">
            <dt className="pdp-info__label">{row.label}</dt>
            <dd className="pdp-info__value">{row.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
