import { Link } from 'react-router-dom';
import { COPY } from '../../data/copy';
import { getProductById } from '../../data/products';
import { MAX_BAG_ITEM_QTY } from '../../lib/constants';
import { computeDiscountPercent, formatInr } from '../../lib/format';
import { productRoute } from '../../lib/routes';
import type { BagItem } from '../../types/models';
import './BagItemCard.css';

interface BagItemCardProps {
  item: BagItem;
  onUpdateQuantity: (itemId: string, delta: 1 | -1) => void;
  onRemove: (itemId: string) => void;
}

export function BagItemCard({ item, onUpdateQuantity, onRemove }: BagItemCardProps) {
  const product = getProductById(item.productId);
  const heroImage = product?.images[0];
  const colourLabel = product?.colours.find((c) => c.id === item.colourId)?.label ?? item.colourId;
  const discount = computeDiscountPercent(item.mrpInr, item.priceInr);
  const lineTotal = item.priceInr * item.quantity;

  return (
    <article
      className="bag-item-card"
      aria-label={`${product?.brand ?? item.productId} Size ${item.size}`}
    >
      <div className="bag-item-card__main">
        {heroImage ? (
          <Link to={productRoute(item.productId)} className="bag-item-card__thumb-link">
            <img
              src={heroImage.src}
              alt={heroImage.alt}
              width={heroImage.width}
              height={heroImage.height}
              className="bag-item-card__thumb"
            />
          </Link>
        ) : null}

        <div className="bag-item-card__info">
          <p className="bag-item-card__brand">{product?.brand ?? item.productId}</p>
          <Link to={productRoute(item.productId)} className="bag-item-card__name">
            {product?.name ?? item.productId}
          </Link>

          <p className="bag-item-card__attrs">
            <span>{`Colour: ${colourLabel}`}</span>
            <span aria-hidden="true">·</span>
            <span>{`Size: ${item.size}`}</span>
          </p>

          <div className="bag-item-card__price-row tabular-nums">
            <span className="bag-item-card__price">{formatInr(lineTotal)}</span>
            <span className="bag-item-card__mrp">{formatInr(item.mrpInr * item.quantity)}</span>
            <span className="bag-item-card__discount">{`${String(discount)}% off`}</span>
          </div>

          <p className="bag-item-card__unit tabular-nums">
            {`Unit price: ${formatInr(item.priceInr)} (Demo price)`}
          </p>
        </div>
      </div>

      <div className="bag-item-card__controls">
        <div
          className="bag-item-card__qty-group"
          role="group"
          aria-label={`Quantity for size ${item.size}`}
        >
          <button
            type="button"
            className="bag-item-card__qty-btn"
            disabled={item.quantity <= 1}
            aria-label={`${COPY.screens.bag.decreaseQtyAria} for size ${item.size}`}
            onClick={() => {
              onUpdateQuantity(item.id, -1);
            }}
          >
            −
          </button>
          <span className="bag-item-card__qty-val tabular-nums" aria-live="polite">
            {item.quantity}
          </span>
          <button
            type="button"
            className="bag-item-card__qty-btn"
            disabled={item.quantity >= MAX_BAG_ITEM_QTY}
            aria-label={`${COPY.screens.bag.increaseQtyAria} for size ${item.size}`}
            onClick={() => {
              onUpdateQuantity(item.id, 1);
            }}
          >
            +
          </button>
        </div>

        <button
          type="button"
          className="bag-item-card__remove"
          aria-label={`${COPY.screens.bag.removeItemLabel} ${product?.brand ?? ''} size ${item.size}`}
          onClick={() => {
            onRemove(item.id);
          }}
        >
          {COPY.screens.bag.removeItemLabel}
        </button>
      </div>
    </article>
  );
}
