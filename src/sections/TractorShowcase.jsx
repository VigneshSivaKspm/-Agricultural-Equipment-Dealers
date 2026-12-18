import { ArrowRight, Filter } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import MachineryCard from '../components/MachineryCard';
import DemoNotice from '../components/DemoNotice';
import { TRACTORS, TRACTOR_FILTERS } from '../data/tractors';

export default function TractorShowcase({
  activeFilter,
  onFilterChange,
  onSelectTractor
}) {
  const flagship = TRACTORS.find((t) => t.isFlagship) || TRACTORS[TRACTORS.length - 1];

  const filteredTractors = TRACTORS.filter((tractor) => {
    if (activeFilter === 'All Machinery') return true;
    if (activeFilter === '2WD' || activeFilter === '4WD') {
      return tractor.drive === activeFilter;
    }
    return tractor.category === activeFilter;
  });

  return (
    <section id="machinery" className="section-padding bg-pure-white">
      <div className="section-container">
        <div
          data-aos="fade-up"
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6"
        >
          <SectionHeading
            eyebrow="Tractor & Machinery Showroom"
            title="Power That Works as Hard as You Do."
            description="Discover a diverse range of agricultural machinery concepts designed for different land sizes, field conditions, crop requirements and farming operations."
          />
          <DemoNotice
            text="All model names, specifications and prices are fictional demonstration data."
            className="shrink-0"
          />
        </div>

        {/* Oversized Flagship Tractor Showcase */}
        <div
          data-aos="fade-up"
          data-aos-delay="80"
          className="mt-10 rounded-[10px] bg-deep-forest bg-engineering-grid text-warm-ivory border border-forest-green overflow-hidden shadow-xl"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 p-6 sm:p-10 lg:p-12 order-2 lg:order-1">
              <div className="flex items-center gap-3">
                <span className="px-2.5 py-1 rounded-[4px] bg-harvest-gold text-deep-forest text-[11px] font-bold uppercase tracking-[0.12em]">
                  Flagship Concept
                </span>
                <span className="text-[12px] text-warm-ivory/75 font-medium">
                  {flagship.drive} &bull; {flagship.category}
                </span>
              </div>

              <div className="mt-4 flex items-baseline gap-4 flex-wrap">
                <span className="font-display-heading font-extrabold text-[56px] sm:text-[72px] leading-none text-harvest-gold">
                  {flagship.hp}
                </span>
                <h3 className="font-display-heading font-bold uppercase text-[34px] sm:text-[42px] leading-none text-warm-ivory">
                  {flagship.name}
                </h3>
              </div>

              <p className="mt-4 text-[15px] sm:text-[16px] text-warm-ivory/82 leading-relaxed">
                {flagship.description}
              </p>

              <dl className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-4 pt-5 border-t border-warm-ivory/15 text-[13px]">
                <div>
                  <dt className="text-warm-ivory/60 uppercase tracking-wider text-[11px]">
                    Transmission
                  </dt>
                  <dd className="font-semibold text-warm-ivory mt-0.5">
                    {flagship.specs.transmission}
                  </dd>
                </div>
                <div>
                  <dt className="text-warm-ivory/60 uppercase tracking-wider text-[11px]">
                    Hydraulic Lift
                  </dt>
                  <dd className="font-semibold text-warm-ivory mt-0.5">
                    {flagship.specs.hydraulicLift}
                  </dd>
                </div>
                <div>
                  <dt className="text-warm-ivory/60 uppercase tracking-wider text-[11px]">
                    Illustrative Price
                  </dt>
                  <dd className="font-display-heading font-bold text-[22px] text-harvest-gold leading-none mt-0.5">
                    {flagship.price}
                  </dd>
                </div>
              </dl>

              <div className="mt-7">
                <button
                  type="button"
                  onClick={() => onSelectTractor(flagship)}
                  className="inline-flex items-center gap-2.5 min-h-[48px] px-6 py-3 rounded-[5px] bg-harvest-gold text-deep-forest font-bold text-[15px] hover:bg-[#dfb94e] transition-colors"
                >
                  <span>View Specifications</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 p-4 sm:p-8 lg:p-10 order-1 lg:order-2">
              <div className="relative rounded-[8px] overflow-hidden border border-warm-ivory/15 bg-forest-green/40 aspect-[16/10]">
                <img
                  src={flagship.image}
                  alt={flagship.alt}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-[4px] bg-deep-forest/85 text-warm-ivory/90 text-[11px] font-medium">
                  Illustrative showroom machinery photograph
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Local Presentation Filter Controls */}
        <div
          data-aos="fade-up"
          className="mt-12 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-5 border-b border-machinery-border"
        >
          <div className="flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.1em] text-forest-green">
            <Filter className="w-4 h-4" aria-hidden="true" />
            <span>Filter Demonstration Lineup</span>
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Filter tractor catalogue"
          >
            {TRACTOR_FILTERS.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onFilterChange(filter)}
                  className={`min-h-[40px] px-3.5 py-1.5 rounded-[5px] text-[13px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-harvest-gold ${
                    active
                      ? 'bg-forest-green text-warm-ivory'
                      : 'bg-warm-ivory text-industrial-charcoal border border-machinery-border hover:border-machinery-green'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Filtered Tractor Grid */}
        <div
          data-aos="fade-up"
          data-aos-delay="100"
          className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredTractors.map((tractor) => (
            <MachineryCard
              key={tractor.id}
              tractor={tractor}
              onViewSpecs={onSelectTractor}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
