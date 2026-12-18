import SectionHeading from '../components/SectionHeading';
import EquipmentSelector from '../components/EquipmentSelector';

export default function EquipmentGuide() {
  return (
    <section
      id="equipment-guide"
      className="section-padding bg-warm-ivory bg-field-contours border-b border-machinery-border"
    >
      <div className="section-container">
        <div data-aos="fade-up">
          <SectionHeading
            eyebrow="Interactive Equipment Selection Guide"
            title="Find Machinery That Fits Your Farm."
            description="Select your landholding size, crop category, primary operation and field terrain to explore illustrative machinery groupings and compatibility reminders."
          />
        </div>

        <div data-aos="fade-up" data-aos-delay="100" className="mt-10">
          <EquipmentSelector />
        </div>
      </div>
    </section>
  );
}
