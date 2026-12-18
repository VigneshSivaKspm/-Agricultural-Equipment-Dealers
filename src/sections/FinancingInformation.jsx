import { CheckCircle2, Info } from 'lucide-react';
import ownershipImg from '../assets/gallery/agritechnica-tractor.jpg';
import SectionHeading from '../components/SectionHeading';
import Button from '../components/Button';
import DemoNotice from '../components/DemoNotice';

const PURCHASE_PATHWAYS = [
  'Direct purchase',
  'Agricultural equipment loans',
  'Bank financing',
  'Eligible institutional financing',
  'Equipment rental or custom hiring arrangements'
];

const SCHEME_AWARENESS = [
  'Eligibility may depend on the applicant and location.',
  'Supported equipment categories may vary.',
  'Subsidy availability may change.',
  'Application procedures depend on the relevant authority.',
  'Approval is not guaranteed.',
  'Official scheme information should be verified before making a purchase.'
];

export default function FinancingInformation() {
  return (
    <section className="section-padding bg-warm-ivory border-b border-machinery-border">
      <div className="section-container">
        <div
          data-aos="fade-up"
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6"
        >
          <SectionHeading
            eyebrow="Financing & Subsidy Awareness"
            title="Understand Your Equipment Purchase Options."
            description="Evaluating machinery ownership involves comparing purchase pathways alongside total operating costs, seasonal usage and verified scheme criteria."
          />
          <DemoNotice
            text="General demonstration information only — no loan or subsidy applications are collected."
            className="shrink-0"
          />
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Financing Overview */}
          <div
            data-aos="fade-up"
            className="lg:col-span-4 bg-pure-white border border-machinery-border rounded-[10px] p-6 sm:p-7 flex flex-col justify-between"
          >
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-dark-gold">
                Ownership &amp; Purchase Pathways
              </span>
              <h3 className="font-display-heading font-bold uppercase text-[28px] text-forest-green mt-1">
                Common Evaluation Routes
              </h3>
              <p className="mt-2.5 text-[14px] text-muted-stone leading-relaxed">
                Agricultural machinery purchases may involve several formal or operational arrangements depending on farm scale and institutional eligibility:
              </p>

              <ul className="mt-5 space-y-2.5">
                {PURCHASE_PATHWAYS.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-[14px] font-medium text-industrial-charcoal"
                  >
                    <CheckCircle2
                      className="w-4 h-4 text-machinery-green shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 pt-5 border-t border-machinery-border">
              <Button href="#contact" variant="secondaryLight" className="w-full">
                Explore Equipment Purchase Considerations
              </Button>
            </div>
          </div>

          {/* Government Scheme Awareness */}
          <div
            data-aos="fade-up"
            data-aos-delay="80"
            className="lg:col-span-4 bg-deep-forest text-warm-ivory rounded-[10px] p-6 sm:p-7 flex flex-col justify-between border border-forest-green"
          >
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-harvest-gold">
                Educational Awareness
              </span>
              <h3 className="font-display-heading font-bold uppercase text-[28px] text-warm-ivory mt-1">
                Government Scheme Considerations
              </h3>
              <p className="mt-2.5 text-[14px] text-warm-ivory/80 leading-relaxed">
                Before relying on agricultural mechanisation support programmes, buyers should carefully review official state or central notifications:
              </p>

              <ul className="mt-5 space-y-2.5 text-[14px] text-warm-ivory/88">
                {SCHEME_AWARENESS.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-harvest-gold mt-2 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="mt-6 pt-4 border-t border-warm-ivory/15 flex items-start gap-2 text-[12px] text-warm-ivory/75">
              <Info className="w-4 h-4 text-harvest-gold shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                LEO Agro makes no subsidy percentage claims or financing approvals on this demonstration site.
              </span>
            </p>
          </div>

          {/* Restrained Ownership Visual */}
          <div
            data-aos="fade-up"
            data-aos-delay="140"
            className="lg:col-span-4 relative rounded-[10px] overflow-hidden border border-machinery-border min-h-[300px]"
          >
            <img
              src={ownershipImg}
              alt="Illustrative agricultural tractor chassis showcase"
              loading="lazy"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-deep-forest/85 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 text-warm-ivory">
              <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-harvest-gold">
                Long-Term Value
              </span>
              <p className="text-[14px] text-warm-ivory/90 mt-1 leading-snug">
                Evaluate fuel efficiency, parts availability, warranty terms and service support alongside upfront cost.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
