import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import BrandLogo from './BrandLogo';
import DeveloperCredit from './DeveloperCredit';

export default function Footer() {
  const { contactPlaceholders, businessName, tagline } = BRAND_CONFIG;

  return (
    <footer className="bg-deep-forest text-warm-ivory bg-field-contours-dark border-t-4 border-harvest-gold">
      <div className="section-container pt-14 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12">
          {/* Column 1 — Brand */}
          <div className="lg:col-span-4 space-y-4">
            <BrandLogo variant="dark" showSupporting size="footer" />
            <p className="text-[13px] font-bold uppercase tracking-[0.12em] text-harvest-gold">
              {tagline}
            </p>
            <p className="text-[14px] text-warm-ivory/80 leading-relaxed max-w-sm">
              Explore agricultural machinery, tractors, implements, spare parts and equipment ownership support through a modern dealership demonstration experience.
            </p>
          </div>

          {/* Column 2 — Machinery */}
          <div className="lg:col-span-2">
            <h3 className="font-display-heading font-bold uppercase text-[19px] tracking-wide text-harvest-gold mb-4">
              Machinery
            </h3>
            <ul className="space-y-2.5 text-[14px] text-warm-ivory/80">
              <li>
                <a href="#machinery" className="hover:text-harvest-gold transition-colors">
                  Compact Tractors
                </a>
              </li>
              <li>
                <a href="#machinery" className="hover:text-harvest-gold transition-colors">
                  Utility Tractors
                </a>
              </li>
              <li>
                <a href="#machinery" className="hover:text-harvest-gold transition-colors">
                  High-Power Tractors
                </a>
              </li>
              <li>
                <a href="#implements" className="hover:text-harvest-gold transition-colors">
                  Power Tillers
                </a>
              </li>
              <li>
                <a href="#implements" className="hover:text-harvest-gold transition-colors">
                  Harvesting Equipment
                </a>
              </li>
              <li>
                <a href="#implements" className="hover:text-harvest-gold transition-colors">
                  Agricultural Implements
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3 — Farm Solutions */}
          <div className="lg:col-span-2">
            <h3 className="font-display-heading font-bold uppercase text-[19px] tracking-wide text-harvest-gold mb-4">
              Farm Solutions
            </h3>
            <ul className="space-y-2.5 text-[14px] text-warm-ivory/80">
              <li>
                <a href="#mechanisation-journey" className="hover:text-harvest-gold transition-colors">
                  Land Preparation
                </a>
              </li>
              <li>
                <a href="#mechanisation-journey" className="hover:text-harvest-gold transition-colors">
                  Sowing and Planting
                </a>
              </li>
              <li>
                <a href="#mechanisation-journey" className="hover:text-harvest-gold transition-colors">
                  Crop Management
                </a>
              </li>
              <li>
                <a href="#mechanisation-journey" className="hover:text-harvest-gold transition-colors">
                  Harvesting
                </a>
              </li>
              <li>
                <a href="#mechanisation-journey" className="hover:text-harvest-gold transition-colors">
                  Agricultural Transport
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4 — Service */}
          <div className="lg:col-span-2">
            <h3 className="font-display-heading font-bold uppercase text-[19px] tracking-wide text-harvest-gold mb-4">
              Service
            </h3>
            <ul className="space-y-2.5 text-[14px] text-warm-ivory/80">
              <li>
                <a href="#service" className="hover:text-harvest-gold transition-colors">
                  Machinery Maintenance
                </a>
              </li>
              <li>
                <a href="#spare-parts" className="hover:text-harvest-gold transition-colors">
                  Spare Parts
                </a>
              </li>
              <li>
                <a href="#service" className="hover:text-harvest-gold transition-colors">
                  Equipment Inspection
                </a>
              </li>
              <li>
                <a href="#implements" className="hover:text-harvest-gold transition-colors">
                  Compatibility Guidance
                </a>
              </li>
              <li>
                <a href="#seasonal-guide" className="hover:text-harvest-gold transition-colors">
                  Seasonal Preparation
                </a>
              </li>
            </ul>
          </div>

          {/* Column 5 — Contact */}
          <div className="lg:col-span-2 space-y-3 text-[14px] text-warm-ivory/80">
            <h3 className="font-display-heading font-bold uppercase text-[19px] tracking-wide text-harvest-gold mb-4">
              Contact (Demo)
            </h3>
            <p className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-harvest-gold shrink-0 mt-0.5" aria-hidden="true" />
              <span>{contactPlaceholders.address}</span>
            </p>
            <p className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-harvest-gold shrink-0" aria-hidden="true" />
              <span>{contactPlaceholders.phone}</span>
            </p>
            <p className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-harvest-gold shrink-0" aria-hidden="true" />
              <a
                href={`mailto:${contactPlaceholders.email}`}
                className="hover:text-harvest-gold transition-colors"
              >
                {contactPlaceholders.email}
              </a>
            </p>
            <p className="flex items-start gap-2">
              <Clock className="w-4 h-4 text-harvest-gold shrink-0 mt-0.5" aria-hidden="true" />
              <span>{contactPlaceholders.hoursWeekday}</span>
            </p>

            {/* Demonstration-only social placeholders */}
            <div className="pt-2">
              <span className="block text-[11px] uppercase tracking-wider text-warm-ivory/55 mb-2">
                Social Placeholders (Demo)
              </span>
              <div className="flex items-center gap-2">
                {['FB', 'IG', 'YT'].map((code) => (
                  <span
                    key={code}
                    aria-label={`${businessName} ${code} demonstration placeholder`}
                    title="Demonstration social placeholder"
                    className="inline-flex items-center justify-center w-9 h-9 rounded-[4px] border border-warm-ivory/20 bg-forest-green/60 text-[11px] font-bold text-warm-ivory/75 select-none"
                  >
                    {code}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-warm-ivory/15 pt-6 pb-5 space-y-3 text-[13px] text-warm-ivory/70">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <p>Copyright &copy; {businessName}. All demonstration rights reserved.</p>
            <div className="flex flex-wrap items-center gap-4 text-[12px]">
              <span className="text-warm-ivory/65">Privacy Policy (Demo Placeholder)</span>
              <span aria-hidden="true">&bull;</span>
              <span className="text-warm-ivory/65">Terms &amp; Conditions (Demo Placeholder)</span>
            </div>
          </div>
          <p className="text-[12px] text-warm-ivory/65 leading-relaxed">
            {businessName} is a fictional demonstration website. Machinery models, prices, specifications, business statistics, team profiles and testimonials are illustrative.
          </p>
        </div>

        {/* Mandatory Legendary One Developer Attribution */}
        <DeveloperCredit />
      </div>
    </footer>
  );
}
