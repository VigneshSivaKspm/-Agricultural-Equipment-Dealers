import {
  CalendarDays,
  ClipboardCheck,
  Headset,
  Layers,
  ShieldCheck,
  Wrench
} from 'lucide-react';
import DemoNotice from '../components/DemoNotice';

const SAMPLE_STATS = [
  { figure: '15+', label: 'Years of Industry Experience' },
  { figure: '2,500+', label: 'Equipment Deliveries' },
  { figure: '40+', label: 'Machinery and Implement Configurations' },
  { figure: '20+', label: 'Service Coverage Locations' },
  { figure: '98%', label: 'Customer Satisfaction' }
];

const CAPABILITIES = [
  {
    icon: ClipboardCheck,
    title: 'Equipment Selection Guidance',
    description:
      'Understand machinery categories, operating requirements and compatibility considerations.'
  },
  {
    icon: Layers,
    title: 'Product Range',
    description:
      'Explore a diverse range of tractors, agricultural implements and specialised farming equipment.'
  },
  {
    icon: ShieldCheck,
    title: 'Spare Parts Support',
    description:
      'Discover common agricultural machinery replacement parts and accessories.'
  },
  {
    icon: Wrench,
    title: 'After-Sales Service',
    description:
      'Present maintenance, inspection and equipment servicing concepts.'
  },
  {
    icon: Headset,
    title: 'Farmer-Focused Communication',
    description:
      'Provide clear, practical product information without unnecessary technical complexity.'
  },
  {
    icon: CalendarDays,
    title: 'Seasonal Machinery Awareness',
    description:
      'Help visitors understand equipment requirements across different agricultural operations.'
  }
];

export default function DealershipCapabilities() {
  return (
    <section className="section-padding bg-deep-forest text-warm-ivory">
      <div className="section-container">
        <div
          data-aos="fade-up"
          className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-8 border-b border-warm-ivory/15"
        >
          <div>
            <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-harvest-gold">
              Dealership Capabilities &amp; Scale
            </p>
            <h2 className="font-display-heading font-bold uppercase text-[34px] sm:text-[44px] leading-none mt-1">
              Demonstrating Full-Lifecycle Equipment Support
            </h2>
          </div>
          <DemoNotice
            variant="dark"
            text="Sample business statistics — fictional demonstration content."
            className="shrink-0"
          />
        </div>

        {/* Oversized Statistics Strip */}
        <div
          data-aos="fade-up"
          data-aos-delay="80"
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-warm-ivory/15 border-b border-warm-ivory/15"
        >
          {SAMPLE_STATS.map((stat) => (
            <div key={stat.label} className="py-7 px-4 sm:px-6">
              <div className="text-stat-figure font-extrabold text-harvest-gold">
                {stat.figure}
              </div>
              <p className="mt-2 text-[13px] sm:text-[14px] text-warm-ivory/82 leading-snug">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Supporting Capabilities Matrix */}
        <div
          data-aos="fade-up"
          data-aos-delay="120"
          className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {CAPABILITIES.map((cap) => {
            const Icon = cap.icon;
            return (
              <div
                key={cap.title}
                className="p-6 rounded-[8px] bg-forest-green/45 border border-warm-ivory/15 hover:border-harvest-gold/50 transition-colors"
              >
                <div className="w-10 h-10 rounded-[6px] bg-harvest-gold/15 border border-harvest-gold/40 flex items-center justify-center text-harvest-gold">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-display-heading font-bold uppercase text-[23px] text-warm-ivory mt-4">
                  {cap.title}
                </h3>
                <p className="mt-2 text-[14px] text-warm-ivory/80 leading-relaxed">
                  {cap.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
