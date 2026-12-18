import SectionHeading from '../components/SectionHeading';
import EquipmentCategory from '../components/EquipmentCategory';
import { EQUIPMENT_CATEGORIES } from '../data/categories';

export default function EquipmentCategories({
  selectedCategoryId,
  onSelectCategory
}) {
  return (
    <section className="section-padding bg-warm-ivory bg-field-contours border-b border-machinery-border">
      <div className="section-container">
        <div
          data-aos="fade-up"
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6"
        >
          <SectionHeading
            eyebrow="Equipment Category Navigator"
            title="Find the Right Equipment for Every Field."
            description="Select any machinery category below to navigate directly to relevant demonstration tractors, agricultural implements or crop-specific solutions."
          />
          <p className="text-[13px] font-semibold text-muted-stone shrink-0">
            8 Core Mechanisation Categories (Illustrative)
          </p>
        </div>

        <div
          data-aos="fade-up"
          data-aos-delay="100"
          className="mt-10 grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3.5 sm:gap-5"
        >
          {EQUIPMENT_CATEGORIES.map((category) => (
            <EquipmentCategory
              key={category.id}
              category={category}
              isSelected={selectedCategoryId === category.id}
              onSelect={onSelectCategory}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
