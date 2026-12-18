import { useState } from 'react';
import { Clock, Info, Mail, MapPin, Phone } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import BrandLogo from '../components/BrandLogo';
import SectionHeading from '../components/SectionHeading';

const EQUIPMENT_OPTIONS = [
  'Tractor',
  'Power Tiller',
  'Rotavator',
  'Cultivator',
  'Seed Drill',
  'Harvester',
  'Agricultural Sprayer',
  'Irrigation Equipment',
  'Spare Parts',
  'Machinery Service',
  'General Equipment Guidance'
];

export default function Contact() {
  const [selectedCategory, setSelectedCategory] = useState('Tractor');
  const [farmingRequirement, setFarmingRequirement] = useState('Land preparation');
  const [landholding, setLandholding] = useState('2–5 acres');
  const [notes, setNotes] = useState('');
  const [demoMessageShown, setDemoMessageShown] = useState(false);

  const { contactPlaceholders } = BRAND_CONFIG;

  const handleDemoAction = (e) => {
    e.preventDefault();
    setDemoMessageShown(true);
  };

  return (
    <section
      id="contact"
      className="section-padding bg-warm-ivory bg-field-contours border-t border-machinery-border"
    >
      <div className="section-container">
        <div data-aos="fade-up" className="mb-10">
          <SectionHeading
            eyebrow="Contact & Demonstration Enquiry"
            title="Let's Find the Right Equipment for Your Farm."
            description="Review demonstration dealership placeholders and an illustrative enquiry layout designed for agricultural equipment showrooms."
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Dark Green Business Information Panel */}
          <div
            data-aos="fade-up"
            className="lg:col-span-5 bg-deep-forest text-warm-ivory rounded-[10px] p-6 sm:p-8 flex flex-col justify-between border border-forest-green"
          >
            <div className="space-y-6">
              <BrandLogo variant="dark" showSupporting size="header" />

              <p className="text-[14px] text-warm-ivory/80 leading-relaxed">
                {BRAND_CONFIG.businessName} demonstrates how an agricultural dealership presents showroom timings, regional coverage and structured equipment guidance enquiries.
              </p>

              <dl className="space-y-4 pt-4 border-t border-warm-ivory/15 text-[14px]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-harvest-gold shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <dt className="text-[11px] uppercase tracking-wider text-warm-ivory/60 font-bold">
                      Address Placeholder
                    </dt>
                    <dd className="text-warm-ivory/90 mt-0.5">
                      {contactPlaceholders.address}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-harvest-gold shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <dt className="text-[11px] uppercase tracking-wider text-warm-ivory/60 font-bold">
                      Phone Placeholder
                    </dt>
                    <dd className="text-warm-ivory/90 mt-0.5">
                      {contactPlaceholders.phone}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-harvest-gold shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <dt className="text-[11px] uppercase tracking-wider text-warm-ivory/60 font-bold">
                      Email Placeholder
                    </dt>
                    <dd className="text-warm-ivory/90 mt-0.5">
                      {contactPlaceholders.email}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-harvest-gold shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <dt className="text-[11px] uppercase tracking-wider text-warm-ivory/60 font-bold">
                      Showroom Hours (Demo)
                    </dt>
                    <dd className="text-warm-ivory/90 mt-0.5">
                      Monday–Saturday, 9 AM–6 PM
                    </dd>
                    <dd className="text-warm-ivory/75 text-[13px]">
                      {contactPlaceholders.hoursSunday}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            {/* Custom Location Illustration / Map Placeholder (No Map API) */}
            <div className="mt-8 rounded-[8px] bg-forest-green/60 border border-warm-ivory/15 p-4">
              <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.12em] text-harvest-gold mb-2">
                <span>Location Placeholder</span>
                <span>No Live Map API</span>
              </div>
              <svg
                viewBox="0 0 320 110"
                className="w-full h-24 rounded-[4px] bg-deep-forest/90 border border-warm-ivory/10"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-label="Illustrative dealership location placeholder diagram for Tamil Nadu, India"
              >
                <path
                  d="M15 80 Q 90 50, 165 65 T 305 40"
                  stroke="#718355"
                  strokeOpacity="0.45"
                  strokeWidth="2"
                />
                <path
                  d="M10 30 L 310 92"
                  stroke="#E8B33E"
                  strokeOpacity="0.3"
                  strokeWidth="1.5"
                  strokeDasharray="5 5"
                />
                <circle cx="160" cy="54" r="14" fill="#E8B33E" fillOpacity="0.2" />
                <circle cx="160" cy="54" r="6" fill="#E8B33E" />
                <text
                  x="160"
                  y="86"
                  textAnchor="middle"
                  fill="#F8F5EC"
                  fontSize="11"
                  fontFamily="Public Sans, sans-serif"
                >
                  Your City, Tamil Nadu, India (Demo Placeholder)
                </text>
              </svg>
            </div>
          </div>

          {/* Warm Ivory Demonstration Enquiry Interface */}
          <div
            data-aos="fade-up"
            data-aos-delay="100"
            className="lg:col-span-7 bg-pure-white border border-machinery-border rounded-[10px] p-6 sm:p-8 shadow-sm"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-machinery-border">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-dark-gold">
                  Demonstration enquiry form
                </span>
                <h3 className="font-display-heading font-bold uppercase text-[28px] text-industrial-charcoal leading-none mt-1">
                  Equipment Guidance Preview
                </h3>
              </div>
              <span className="px-2.5 py-1 rounded-[4px] bg-soft-sage border border-machinery-border text-[11px] font-bold uppercase tracking-wider text-forest-green">
                Non-Submitting UI
              </span>
            </div>

            <form onSubmit={handleDemoAction} className="mt-6 space-y-5" noValidate>
              {/* Disabled / Read-only Personal Information Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="demo-fullname"
                    className="block text-[13px] font-semibold text-industrial-charcoal mb-1.5"
                  >
                    Full Name <span className="text-muted-stone font-normal">(Read-only Demo)</span>
                  </label>
                  <input
                    id="demo-fullname"
                    type="text"
                    readOnly
                    disabled
                    value="Demonstration Visitor"
                    aria-readonly="true"
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-[5px] bg-soft-sage/60 border border-machinery-border text-muted-stone text-[14px] cursor-not-allowed"
                  />
                </div>

                <div>
                  <label
                    htmlFor="demo-mobile"
                    className="block text-[13px] font-semibold text-industrial-charcoal mb-1.5"
                  >
                    Mobile Number <span className="text-muted-stone font-normal">(Read-only Demo)</span>
                  </label>
                  <input
                    id="demo-mobile"
                    type="tel"
                    readOnly
                    disabled
                    value="+91 XXXXX XXXXX"
                    aria-readonly="true"
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-[5px] bg-soft-sage/60 border border-machinery-border text-muted-stone text-[14px] cursor-not-allowed"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="demo-location"
                    className="block text-[13px] font-semibold text-industrial-charcoal mb-1.5"
                  >
                    District or Location <span className="text-muted-stone font-normal">(Read-only Demo)</span>
                  </label>
                  <input
                    id="demo-location"
                    type="text"
                    readOnly
                    disabled
                    value="Tamil Nadu District (Demo)"
                    aria-readonly="true"
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-[5px] bg-soft-sage/60 border border-machinery-border text-muted-stone text-[14px] cursor-not-allowed"
                  />
                </div>

                <div>
                  <label
                    htmlFor="demo-category"
                    className="block text-[13px] font-semibold text-industrial-charcoal mb-1.5"
                  >
                    Equipment Category
                  </label>
                  <select
                    id="demo-category"
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-[5px] bg-pure-white border border-machinery-border text-industrial-charcoal text-[14px] focus:border-forest-green"
                  >
                    {EQUIPMENT_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="demo-requirement"
                    className="block text-[13px] font-semibold text-industrial-charcoal mb-1.5"
                  >
                    Primary Farming Requirement
                  </label>
                  <select
                    id="demo-requirement"
                    value={farmingRequirement}
                    onChange={(e) => setFarmingRequirement(e.target.value)}
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-[5px] bg-pure-white border border-machinery-border text-industrial-charcoal text-[14px] focus:border-forest-green"
                  >
                    <option value="Land preparation">Land preparation</option>
                    <option value="Sowing & planting">Sowing &amp; planting</option>
                    <option value="Crop maintenance">Crop maintenance</option>
                    <option value="Harvesting">Harvesting</option>
                    <option value="Transport & haulage">Transport &amp; haulage</option>
                    <option value="Servicing & spare parts">Servicing &amp; spare parts</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="demo-landholding"
                    className="block text-[13px] font-semibold text-industrial-charcoal mb-1.5"
                  >
                    Approximate Landholding Size
                  </label>
                  <select
                    id="demo-landholding"
                    value={landholding}
                    onChange={(e) => setLandholding(e.target.value)}
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-[5px] bg-pure-white border border-machinery-border text-industrial-charcoal text-[14px] focus:border-forest-green"
                  >
                    <option value="Below 2 acres">Below 2 acres</option>
                    <option value="2–5 acres">2–5 acres</option>
                    <option value="5–10 acres">5–10 acres</option>
                    <option value="10–25 acres">10–25 acres</option>
                    <option value="Above 25 acres">Above 25 acres</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="demo-notes"
                  className="block text-[13px] font-semibold text-industrial-charcoal mb-1.5"
                >
                  Additional Requirements <span className="text-muted-stone font-normal">(Illustrative preview only)</span>
                </label>
                <textarea
                  id="demo-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Optional illustrative field note — entries remain local and are never transmitted or saved."
                  className="w-full px-3.5 py-2.5 rounded-[5px] bg-pure-white border border-machinery-border text-industrial-charcoal text-[14px] focus:border-forest-green"
                />
              </div>

              <div
                className="p-3.5 rounded-[6px] bg-soft-sage border border-machinery-border flex items-start gap-2.5 text-[13px] text-industrial-charcoal"
                role="note"
              >
                <Info className="w-4 h-4 text-machinery-green shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  This is a demonstration website. Enquiries are not collected or submitted.
                </span>
              </div>

              {demoMessageShown && (
                <div
                  className="p-4 rounded-[6px] bg-warm-ivory border-l-4 border-harvest-gold border border-machinery-border text-[13px] text-industrial-charcoal"
                  role="status"
                >
                  <strong>Demonstration Notice:</strong> Selected preview parameters ({selectedCategory} &bull; {farmingRequirement} &bull; {landholding}) are not submitted, saved or transmitted anywhere.
                </div>
              )}

              <button
                type="submit"
                className="inline-flex items-center justify-center w-full sm:w-auto min-h-[48px] px-7 py-3 rounded-[5px] bg-harvest-gold text-deep-forest font-bold text-[15px] hover:bg-[#dfb94e] transition-colors"
              >
                Request Equipment Guidance
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
