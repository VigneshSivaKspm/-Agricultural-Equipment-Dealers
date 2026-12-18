import { CalendarDays } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { SEASONAL_GUIDE } from '../data/seasonalGuide';

export default function SeasonalGuide() {
  return (
    <section
      id="seasonal-guide"
      className="section-padding bg-pure-white border-b border-machinery-border"
    >
      <div className="section-container">
        <div
          data-aos="fade-up"
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6"
        >
          <SectionHeading
            eyebrow="Seasonal Farming Equipment Guide"
            title="Be Ready for Every Farming Season."
            description="Plan machinery readiness across operational phases rather than fixed dates — because agricultural calendars vary by crop, geography, rainfall, irrigation and local farming practices."
          />
          <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-[5px] bg-soft-sage border border-machinery-border text-[13px] font-semibold text-forest-green shrink-0">
            <CalendarDays className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Operation-Based Field Calendar</span>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {SEASONAL_GUIDE.map((panel, idx) => (
            <article
              key={panel.id}
              data-aos="fade-up"
              data-aos-delay={idx * 70}
              className="group rounded-[10px] overflow-hidden border border-machinery-border bg-warm-ivory flex flex-col sm:flex-row"
            >
              <div className="sm:w-[44%] aspect-[16/10] sm:aspect-auto overflow-hidden bg-soft-sage/60">
                <img
                  src={panel.image}
                  alt={panel.alt}
                  loading="lazy"
                  className="w-full h-full object-cover machinery-image-zoom"
                />
              </div>

              <div className="sm:w-[56%] p-6 flex flex-col justify-between">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-dark-gold">
                    {panel.phase}
                  </span>
                  <h3 className="font-display-heading font-bold uppercase text-[26px] text-industrial-charcoal mt-1 leading-tight">
                    {panel.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] text-muted-stone leading-relaxed">
                    {panel.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-machinery-border">
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-forest-green mb-2">
                    Equipment Categories
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {panel.equipment.map((eq) => (
                      <span
                        key={eq}
                        className="px-2.5 py-1 rounded-[4px] bg-pure-white border border-machinery-border text-[12px] font-semibold text-industrial-charcoal"
                      >
                        {eq}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
