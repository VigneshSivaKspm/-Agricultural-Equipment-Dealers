import { useState } from 'react';
import { Maximize2 } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import DemoNotice from '../components/DemoNotice';
import GalleryLightbox from '../components/GalleryLightbox';
import { GALLERY_ITEMS } from '../data/gallery';

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState(null);

  const heroItem = GALLERY_ITEMS[0];
  const portraitPair = GALLERY_ITEMS.slice(1, 3);
  const detailItems = GALLERY_ITEMS.slice(3);

  return (
    <section
      id="gallery"
      className="section-padding bg-soft-sage border-b border-machinery-border"
    >
      <div className="section-container">
        <div
          data-aos="fade-up"
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6"
        >
          <SectionHeading
            eyebrow="Machinery & Field Demonstration Gallery"
            title="Engineering in Action."
            description="Browse illustrative machinery and field demonstration photographs across tillage, compact cultivation, sowing, harvesting, servicing and water management."
          />
          <DemoNotice
            text="Illustrative machinery and field demonstration photographs — not verified dealership projects."
            className="shrink-0"
          />
        </div>

        {/* Asymmetric Editorial Gallery Grid */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5">
          {/* Large Cinematic Landscape Feature */}
          <button
            type="button"
            data-aos="zoom-in"
            onClick={() => setActiveIndex(0)}
            className="lg:col-span-8 group relative rounded-[10px] overflow-hidden border border-machinery-border min-h-[280px] sm:min-h-[380px] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-harvest-gold"
            aria-label={`Open lightbox: ${heroItem.title}`}
          >
            <img
              src={heroItem.image}
              alt={heroItem.alt}
              loading="lazy"
              className="w-full h-full object-cover machinery-image-zoom"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-deep-forest/90 via-deep-forest/20 to-transparent" />
            <div className="absolute top-3.5 right-3.5 w-10 h-10 rounded-[5px] bg-deep-forest/80 text-harvest-gold flex items-center justify-center opacity-85 group-hover:opacity-100 transition-opacity">
              <Maximize2 className="w-4 h-4" aria-hidden="true" />
            </div>
            <div className="absolute bottom-4 left-4 right-4 text-warm-ivory">
              <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-harvest-gold">
                {heroItem.category}
              </span>
              <h3 className="font-display-heading font-bold uppercase text-[26px] sm:text-[32px] leading-tight mt-0.5">
                {heroItem.title}
              </h3>
            </div>
          </button>

          {/* Two Supporting Stacked Portrait / Vertical-Ratio Panels */}
          <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 sm:gap-5">
            {portraitPair.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                data-aos="zoom-in"
                data-aos-delay={(idx + 1) * 60}
                onClick={() => setActiveIndex(idx + 1)}
                className="group relative rounded-[10px] overflow-hidden border border-machinery-border min-h-[180px] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-harvest-gold"
                aria-label={`Open lightbox: ${item.title}`}
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  className="w-full h-full object-cover machinery-image-zoom"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-deep-forest/85 via-deep-forest/15 to-transparent" />
                <div className="absolute top-3 right-3 w-9 h-9 rounded-[5px] bg-deep-forest/80 text-harvest-gold flex items-center justify-center opacity-80 group-hover:opacity-100">
                  <Maximize2 className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="absolute bottom-3.5 left-3.5 right-3.5 text-warm-ivory">
                  <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-harvest-gold">
                    {item.category}
                  </span>
                  <h3 className="font-display-heading font-bold uppercase text-[20px] leading-tight">
                    {item.title}
                  </h3>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Alternating Detail Strip */}
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {detailItems.map((item, idx) => {
            const galleryIdx = idx + 3;
            const isWide = idx === 0 || idx === 5;
            return (
              <button
                key={item.id}
                type="button"
                data-aos="fade-up"
                data-aos-delay={(idx % 4) * 50}
                onClick={() => setActiveIndex(galleryIdx)}
                className={`group relative rounded-[8px] overflow-hidden border border-machinery-border aspect-[16/10] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-harvest-gold ${
                  isWide ? 'lg:col-span-2 lg:aspect-[21/10]' : ''
                }`}
                aria-label={`Open lightbox: ${item.title}`}
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  className="w-full h-full object-cover machinery-image-zoom"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-deep-forest/88 via-deep-forest/15 to-transparent" />
                <div className="absolute top-3 right-3 w-8 h-8 rounded-[4px] bg-deep-forest/80 text-harvest-gold flex items-center justify-center opacity-80 group-hover:opacity-100">
                  <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                </div>
                <div className="absolute bottom-3 left-3.5 right-3.5 text-warm-ivory">
                  <span className="text-[10px] font-bold uppercase tracking-[0.1em] text-harvest-gold">
                    {item.category}
                  </span>
                  <h3 className="font-display-heading font-bold uppercase text-[19px] leading-tight">
                    {item.title}
                  </h3>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <GalleryLightbox
        items={GALLERY_ITEMS}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onChangeIndex={setActiveIndex}
      />
    </section>
  );
}
