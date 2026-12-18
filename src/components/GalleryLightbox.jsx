import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export default function GalleryLightbox({
  items,
  activeIndex,
  onClose,
  onChangeIndex
}) {
  const closeBtnRef = useRef(null);

  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < items.length;
  const activeItem = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    if (!isOpen) return undefined;
    const prevFocus = document.activeElement;
    document.body.style.overflow = 'hidden';

    const timer = setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 40);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % items.length);
      } else if (e.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
      if (prevFocus && typeof prevFocus.focus === 'function') {
        prevFocus.focus();
      }
    };
  }, [isOpen, activeIndex, items.length, onClose, onChangeIndex]);

  if (!isOpen || !activeItem) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-deep-forest/95 backdrop-blur-sm flex flex-col justify-between p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`Image gallery preview: ${activeItem.title}`}
      onClick={onClose}
    >
      <div
        className="flex items-center justify-between gap-4 text-warm-ivory max-w-6xl w-full mx-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-harvest-gold">
            {activeItem.category} &bull; {activeIndex + 1} / {items.length}
          </span>
          <h3 className="font-display-heading font-bold uppercase text-[24px] sm:text-[28px] leading-tight">
            {activeItem.title}
          </h3>
        </div>
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-[5px] border border-warm-ivory/30 text-warm-ivory hover:border-harvest-gold hover:text-harvest-gold transition-colors"
          aria-label="Close gallery lightbox"
        >
          <X className="w-6 h-6" aria-hidden="true" />
        </button>
      </div>

      <div
        className="relative flex-1 flex items-center justify-center max-w-6xl w-full mx-auto my-4"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() =>
            onChangeIndex((activeIndex - 1 + items.length) % items.length)
          }
          className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-[5px] bg-forest-green/80 border border-warm-ivory/25 text-warm-ivory hover:border-harvest-gold hover:text-harvest-gold mr-2 sm:mr-4 shrink-0"
          aria-label="Previous gallery image"
        >
          <ChevronLeft className="w-6 h-6" aria-hidden="true" />
        </button>

        <figure className="max-h-[72vh] flex flex-col items-center">
          <img
            src={activeItem.image}
            alt={activeItem.alt}
            className="max-h-[64vh] w-auto max-w-full object-contain rounded-[8px] border border-warm-ivory/20 shadow-2xl"
          />
          <figcaption className="mt-3 text-center text-[14px] text-warm-ivory/80 max-w-2xl">
            {activeItem.caption}
          </figcaption>
        </figure>

        <button
          type="button"
          onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
          className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-[5px] bg-forest-green/80 border border-warm-ivory/25 text-warm-ivory hover:border-harvest-gold hover:text-harvest-gold ml-2 sm:ml-4 shrink-0"
          aria-label="Next gallery image"
        >
          <ChevronRight className="w-6 h-6" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
