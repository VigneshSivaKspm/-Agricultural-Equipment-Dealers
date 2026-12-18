import { Cog, Package, Tractor } from 'lucide-react';
import heroFieldImg from '../assets/services/farmer-punjab.jpg';
import Button from '../components/Button';

const HERO_SPECS = [
  { label: 'Tractor Power', value: '20–75 HP' },
  { label: 'Equipment Categories', value: '12+' },
  { label: 'Farming Applications', value: 'Land Preparation to Harvest' },
  { label: 'Ownership Support', value: 'Machinery, Parts & Service' }
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative bg-deep-forest text-warm-ivory overflow-hidden"
    >
      {/* Background Photography with Controlled Left-Side Forest-Green Scrim */}
      <div className="relative min-h-[600px] sm:min-h-[660px] lg:min-h-[740px] flex items-center">
        <img
          src={heroFieldImg}
          alt="Agricultural tractor cultivating wide Indian farmland rows in daylight"
          fetchpriority="high"
          className="hero-bg-reveal absolute inset-0 w-full h-full object-cover object-right md:object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-deep-forest/95 via-deep-forest/80 to-deep-forest/25"
          aria-hidden="true"
        />
        <div
          className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-deep-forest to-transparent"
          aria-hidden="true"
        />

        <div className="relative z-10 section-container w-full pt-14 pb-24 lg:pt-20 lg:pb-28">
          <div className="max-w-2xl">
            <p className="hero-fade-up inline-flex items-center gap-2.5 text-[12px] sm:text-[13px] font-bold uppercase tracking-[0.16em] text-harvest-gold mb-4">
              <span className="w-7 h-[2px] bg-harvest-gold" aria-hidden="true" />
              <span>Modern Machinery. Stronger Agriculture.</span>
            </p>

            <h1 className="hero-fade-up hero-delay-1 font-display-heading font-extrabold uppercase text-hero-title text-warm-ivory tracking-tight">
              Built for the Land.
              <br />
              <span className="text-harvest-gold">Ready for Tomorrow.</span>
            </h1>

            <p className="hero-fade-up hero-delay-2 mt-5 text-[16px] sm:text-[18px] text-warm-ivory/88 leading-relaxed max-w-xl">
              Explore dependable tractors, agricultural implements, harvesting equipment and farm mechanisation solutions designed around the evolving needs of modern agriculture.
            </p>
            <p className="hero-fade-up hero-delay-2 mt-3 text-[15px] sm:text-[16px] text-warm-ivory/78 leading-relaxed max-w-xl">
              From land preparation to harvest, LEO Agro brings machinery information, equipment selection and after-sales service together in one professional dealership experience.
            </p>

            <div className="hero-fade-up hero-delay-3 mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <Button href="#machinery" variant="primary">
                Explore Our Machinery
              </Button>
              <Button href="#farm-solutions" variant="secondaryDark">
                Discover Farm Solutions
              </Button>
            </div>

            <div className="hero-fade-up hero-delay-4 mt-9 pt-6 border-t border-warm-ivory/15 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              <div className="flex items-center gap-2.5 text-[13px] font-semibold text-warm-ivory/90">
                <Tractor className="w-4 h-4 text-harvest-gold shrink-0" aria-hidden="true" />
                <span>Tractor &amp; Farm Equipment</span>
              </div>
              <div className="flex items-center gap-2.5 text-[13px] font-semibold text-warm-ivory/90">
                <Cog className="w-4 h-4 text-harvest-gold shrink-0" aria-hidden="true" />
                <span>Agricultural Implements</span>
              </div>
              <div className="flex items-center gap-2.5 text-[13px] font-semibold text-warm-ivory/90">
                <Package className="w-4 h-4 text-harvest-gold shrink-0" aria-hidden="true" />
                <span>Spare Parts &amp; Service</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Industrial Technical Strip */}
      <div className="relative z-20 section-container pb-8 -mt-12">
        <div className="bg-pure-white text-industrial-charcoal rounded-[8px] border border-machinery-border shadow-xl overflow-hidden">
          <div className="px-4 sm:px-6 py-2 bg-soft-sage border-b border-machinery-border flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-[0.12em] text-forest-green">
            <span>Demonstration Dealership Range Overview</span>
            <span className="text-muted-stone font-semibold normal-case tracking-normal">
              Illustrative catalogue information
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-machinery-border">
            {HERO_SPECS.map((item) => (
              <div key={item.label} className="p-4 sm:p-5">
                <span className="block text-[11px] font-bold uppercase tracking-[0.1em] text-muted-stone">
                  {item.label}
                </span>
                <span className="block font-display-heading font-bold uppercase text-[24px] sm:text-[26px] text-forest-green mt-1 leading-tight">
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
