import { Link } from 'react-router-dom';
import { computeDiscountPercent, formatInr } from '../../lib/format';
import { productRoute } from '../../lib/routes';
import type { CatalogueItem } from '../../types/models';
import { HeartIcon, StarIcon } from '../icons/Icons';
import './ProductCard.css';

interface ProductCardProps {
  item: CatalogueItem;
  onSelectDemoProduct: (productId: string) => void;
  onNonInteractiveTap: () => void;
}

function CardBody({ item }: { item: CatalogueItem }) {
  const discount = computeDiscountPercent(item.mrpInr, item.priceInr);
  const filledStars = Math.round(item.rating);

  return (
    <>
      <div className="product-card__media">
        <img
          src={item.image.src}
          alt={item.image.alt}
          width={item.image.width}
          height={item.image.height}
          loading="eager"
          className="product-card__img"
        />
        {item.tagLabel ? (
          <span
            className={`product-card__tag ${item.isDemoProduct ? 'product-card__tag--active' : ''}`}
          >
            {item.tagLabel}
          </span>
        ) : null}
        <span className="product-card__wishlist-badge" aria-hidden="true">
          <HeartIcon />
        </span>
      </div>

      <div className="product-card__body">
        <p className="product-card__brand">{item.brand}</p>
        <p className="product-card__name">{item.name}</p>

        <div
          className="product-card__stars"
          aria-label={`Rated ${String(item.rating)} out of 5 (${String(item.ratingCount)} demo ratings)`}
        >
          {[1, 2, 3, 4, 5].map((star) => (
            <StarIcon
              key={star}
              filled={star <= filledStars}
              className={
                star <= filledStars ? 'product-card__star--filled' : 'product-card__star--empty'
              }
            />
          ))}
          <span className="product-card__rating-count tabular-nums">{`(${String(item.ratingCount)})`}</span>
        </div>

        <div className="product-card__price-row tabular-nums">
          <span className="product-card__price">{formatInr(item.priceInr)}</span>
          <span className="product-card__mrp">{formatInr(item.mrpInr)}</span>
          <span className="product-card__discount">{`${String(discount)}% off`}</span>
        </div>

        {item.offerPriceInr !== undefined ? (
          <p className="product-card__offer tabular-nums">
            {`Offer Price ${formatInr(item.offerPriceInr)}`}
          </p>
        ) : null}
      </div>
    </>
  );
}

export function ProductCard({ item, onSelectDemoProduct, onNonInteractiveTap }: ProductCardProps) {
  if (item.isDemoProduct) {
    return (
      <Link
        to={productRoute(item.id)}
        className="product-card product-card--interactive"
        onClick={() => {
          onSelectDemoProduct(item.id);
        }}
      >
        <CardBody item={item} />
      </Link>
    );
  }

  return (
    <button
      type="button"
      className="product-card product-card--demo-only"
      onClick={onNonInteractiveTap}
    >
      <CardBody item={item} />
    </button>
  );
}
