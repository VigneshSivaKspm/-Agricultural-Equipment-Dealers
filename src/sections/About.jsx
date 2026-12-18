import showroomImg from '../assets/services/showroom.jpg';
import consultationFieldImg from '../assets/gallery/compact-field.jpg';
import SectionHeading from '../components/SectionHeading';

export default function About() {
  return (
    <section
      id="about"
      className="section-padding bg-warm-ivory bg-field-contours border-b border-machinery-border"
    >
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Editorial Storytelling Column */}
          <div data-aos="fade-up" className="lg:col-span-6 space-y-6">
            <SectionHeading
              eyebrow="About LEO Agro"
              title="Rooted in Agriculture. Driven by Progress."
            />

            <div className="border-l-4 border-harvest-gold pl-5 space-y-4 text-[16px] text-industrial-charcoal leading-relaxed">
              <p>
                LEO Agro is a demonstration agricultural equipment dealership concept built around the evolving needs of modern farming.
              </p>
              <p>
                Our concept brings together tractors, agricultural implements, crop-specific machinery, spare parts and equipment maintenance in one professionally organised dealership experience.
              </p>
              <p>
                We believe that agricultural machinery selection should begin with understanding the land, the crop, the farming operation and the practical requirements of the people working in the field.
              </p>
              <p className="text-muted-stone">
                From compact cultivation equipment to higher-capacity farm machinery, LEO Agro demonstrates how a modern dealership can support informed equipment selection and long-term machinery ownership.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
              <div className="p-5 rounded-[8px] bg-pure-white border border-machinery-border">
                <span className="block text-[11px] font-bold uppercase tracking-[0.14em] text-dark-gold">
                  Mission
                </span>
                <p className="mt-2 text-[14px] text-industrial-charcoal leading-relaxed">
                  To make agricultural machinery information, equipment selection and ownership support more accessible through a practical, farmer-focused dealership experience.
                </p>
              </div>
              <div className="p-5 rounded-[8px] bg-pure-white border border-machinery-border">
                <span className="block text-[11px] font-bold uppercase tracking-[0.14em] text-dark-gold">
                  Vision
                </span>
                <p className="mt-2 text-[14px] text-industrial-charcoal leading-relaxed">
                  To demonstrate a modern agricultural equipment dealership where technology, engineering knowledge and agricultural requirements come together to support the future of farming.
                </p>
              </div>
            </div>

            <blockquote className="p-6 rounded-[8px] bg-deep-forest text-warm-ivory border-l-4 border-harvest-gold">
              <p className="font-display-heading font-bold uppercase text-[26px] sm:text-[30px] leading-tight">
                &ldquo;Every field has a purpose. Every machine should serve it.&rdquo;
              </p>
              <footer className="mt-2 text-[12px] uppercase tracking-[0.12em] text-harvest-gold font-semibold">
                LEO Agro Brand Statement (Demonstration Concept)
              </footer>
            </blockquote>
          </div>

          {/* Editorial Photography Stack */}
          <div data-aos="fade-up" data-aos-delay="100" className="lg:col-span-6 space-y-5">
            <div className="relative rounded-[10px] overflow-hidden border border-machinery-border shadow-md aspect-[16/10]">
              <img
                src={showroomImg}
                alt="Illustrative agricultural machinery dealership yard and showroom building"
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <span className="absolute bottom-3 left-3 px-3 py-1 rounded-[4px] bg-deep-forest/85 text-warm-ivory text-[12px]">
                Illustrative dealership showroom photograph
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-stretch">
              <div className="sm:col-span-7 relative rounded-[10px] overflow-hidden border border-machinery-border shadow-sm aspect-[16/10]">
                <img
                  src={consultationFieldImg}
                  alt="Illustrative compact agricultural tractor paired with guarded rear implement"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="sm:col-span-5 p-5 rounded-[10px] bg-soft-sage border border-machinery-border flex flex-col justify-between">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-forest-green">
                    Practical Guidance
                  </span>
                  <h3 className="font-display-heading font-bold uppercase text-[24px] text-industrial-charcoal mt-1 leading-tight">
                    Built Around Real Field Needs
                  </h3>
                </div>
                <p className="text-[13px] text-muted-stone leading-relaxed mt-3">
                  Transparent machinery categories, implement compatibility basics and after-sales service clarity in one place.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
