import type { Product } from '../../types/models';
import './ProductContextStrip.css';

interface ProductContextStripProps {
  product: Product;
  colourId: string | null;
}

export function ProductContextStrip({ product, colourId }: ProductContextStripProps) {
  const heroImage = product.images[0];
  const colour =
    product.colours.find((item) => item.id === colourId) ??
    product.colours.find((item) => item.id === product.colourId);

  return (
    <div className="product-context-strip">
      {heroImage ? (
        <img
          src={heroImage.src}
          alt={heroImage.alt}
          width={heroImage.width}
          height={heroImage.height}
          className="product-context-strip__thumb"
        />
      ) : null}
      <div className="product-context-strip__info">
        <p className="product-context-strip__brand">{product.brand}</p>
        <p className="product-context-strip__name">{product.name}</p>
        {colour ? (
          <p className="product-context-strip__colour">{`Colour: ${colour.label}`}</p>
        ) : null}
      </div>
    </div>
  );
}
