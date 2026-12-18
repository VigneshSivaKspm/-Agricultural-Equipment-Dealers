import { useMemo, useState } from 'react';
import { ArrowRight, Compass, Info } from 'lucide-react';

const LANDHOLDING_OPTIONS = [
  'Below 2 acres',
  '2–5 acres',
  '5–10 acres',
  '10–25 acres',
  'Above 25 acres'
];

const ACTIVITY_OPTIONS = [
  'Land preparation',
  'Sowing',
  'Crop maintenance',
  'Harvesting',
  'Agricultural transport',
  'Multiple farming activities'
];

const CROP_OPTIONS = [
  'Paddy',
  'Sugarcane',
  'Coconut',
  'Maize',
  'Groundnut',
  'Vegetables',
  'Mixed farming'
];

const CONDITION_OPTIONS = ['Dryland', 'Wetland', 'Plantation', 'Mixed terrain'];

const PREFERENCE_OPTIONS = [
  'Compact equipment',
  'Utility tractor',
  'High-power tractor',
  'Agricultural implements',
  'Not sure'
];

function computeGuidance({ landholding, activity, crop, condition, preference }) {
  if (preference === 'Agricultural implements') {
    return {
      category: 'Matched Agricultural Implements',
      powerBand: 'Matched to Existing Tractor PTO & Hitch',
      targetHref: '#implements',
      targetLabel: 'Explore Implement Catalogue',
      application: `${activity} operations across ${crop.toLowerCase()} and ${condition.toLowerCase()} fields.`,
      considerations: [
        'Verify existing tractor PTO horsepower, hitch category (Cat I / II) and hydraulic lifting capacity.',
        'Check working width suitability against field plot geometry and soil resistance.',
        'Confirm manufacturer compatibility before pairing heavy soil-engaging implements.'
      ]
    };
  }

  const needsHighPower =
    preference === 'High-power tractor' ||
    landholding === 'Above 25 acres' ||
    (landholding === '10–25 acres' && activity === 'Multiple farming activities');

  const needsCompact =
    preference === 'Compact equipment' ||
    landholding === 'Below 2 acres' ||
    condition === 'Plantation' ||
    crop === 'Coconut' ||
    crop === 'Vegetables';

  if (needsHighPower) {
    return {
      category: 'High-Power 4WD Tractor Concept (60–75 HP Class)',
      powerBand: '60–75 HP • 4WD Illustrative Class',
      targetHref: '#machinery',
      targetLabel: 'View High-Power Tractor Concepts',
      application: `Demanding ${activity.toLowerCase()} and heavy implement work across larger ${landholding.toLowerCase()} operations.`,
      considerations: [
        'Evaluate implement width, haulage grades and hydraulic flow requirements.',
        '4WD configurations can assist traction under heavy tillage or wet field conditions.',
        'Review turning radius if operating in smaller enclosed plots.'
      ]
    };
  }

  if (needsCompact) {
    return {
      category: 'Compact Tractor or Mini Power Tiller (12–25 HP Class)',
      powerBand: '12–25 HP • Compact & Manoeuvrable Class',
      targetHref: '#machinery',
      targetLabel: 'View Compact Equipment Options',
      application: `${activity} in ${condition.toLowerCase()} environments, inter-row spaces and ${crop.toLowerCase()} cultivation.`,
      considerations: [
        'Prioritise track width and turning clearance for plantation or vegetable bed spacing.',
        'Match compact rotary tillers or sprayers to the unit\'s rated PTO output.',
        'Consider walk-behind power tillers for narrow bunds or terraced paddy plots.'
      ]
    };
  }

  const isWetland = condition === 'Wetland' || crop === 'Paddy';

  return {
    category: isWetland
      ? 'Utility Tractor Concept with 4WD Traction Option (35–50 HP Class)'
      : 'Utility Tractor Concept (35–50 HP Class)',
    powerBand: isWetland
      ? '35–50 HP • 2WD / 4WD Utility Class'
      : '35–45 HP • 2WD Utility Class',
    targetHref: '#machinery',
    targetLabel: 'View Utility Tractor Concepts',
    application: `${activity} across ${landholding.toLowerCase()} ${crop.toLowerCase()} and ${condition.toLowerCase()} farming operations.`,
    considerations: [
      'Balance tractor HP with primary implements such as 5–6 ft rotavators, 9-tine cultivators or seed drills.',
      isWetland
        ? 'For wetland puddling, evaluate axle sealing, tyre lug profile and 4WD traction.'
        : 'Confirm hitch lifting reserve and braking capacity when planning trailer haulage.',
      'Compare PTO speed, gear ratios and service interval accessibility across models.'
    ]
  };
}

export default function EquipmentSelector() {
  const [landholding, setLandholding] = useState('2–5 acres');
  const [activity, setActivity] = useState('Land preparation');
  const [crop, setCrop] = useState('Paddy');
  const [condition, setCondition] = useState('Wetland');
  const [preference, setPreference] = useState('Not sure');

  const result = useMemo(
    () =>
      computeGuidance({
        landholding,
        activity,
        crop,
        condition,
        preference
      }),
    [landholding, activity, crop, condition, preference]
  );

  const selectClass =
    'w-full min-h-[46px] px-3.5 py-2.5 rounded-[5px] bg-pure-white border border-machinery-border text-industrial-charcoal text-[14px] font-medium focus:border-forest-green focus:outline-none focus:ring-2 focus:ring-harvest-gold';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
      {/* Selection Inputs Panel */}
      <div className="lg:col-span-6 bg-pure-white border border-machinery-border rounded-[10px] p-6 sm:p-8 shadow-sm">
        <div className="flex items-center justify-between gap-2 pb-4 border-b border-machinery-border">
          <h3 className="font-display-heading font-bold uppercase text-[26px] text-industrial-charcoal">
            Field &amp; Operation Parameters
          </h3>
          <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-[4px] bg-soft-sage text-forest-green">
            Static Demo
          </span>
        </div>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label
              htmlFor="guide-landholding"
              className="block text-[13px] font-semibold text-industrial-charcoal mb-1.5"
            >
              Landholding Size
            </label>
            <select
              id="guide-landholding"
              value={landholding}
              onChange={(e) => setLandholding(e.target.value)}
              className={selectClass}
            >
              {LANDHOLDING_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="guide-activity"
              className="block text-[13px] font-semibold text-industrial-charcoal mb-1.5"
            >
              Primary Farming Activity
            </label>
            <select
              id="guide-activity"
              value={activity}
              onChange={(e) => setActivity(e.target.value)}
              className={selectClass}
            >
              {ACTIVITY_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="guide-crop"
              className="block text-[13px] font-semibold text-industrial-charcoal mb-1.5"
            >
              Crop Category
            </label>
            <select
              id="guide-crop"
              value={crop}
              onChange={(e) => setCrop(e.target.value)}
              className={selectClass}
            >
              {CROP_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="guide-condition"
              className="block text-[13px] font-semibold text-industrial-charcoal mb-1.5"
            >
              Field Conditions
            </label>
            <select
              id="guide-condition"
              value={condition}
              onChange={(e) => setCondition(e.target.value)}
              className={selectClass}
            >
              {CONDITION_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="guide-preference"
              className="block text-[13px] font-semibold text-industrial-charcoal mb-1.5"
            >
              Preferred Machinery Category
            </label>
            <select
              id="guide-preference"
              value={preference}
              onChange={(e) => setPreference(e.target.value)}
              className={selectClass}
            >
              {PREFERENCE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        </div>

        <p className="mt-6 text-[12px] text-muted-stone">
          No personal information is collected or stored. Changing any selector updates the illustrative summary immediately.
        </p>
      </div>

      {/* Dark Green Technical Information Output Panel */}
      <div className="lg:col-span-6 bg-deep-forest text-warm-ivory rounded-[10px] p-6 sm:p-8 flex flex-col justify-between border border-forest-green shadow-lg">
        <div>
          <div className="flex items-center gap-2 text-harvest-gold text-[12px] font-bold uppercase tracking-[0.14em]">
            <Compass className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Illustrative Equipment Category Result</span>
          </div>

          <h3 className="font-display-heading font-bold uppercase text-[32px] sm:text-[38px] leading-none text-warm-ivory mt-3">
            {result.category}
          </h3>
          <span className="inline-block mt-2.5 px-3 py-1 rounded-[4px] bg-forest-green border border-harvest-gold/40 text-harvest-gold text-[12px] font-semibold">
            {result.powerBand}
          </span>

          <div className="mt-6 pt-5 border-t border-warm-ivory/15 space-y-4">
            <div>
              <p className="text-[11px] uppercase tracking-[0.12em] text-warm-ivory/65 font-bold">
                Typical Application
              </p>
              <p className="mt-1 text-[15px] text-warm-ivory/90 leading-relaxed">
                {result.application}
              </p>
            </div>

            <div>
              <p className="text-[11px] uppercase tracking-[0.12em] text-warm-ivory/65 font-bold">
                Important Selection Considerations
              </p>
              <ul className="mt-2 space-y-2 text-[14px] text-warm-ivory/85">
                {result.considerations.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-harvest-gold mt-2 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-7 pt-5 border-t border-warm-ivory/15 space-y-4">
          <p className="flex items-start gap-2.5 text-[12px] text-warm-ivory/75 leading-relaxed bg-forest-green/60 p-3 rounded-[5px] border border-warm-ivory/10">
            <Info className="w-4 h-4 text-harvest-gold shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              This is a demonstration equipment selection guide. Actual machinery selection depends on field conditions, crop requirements, tractor compatibility, manufacturer specifications and professional assessment.
            </span>
          </p>

          <a
            href={result.targetHref}
            className="inline-flex items-center justify-center gap-2.5 w-full min-h-[48px] px-5 py-3 rounded-[5px] bg-harvest-gold text-deep-forest font-bold text-[15px] hover:bg-[#dfb94e] transition-colors"
          >
            <span>{result.targetLabel}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
