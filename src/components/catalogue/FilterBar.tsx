import { COPY } from '../../data/copy';
import { ChevronDownIcon, FilterIcon } from '../icons/Icons';
import './FilterBar.css';

interface FilterBarProps {
  onFilterTap: () => void;
}

export function FilterBar({ onFilterTap }: FilterBarProps) {
  return (
    <div className="filter-bar" role="region" aria-label={COPY.screens.listing.filtersLabel}>
      <button
        type="button"
        className="filter-bar__chip filter-bar__chip--icon"
        onClick={onFilterTap}
        aria-label={COPY.screens.listing.filtersLabel}
      >
        <FilterIcon />
      </button>

      {COPY.screens.listing.filterChips.map((chipLabel, index) => (
        <button key={chipLabel} type="button" className="filter-bar__chip" onClick={onFilterTap}>
          <span>{chipLabel}</span>
          {index > 0 ? <ChevronDownIcon /> : null}
        </button>
      ))}
    </div>
  );
}
