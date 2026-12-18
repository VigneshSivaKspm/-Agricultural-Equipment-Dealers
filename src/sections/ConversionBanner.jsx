import sunsetTractorImg from '../assets/machinery/sunset-banner.jpg';
import Button from '../components/Button';

export default function ConversionBanner() {
  return (
    <section className="relative bg-deep-forest text-warm-ivory overflow-hidden">
      <img
        src={sunsetTractorImg}
        alt="Tractor silhouette in farmland at sunset"
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-deep-forest/95 via-deep-forest/82 to-deep-forest/65"
        aria-hidden="true"
      />

      <div className="relative z-10 section-container py-20 md:py-28">
        <div data-aos="fade-up" className="max-w-3xl border-l-4 border-harvest-gold pl-6 sm:pl-8">
          <span className="block text-[12px] font-bold uppercase tracking-[0.16em] text-harvest-gold mb-3">
            LEO Agro Demonstration Showcase
          </span>
          <h2 className="font-display-heading font-extrabold uppercase text-[44px] sm:text-[58px] lg:text-[68px] leading-[0.95] text-warm-ivory">
            Your Land.
            <br />
            Your Ambition.
            <br />
            <span className="text-harvest-gold">The Right Machinery.</span>
          </h2>
          <p className="mt-5 text-[16px] sm:text-[18px] text-warm-ivory/85 leading-relaxed max-w-xl">
            Explore agricultural equipment, compare machinery configurations and discover ownership support designed around the practical requirements of modern farming.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
            <Button href="#machinery" variant="primary">
              Explore Agricultural Equipment
            </Button>
            <Button href="#service" variant="secondaryDark">
              Discover Service Support
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
