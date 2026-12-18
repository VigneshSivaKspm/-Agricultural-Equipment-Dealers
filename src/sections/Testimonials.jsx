import { Quote } from 'lucide-react';
import paddyLandscapeImg from '../assets/crops/paddy-salem.jpg';
import SectionHeading from '../components/SectionHeading';
import DemoNotice from '../components/DemoNotice';
import { TESTIMONIALS } from '../data/testimonials';

export default function Testimonials() {
  const featured = TESTIMONIALS.find((t) => t.featured) || TESTIMONIALS[0];
  const supporting = TESTIMONIALS.filter((t) => t.id !== featured.id);

  return (
    <section className="section-padding bg-warm-ivory border-b border-machinery-border">
      <div className="section-container">
        <div
          data-aos="fade-up"
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6"
        >
          <SectionHeading
            eyebrow="Sample Customer Testimonials"
            title="Built Around the People Who Work the Land."
          />
          <DemoNotice
            text="Fictional demonstration testimonials — not verified customer reviews."
            className="shrink-0"
          />
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Featured Quote + Landscape Visual */}
          <div
            data-aos="fade-up"
            className="lg:col-span-7 bg-deep-forest text-warm-ivory rounded-[10px] overflow-hidden border border-forest-green flex flex-col justify-between"
          >
            <div className="relative h-52 sm:h-60 overflow-hidden">
              <img
                src={paddyLandscapeImg}
                alt="Green paddy cultivation landscape in Tamil Nadu"
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-deep-forest via-deep-forest/40 to-transparent" />
              <span className="absolute top-4 left-4 px-2.5 py-1 rounded-[4px] bg-harvest-gold text-deep-forest text-[11px] font-bold uppercase tracking-[0.12em]">
                Sample Testimonial 01
              </span>
            </div>

            <div className="p-6 sm:p-8">
              <Quote className="w-8 h-8 text-harvest-gold mb-3" aria-hidden="true" />
              <blockquote className="font-display-heading font-semibold text-[25px] sm:text-[30px] leading-snug text-warm-ivory">
                &ldquo;{featured.quote}&rdquo;
              </blockquote>
              <p className="mt-5 pt-4 border-t border-warm-ivory/15 text-[14px] font-semibold text-harvest-gold">
                &mdash; {featured.author},{' '}
                <span className="text-warm-ivory/80 font-normal">{featured.role}</span>
              </p>
            </div>
          </div>

          {/* Supporting Sample Quotes */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {supporting.map((item, idx) => (
              <article
                key={item.id}
                data-aos="fade-up"
                data-aos-delay={(idx + 1) * 80}
                className="flex-1 bg-pure-white border border-machinery-border rounded-[10px] p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <Quote className="w-6 h-6 text-machinery-green" aria-hidden="true" />
                    <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-muted-stone">
                      Sample Testimonial 0{idx + 2}
                    </span>
                  </div>
                  <blockquote className="text-[16px] text-industrial-charcoal leading-relaxed font-medium">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                </div>
                <p className="mt-5 pt-3 border-t border-machinery-border text-[14px] font-semibold text-forest-green">
                  &mdash; {item.author},{' '}
                  <span className="text-muted-stone font-normal">{item.role}</span>
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
