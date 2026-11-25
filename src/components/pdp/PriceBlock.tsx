import { COPY } from '../../data/copy';
import { computeDiscountPercent, formatInr } from '../../lib/format';
import type { Product } from '../../types/models';
import { StarIcon } from '../icons/Icons';
import './PriceBlock.css';

interface PriceBlockProps {
  product: Product;
}

export function PriceBlock({ product }: PriceBlockProps) {
  const discount = computeDiscountPercent(product.mrpInr, product.priceInr);
  const filledStars = Math.round(product.ratings.average);

  return (
    <section className="pdp-price-block" aria-label="Product summary and price">
      <div className="pdp-price-block__top">
        <div className="pdp-price-block__titles">
          <p className="pdp-price-block__brand">{product.brand}</p>
          <p className="pdp-price-block__name">{product.name}</p>
        </div>

        <div className="pdp-price-block__colour-dots" aria-hidden="true">
          <div className="pdp-price-block__dot-row">
            {product.colours.map((colour) => (
              <span
                key={colour.id}
                className="pdp-price-block__dot"
                style={{ backgroundColor: colour.hex }}
              />
            ))}
          </div>
          <span className="pdp-price-block__dot-label">{`${String(product.colours.length)} colors`}</span>
        </div>
      </div>

      <div className="pdp-price-block__rating">
        <div
          className="pdp-price-block__stars"
          aria-label={`Rated ${String(product.ratings.average)} out of 5 from ${String(product.ratings.count)} demo ratings`}
        >
          {[1, 2, 3, 4, 5].map((star) => (
            <StarIcon
              key={star}
              filled={star <= filledStars}
              className={
                star <= filledStars
                  ? 'pdp-price-block__star--filled'
                  : 'pdp-price-block__star--empty'
              }
            />
          ))}
        </div>
        <span className="pdp-price-block__rating-meta tabular-nums">
          {`${String(product.ratings.average)} (${String(product.ratings.count)})`}
        </span>
      </div>

      <div className="pdp-price-block__price-row tabular-nums">
        <span className="pdp-price-block__price">{formatInr(product.priceInr)}</span>
        <span className="pdp-price-block__mrp">{`MRP ${formatInr(product.mrpInr)}`}</span>
        <span className="pdp-price-block__discount">{`${String(discount)}% off`}</span>
      </div>

      <p className="pdp-price-block__tax">{COPY.screens.product.priceInclusive}</p>
    </section>
  );
}
