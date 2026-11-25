import { useRef, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import type { ProductImage } from '../../types/models';
import { ChevronLeftIcon, ChevronRightIcon } from '../icons/Icons';
import { TryOnFab } from './TryOnFab';
import './Gallery.css';

interface GalleryProps {
  productId: string;
  images: readonly ProductImage[];
}

export function Gallery({ productId, images }: GalleryProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const reducedMotion = useReducedMotion();

  const goToSlide = (nextIndex: number) => {
    if (images.length === 0) {
      return;
    }
    const clamped = Math.max(0, Math.min(images.length - 1, nextIndex));
    setActiveIndex(clamped);

    const track = trackRef.current;
    if (track && typeof track.scrollTo === 'function') {
      track.scrollTo({
        left: clamped * track.clientWidth,
        behavior: reducedMotion ? 'auto' : 'smooth',
      });
    }
  };

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track || track.clientWidth <= 0) {
      return;
    }
    const index = Math.round(track.scrollLeft / track.clientWidth);
    if (index >= 0 && index < images.length && index !== activeIndex) {
      setActiveIndex(index);
    }
  };

  return (
    <div className="pdp-gallery" role="region" aria-label="Product gallery">
      <div
        ref={trackRef}
        className="pdp-gallery__track"
        onScroll={handleScroll}
        aria-label={`Product images, showing ${String(activeIndex + 1)} of ${String(images.length)}`}
      >
        {images.map((image) => (
          <div key={image.id} className="pdp-gallery__slide">
            <img
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              className="pdp-gallery__img"
            />
          </div>
        ))}
      </div>

      {images.length > 1 ? (
        <>
          <button
            type="button"
            className="pdp-gallery__arrow pdp-gallery__arrow--prev"
            onClick={() => {
              goToSlide(activeIndex - 1);
            }}
            disabled={activeIndex === 0}
            aria-label="Previous product image"
          >
            <ChevronLeftIcon />
          </button>

          <button
            type="button"
            className="pdp-gallery__arrow pdp-gallery__arrow--next"
            onClick={() => {
              goToSlide(activeIndex + 1);
            }}
            disabled={activeIndex === images.length - 1}
            aria-label="Next product image"
          >
            <ChevronRightIcon />
          </button>

          <span className="pdp-gallery__counter tabular-nums" aria-hidden="true">
            {`${String(activeIndex + 1)} / ${String(images.length)}`}
          </span>

          <div className="pdp-gallery__dots" role="tablist" aria-label="Select product image">
            {images.map((image, index) => (
              <button
                key={image.id}
                type="button"
                role="tab"
                aria-selected={index === activeIndex}
                aria-label={`View image ${String(index + 1)} of ${String(images.length)}`}
                className={`pdp-gallery__dot ${
                  index === activeIndex ? 'pdp-gallery__dot--active' : ''
                }`}
                onClick={() => {
                  goToSlide(index);
                }}
              />
            ))}
          </div>
        </>
      ) : null}

      <TryOnFab productId={productId} />
    </div>
  );
}
