import SectionHeading from '../components/SectionHeading';
import SpecificationTable from '../components/SpecificationTable';
import DemoNotice from '../components/DemoNotice';
import {
  COMPARISON_MODELS,
  TECHNICAL_EXPLANATIONS
} from '../data/tractors';

export default function MachineryComparison({ onSelectModelById }) {
  return (
    <section className="section-padding bg-forest-green text-warm-ivory bg-field-contours-dark">
      <div className="section-container">
        <div
          data-aos="fade-up"
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6"
        >
          <SectionHeading
            theme="dark"
            eyebrow="Machinery Specification Comparison"
            title="Compare Power. Understand Performance."
            description="Compare key tractor configuration parameters side by side and understand what each specification means for real-world implement matching and field conditions."
          />
          <DemoNotice
            variant="dark"
            text="All values are fictional demonstration specifications — not verified engineering performance."
            className="shrink-0"
          />
        </div>

        <div data-aos="fade-up" data-aos-delay="80" className="mt-10">
          <SpecificationTable
            models={COMPARISON_MODELS}
            onSelectModel={onSelectModelById}
          />
        </div>

        {/* Non-Technical Specification Guide */}
        <div
          data-aos="fade-up"
          data-aos-delay="120"
          className="mt-12 bg-deep-forest/80 border border-warm-ivory/15 rounded-[10px] p-6 sm:p-8"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-5 border-b border-warm-ivory/15">
            <h3 className="font-display-heading font-bold uppercase text-[26px] sm:text-[30px] text-harvest-gold">
              Understanding Key Machinery Specifications
            </h3>
            <span className="text-[12px] text-warm-ivory/70">
              Plain-language buyer reference
            </span>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TECHNICAL_EXPLANATIONS.map((item) => (
              <div
                key={item.term}
                className="border-l-2 border-harvest-gold/70 pl-4 py-1"
              >
                <h4 className="font-semibold text-[15px] text-warm-ivory">
                  {item.term}
                </h4>
                <p className="mt-1.5 text-[13px] sm:text-[14px] text-warm-ivory/78 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
