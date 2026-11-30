import { useRef, useState } from 'react';

const prefersReducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/**
 * Photo carousel that fills its box: swipe or scroll sideways (snaps to each photo), or use the arrows and dots.
 * With a single image it renders just that image.
 * `images`: [{ imageUrl, imageAlt, imagePosition? }]; `label` names the set for screen readers.
 * `priority`: load the first photo straight away (for an image at the top of the page).
 */
export default function ImageCarousel({ images, label, priority = false }) {
  const trackRef = useRef(null);
  const [active, setActive] = useState(0);
  const multiple = images.length > 1;

  function goTo(index) {
    const track = trackRef.current;
    const next = (index + images.length) % images.length;
    track.scrollTo({ left: next * track.clientWidth, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  }

  function handleScroll() {
    const track = trackRef.current;
    setActive(Math.round(track.scrollLeft / track.clientWidth));
  }

  const arrowClass =
    'absolute top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/90 text-brand-800 shadow-sm flex items-center justify-center ' +
    'hover:bg-white transition-opacity focus-visible:opacity-100 ' +
    '[@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover/carousel:opacity-100';

  return (
    <div
      className="group/carousel relative h-full"
      role={multiple ? 'region' : undefined}
      aria-roledescription={multiple ? 'carousel' : undefined}
      aria-label={multiple ? `${label} photos` : undefined}
    >
      <div
        ref={trackRef}
        onScroll={multiple ? handleScroll : undefined}
        className="flex h-full overflow-x-auto snap-x snap-mandatory overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {images.map((image, index) => (
          <img
            key={image.imageUrl}
            src={image.imageUrl}
            alt={image.imageAlt}
            loading={priority && index === 0 ? 'eager' : 'lazy'}
            fetchPriority={priority && index === 0 ? 'high' : undefined}
            className="w-full h-full shrink-0 snap-start object-cover"
            style={image.imagePosition ? { objectPosition: image.imagePosition } : undefined}
          />
        ))}
      </div>

      {multiple && (
        <>
          <button type="button" onClick={() => goTo(active - 1)} aria-label="Previous photo" className={`${arrowClass} left-2`}>
            <i className="fa-solid fa-chevron-left text-xs" aria-hidden="true" />
          </button>
          <button type="button" onClick={() => goTo(active + 1)} aria-label="Next photo" className={`${arrowClass} right-2`}>
            <i className="fa-solid fa-chevron-right text-xs" aria-hidden="true" />
          </button>

          <div className="absolute bottom-2 inset-x-0 flex justify-center gap-0.5">
            {images.map((image, index) => (
              <button
                key={image.imageUrl}
                type="button"
                onClick={() => goTo(index)}
                aria-label={`Show photo ${index + 1} of ${images.length}`}
                aria-current={index === active ? 'true' : undefined}
                className="p-1"
              >
                <span
                  className={`block h-1.5 rounded-full shadow-sm transition-all ${
                    index === active ? 'w-4 bg-white' : 'w-1.5 bg-white/60'
                  }`}
                />
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
