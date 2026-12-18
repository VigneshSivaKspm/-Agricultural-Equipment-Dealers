import { AlertTriangle } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import ImplementCard from '../components/ImplementCard';
import { IMPLEMENTS } from '../data/implements';

export default function ImplementCatalogue({
  highlightedImplementId,
  onInspectImplement
}) {
  const featuredImplements = IMPLEMENTS.filter((item) => item.featured);
  const standardImplements = IMPLEMENTS.filter((item) => !item.featured);

  return (
    <section
      id="implements"
      className="section-padding bg-warm-ivory border-y border-machinery-border"
    >
      <div className="section-container">
        <div
          data-aos="fade-up"
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6"
        >
          <SectionHeading
            eyebrow="Agricultural Implement Catalogue"
            title="The Right Implement Changes the Way You Work."
            description="Explore 12 illustrative soil-preparation, sowing, crop-application, harvesting and farm-transport implement concepts structured for modern farming operations."
          />
          <p className="text-[13px] font-semibold text-muted-stone shrink-0">
            12 Implement Categories (Illustrative)
          </p>
        </div>

        {/* Editorial Spotlight Pairings (Larger Split Layout) */}
        <div
          data-aos="fade-up"
          data-aos-delay="80"
          className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {featuredImplements.map((item) => (
            <ImplementCard
              key={item.id}
              item={item}
              highlighted={highlightedImplementId === item.id}
              onInspect={onInspectImplement}
            />
          ))}
        </div>

        {/* Secondary Structured Implement Band on Soft Sage Container */}
        <div
          data-aos="fade-up"
          data-aos-delay="120"
          className="mt-8 p-5 sm:p-8 rounded-[10px] bg-soft-sage border border-machinery-border"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-6">
            <h3 className="font-display-heading font-bold uppercase text-[26px] text-forest-green">
              Specialised Tillage, Sowing, Harvesting &amp; Haulage Implements
            </h3>
            <span className="text-[12px] font-semibold text-muted-stone">
              Illustrative specifications
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {standardImplements.map((item) => (
              <ImplementCard
                key={item.id}
                item={item}
                highlighted={highlightedImplementId === item.id}
                onInspect={onInspectImplement}
              />
            ))}
          </div>
        </div>

        {/* Prominent Compatibility Disclaimer */}
        <div
          data-aos="fade-up"
          className="mt-8 p-5 rounded-[8px] bg-pure-white border-l-4 border-harvest-gold border border-machinery-border flex items-start gap-3.5 shadow-sm"
          role="note"
        >
          <AlertTriangle
            className="w-5 h-5 text-dark-gold shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <p className="text-[14px] text-industrial-charcoal leading-relaxed font-medium">
            Equipment specifications and compatibility are illustrative. Actual selection must consider tractor PTO power, hitch category, hydraulic requirements, lifting capacity, terrain and manufacturer recommendations.
          </p>
        </div>
      </div>
    </section>
  );
}
