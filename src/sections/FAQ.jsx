import faqMachineryImg from '../assets/gallery/ploughing-india.jpg';
import SectionHeading from '../components/SectionHeading';
import FAQAccordion from '../components/FAQAccordion';
import { FAQS } from '../data/faqs';

export default function FAQ() {
  return (
    <section id="faq" className="section-padding bg-pure-white">
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div data-aos="fade-up" className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <SectionHeading
              eyebrow="Frequently Asked Questions"
              title="Practical Answers for Better Equipment Decisions."
              description="Clear, educational answers covering tractor horsepower selection, 2WD vs 4WD, implement matching, servicing intervals and demonstration enquiries."
            />

            <div className="rounded-[10px] overflow-hidden border border-machinery-border aspect-[16/10] shadow-sm">
              <img
                src={faqMachineryImg}
                alt="Illustrative tractor operating in cultivated agricultural field"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>

            <p className="text-[13px] text-muted-stone leading-relaxed">
              Information presented here is general educational guidance for demonstration purposes and does not replace equipment manuals or professional assessment.
            </p>
          </div>

          <div data-aos="fade-up" data-aos-delay="80" className="lg:col-span-7">
            <FAQAccordion items={FAQS} />
          </div>
        </div>
      </div>
    </section>
  );
}
