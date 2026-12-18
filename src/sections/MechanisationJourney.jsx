import SectionHeading from '../components/SectionHeading';

const STAGES = [
  {
    number: '01',
    title: 'Land Preparation',
    equipment: ['Tractors', 'Ploughs', 'Cultivators', 'Disc harrows', 'Rotavators'],
    description:
      'Prepare the soil using machinery appropriate to field conditions and cultivation requirements.'
  },
  {
    number: '02',
    title: 'Sowing and Planting',
    equipment: ['Seed drills', 'Planters', 'Transplanters'],
    description:
      'Explore machinery supporting controlled seed placement and crop establishment.'
  },
  {
    number: '03',
    title: 'Crop Management',
    equipment: ['Sprayers', 'Inter-row cultivators', 'Irrigation equipment'],
    description:
      'Present equipment categories supporting crop maintenance and agricultural water management.'
  },
  {
    number: '04',
    title: 'Harvesting',
    equipment: ['Reapers', 'Harvesters', 'Crop-specific threshers'],
    description:
      'Show machinery concepts designed for appropriate crop harvesting and post-harvest operations.'
  },
  {
    number: '05',
    title: 'Transportation',
    equipment: [
      'Tractors',
      'Agricultural trailers',
      'Suitable material-handling equipment'
    ],
    description:
      'Explore equipment used to move agricultural materials and harvested produce.'
  }
];

export default function MechanisationJourney() {
  return (
    <section className="section-padding bg-deep-forest text-warm-ivory bg-field-contours-dark overflow-hidden">
      <div className="section-container">
        <div
          data-aos="fade-up"
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6"
        >
          <SectionHeading
            theme="dark"
            eyebrow="Farm Mechanisation Journey"
            title="From the First Furrow to the Final Harvest."
            description="Every agricultural stage places distinct demands on power, traction, implement precision and seasonal timing."
          />
          <span className="text-[12px] font-semibold uppercase tracking-[0.12em] text-harvest-gold shrink-0">
            5-Stage Field Progression
          </span>
        </div>

        {/* Original Lightweight Horizontal Agricultural Progression SVG (Desktop) */}
        <div
          data-aos="fade-up"
          data-aos-delay="80"
          className="hidden lg:block mt-10 mb-6"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 1200 110"
            className="w-full h-auto"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Horizon and Cultivated Furrow Line */}
            <path
              d="M20 78 C 220 62, 460 92, 680 74 C 890 58, 1050 82, 1180 70"
              stroke="#E8B33E"
              strokeOpacity="0.45"
              strokeWidth="2"
              strokeDasharray="6 6"
            />
            <path
              d="M20 92 C 260 80, 520 100, 820 88 C 980 82, 1090 92, 1180 86"
              stroke="#718355"
              strokeOpacity="0.55"
              strokeWidth="1.5"
            />
            {[120, 360, 600, 840, 1080].map((cx, i) => (
              <g key={cx}>
                <circle
                  cx={cx}
                  cy="74"
                  r="18"
                  fill="#183D2B"
                  stroke="#E8B33E"
                  strokeWidth="2"
                />
                <text
                  x={cx}
                  y="79"
                  textAnchor="middle"
                  fill="#E8B33E"
                  fontSize="13"
                  fontWeight="700"
                  fontFamily="Barlow Condensed, sans-serif"
                >
                  0{i + 1}
                </text>
                {/* Field stage glyph markers */}
                <path
                  d={`M${cx} 56 L${cx} 30`}
                  stroke="#E8B33E"
                  strokeOpacity="0.4"
                  strokeWidth="1.5"
                />
                <circle cx={cx} cy="26" r="4" fill="#E8B33E" />
              </g>
            ))}
          </svg>
        </div>

        {/* Desktop 5-Column Lifecycle / Mobile Vertical Timeline */}
        <div className="mt-8 lg:mt-2 relative">
          <div
            className="lg:hidden absolute left-[22px] top-4 bottom-4 w-[2px] bg-harvest-gold/35"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-4">
            {STAGES.map((stage, idx) => (
              <article
                key={stage.number}
                data-aos="fade-up"
                data-aos-delay={idx * 70}
                className="relative pl-14 lg:pl-0 flex flex-col justify-between bg-forest-green/45 lg:bg-forest-green/35 border border-warm-ivory/15 rounded-[8px] p-5 hover:border-harvest-gold/60 transition-colors"
              >
                {/* Mobile timeline node */}
                <div
                  className="lg:hidden absolute left-2.5 top-5 w-7 h-7 rounded-full bg-deep-forest border-2 border-harvest-gold flex items-center justify-center font-display-heading font-bold text-[13px] text-harvest-gold"
                  aria-hidden="true"
                >
                  {stage.number}
                </div>

                <div>
                  <span className="hidden lg:inline-block font-display-heading font-bold text-[38px] leading-none text-harvest-gold/90">
                    {stage.number}
                  </span>
                  <h3 className="font-display-heading font-bold uppercase text-[24px] leading-tight text-warm-ivory lg:mt-2">
                    Stage {stage.number} — {stage.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] text-warm-ivory/80 leading-relaxed">
                    {stage.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-warm-ivory/15">
                  <span className="block text-[11px] font-bold uppercase tracking-[0.1em] text-harvest-gold mb-2">
                    Relevant Equipment
                  </span>
                  <ul className="space-y-1 text-[13px] text-warm-ivory/85">
                    {stage.equipment.map((eq) => (
                      <li key={eq} className="flex items-center gap-2">
                        <span
                          className="w-1.5 h-1.5 rounded-full bg-harvest-gold shrink-0"
                          aria-hidden="true"
                        />
                        <span>{eq}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
