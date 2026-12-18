import { useState } from 'react';
import SectionHeading from '../components/SectionHeading';
import CropTabs from '../components/CropTabs';
import { CROP_SOLUTIONS } from '../data/cropSolutions';

export default function CropSolutions() {
  const [activeCropId, setActiveCropId] = useState(CROP_SOLUTIONS[0].id);

  return (
    <section id="farm-solutions" className="section-padding bg-pure-white">
      <div className="section-container">
        <div data-aos="fade-up">
          <SectionHeading
            eyebrow="Crop-Specific Machinery Solutions"
            title="Different Crops. Different Challenges. The Right Machinery."
            description="Switch across major Indian crop categories to see illustrative equipment groupings commonly evaluated for field preparation, crop care and harvesting."
          />
        </div>

        <div data-aos="fade-up" data-aos-delay="100">
          <CropTabs
            crops={CROP_SOLUTIONS}
            activeId={activeCropId}
            onSelect={setActiveCropId}
          />
        </div>
      </div>
    </section>
  );
}
