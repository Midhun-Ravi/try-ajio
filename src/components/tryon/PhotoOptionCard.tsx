import type { ProductImage } from '../../types/models';
import './PhotoOptionCard.css';

interface PhotoOptionCardProps {
  title: string;
  subtitle: string;
  selectedNote?: string;
  selected: boolean;
  thumbnail?: ProductImage;
  onSelect: () => void;
}

export function PhotoOptionCard({
  title,
  subtitle,
  selectedNote,
  selected,
  thumbnail,
  onSelect,
}: PhotoOptionCardProps) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      className={`photo-option-card ${selected ? 'photo-option-card--selected' : ''}`}
      onClick={onSelect}
    >
      <span className="photo-option-card__radio" aria-hidden="true">
        <span className="photo-option-card__radio-dot" />
      </span>

      {thumbnail ? (
        <img
          src={thumbnail.src}
          alt={thumbnail.alt}
          width={thumbnail.width}
          height={thumbnail.height}
          className="photo-option-card__thumb"
        />
      ) : null}

      <span className="photo-option-card__content">
        <span className="photo-option-card__title">{title}</span>
        <span className="photo-option-card__subtitle">{subtitle}</span>
        {selected && selectedNote ? (
          <span className="photo-option-card__note">{selectedNote}</span>
        ) : null}
      </span>
    </button>
  );
}
