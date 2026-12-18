import { ShieldAlert } from 'lucide-react';
import workshopYardImg from '../assets/services/dealership-yard.jpg';
import SectionHeading from '../components/SectionHeading';
import Button from '../components/Button';
import { SERVICES } from '../data/services';

export default function Services() {
  return (
    <section
      id="service"
      className="section-padding bg-soft-sage border-b border-machinery-border"
    >
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Sticky Editorial Left Column */}
          <div data-aos="fade-up" className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <SectionHeading
              eyebrow="Maintenance & After-Sales Services"
              title="Your Work Doesn't Stop. Neither Should Your Support."
              description="Discover how a structured agricultural service bay supports seasonal preparedness, hydraulic health, implement matching and routine tractor care."
            />

            <div className="relative rounded-[10px] overflow-hidden border border-machinery-border shadow-md aspect-[16/10]">
              <img
                src={workshopYardImg}
                alt="Illustrative agricultural dealership service facility and machinery yard"
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-[4px] bg-deep-forest/85 text-warm-ivory text-[11px]">
                Illustrative service bay &amp; dealership yard
              </span>
            </div>

            <div
              className="p-4 rounded-[6px] bg-pure-white border-l-4 border-harvest-gold border border-machinery-border flex items-start gap-3"
              role="note"
            >
              <ShieldAlert
                className="w-5 h-5 text-dark-gold shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <p className="text-[13px] text-industrial-charcoal leading-relaxed">
                Machinery servicing should be performed according to manufacturer instructions by appropriately trained personnel. Always follow applicable safety procedures.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <Button href="#contact" variant="primary">
                Discover Service Support
              </Button>
              <span className="text-[12px] text-muted-stone font-medium">
                All service availability remains illustrative.
              </span>
            </div>
          </div>

          {/* Numbered 01-10 Technical Service Index */}
          <div data-aos="fade-up" data-aos-delay="100" className="lg:col-span-7">
            <div className="bg-pure-white rounded-[10px] border border-machinery-border divide-y divide-machinery-border shadow-sm">
              {SERVICES.map((service) => (
                <div
                  key={service.number}
                  className="p-5 sm:p-6 flex items-start gap-4 sm:gap-6 hover:bg-warm-ivory/60 transition-colors"
                >
                  <span className="font-display-heading font-extrabold text-[28px] sm:text-[32px] leading-none text-dark-gold shrink-0 w-10">
                    {service.number}
                  </span>
                  <div>
                    <h3 className="font-display-heading font-bold uppercase text-[22px] sm:text-[24px] text-forest-green leading-tight">
                      {service.title}
                    </h3>
                    <p className="mt-1.5 text-[14px] sm:text-[15px] text-muted-stone leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
