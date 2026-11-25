import { COPY } from '../../data/copy';
import { BagIcon, HeartIcon, ShareIcon } from '../icons/Icons';
import './StickyBagBar.css';

interface StickyBagBarProps {
  onAddToBag: () => void;
  onShareTap: () => void;
  onWishlistTap: () => void;
}

export function StickyBagBar({ onAddToBag, onShareTap, onWishlistTap }: StickyBagBarProps) {
  return (
    <div className="sticky-bag-bar">
      <button
        type="button"
        className="sticky-bag-bar__icon-btn"
        onClick={onShareTap}
        aria-label={COPY.app.shareAriaLabel}
      >
        <ShareIcon />
      </button>

      <button
        type="button"
        className="sticky-bag-bar__icon-btn"
        onClick={onWishlistTap}
        aria-label={COPY.app.wishlistAriaLabel}
      >
        <HeartIcon />
      </button>

      <button type="button" className="sticky-bag-bar__cta" onClick={onAddToBag}>
        <BagIcon />
        <span>{COPY.screens.product.addToBagCta}</span>
      </button>
    </div>
  );
}
