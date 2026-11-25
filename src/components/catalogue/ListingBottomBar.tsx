import { COPY } from '../../data/copy';
import { FilterIcon, SortIcon } from '../icons/Icons';
import './ListingBottomBar.css';

interface ListingBottomBarProps {
  onControlTap: () => void;
}

export function ListingBottomBar({ onControlTap }: ListingBottomBarProps) {
  return (
    <nav className="listing-bottom-bar" aria-label="Catalogue sort and filters">
      <button type="button" className="listing-bottom-bar__btn" onClick={onControlTap}>
        <SortIcon />
        <span className="listing-bottom-bar__stack">
          <span className="listing-bottom-bar__label">{COPY.screens.listing.sortByLabel}</span>
          <span className="listing-bottom-bar__sub">{COPY.screens.listing.sortByValue}</span>
        </span>
      </button>

      <button type="button" className="listing-bottom-bar__btn" onClick={onControlTap}>
        <span className="listing-bottom-bar__label">{COPY.screens.listing.categoryLabel}</span>
      </button>

      <button type="button" className="listing-bottom-bar__btn" onClick={onControlTap}>
        <FilterIcon />
        <span className="listing-bottom-bar__label">{COPY.screens.listing.filtersLabel}</span>
      </button>
    </nav>
  );
}
