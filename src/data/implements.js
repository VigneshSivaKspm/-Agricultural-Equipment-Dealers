import rotaryTillerImg from '../assets/implements/rotary-tiller.jpg';
import heavyRotavatorImg from '../assets/implements/heavy-rotavator.jpg';
import cultivatorImg from '../assets/implements/cultivator.jpg';
import discHarrowImg from '../assets/implements/disc-harrow.jpg';
import mbPloughImg from '../assets/implements/mb-plough.jpg';
import seedDrillImg from '../assets/implements/seed-drill.jpg';
import trailerImg from '../assets/implements/tractor-trailer.jpg';
import boomSprayerImg from '../assets/implements/boom-sprayer.jpg';
import paddyTransplanterImg from '../assets/implements/paddy-transplanter.jpg';
import reaperImg from '../assets/implements/reaper.jpg';
import miniPowerTillerImg from '../assets/implements/mini-power-tiller.jpg';
import thresherImg from '../assets/implements/thresher.jpg';

export const IMPLEMENTS = [
  {
    id: 'rotary-tiller',
    name: 'Rotary Tiller',
    spec: '5 ft working width',
    application: 'Seedbed preparation',
    compatibility: 'Typically matched with 30–40 HP tractors (illustrative)',
    details:
      'Designed to pulverise clods and mix crop residue to prepare a level seedbed prior to sowing or transplanting.',
    image: rotaryTillerImg,
    alt: 'Illustrative rotary tiller agricultural soil preparation implement',
    featured: true
  },
  {
    id: 'heavy-duty-rotavator',
    name: 'Heavy-Duty Rotavator',
    spec: '7 ft working width',
    application: 'Compatible larger tractor applications',
    compatibility: 'Typically matched with 50+ HP 2WD/4WD tractors (illustrative)',
    details:
      'Wider PTO-driven soil preparation unit built for commercial acreage and higher-torque tractor configurations.',
    image: heavyRotavatorImg,
    alt: 'Illustrative heavy-duty agricultural rotavator implement',
    featured: true
  },
  {
    id: 'spring-loaded-cultivator',
    name: 'Spring-Loaded Cultivator',
    spec: '9 tines',
    application: 'Soil cultivation',
    compatibility: 'Typically matched with 35–45 HP tractors (illustrative)',
    details:
      'Spring-cushioned tine assembly designed for secondary tillage, aeration and inter-row weed management.',
    image: cultivatorImg,
    alt: 'Illustrative spring-loaded agricultural cultivator implement',
    featured: false
  },
  {
    id: 'disc-harrow',
    name: 'Disc Harrow',
    spec: '12 discs',
    application: 'Soil preparation',
    compatibility: 'Typically matched with 40–55 HP tractors (illustrative)',
    details:
      'Notched and plain disc gangs arranged to break hard crusted soil and chop surface stubble before seeding.',
    image: discHarrowImg,
    alt: 'Illustrative tractor-mounted disc harrow implement',
    featured: false
  },
  {
    id: 'mb-plough',
    name: 'MB Plough',
    spec: '2-bottom configuration',
    application: 'Primary tillage',
    compatibility: 'Typically matched with 40–50 HP tractors (illustrative)',
    details:
      'Mouldboard plough configuration intended for deep soil inversion, burying surface weeds and aerating compacted layers.',
    image: mbPloughImg,
    alt: 'Illustrative two-bottom mouldboard plough agricultural implement',
    featured: false
  },
  {
    id: 'seed-drill',
    name: 'Seed Drill',
    spec: '9-row configuration',
    application: 'Controlled seed placement',
    compatibility: 'Typically matched with 35–45 HP tractors (illustrative)',
    details:
      'Metered row-spacing mechanism intended for uniform seed depth and line placement across dryland and irrigated fields.',
    image: seedDrillImg,
    alt: 'Illustrative 9-row agricultural seed drill implement',
    featured: true
  },
  {
    id: 'tractor-trailer',
    name: 'Tractor Trailer',
    spec: '3-tonne nominal capacity',
    application: 'Agricultural transport',
    compatibility: 'Requires suitable tractor braking, hitch pin & haulage rating',
    details:
      'Tipping-body haulage trailer concept for moving harvested produce, manure, seeds and farm inputs safely.',
    image: trailerImg,
    alt: 'Illustrative agricultural tractor trailer for farm transport',
    featured: false
  },
  {
    id: 'boom-sprayer',
    name: 'Boom Sprayer',
    spec: '400-litre tank',
    application: 'Suitable crop application operations',
    compatibility: 'Typically PTO-driven on 35+ HP tractors (illustrative)',
    details:
      'Multi-nozzle boom spray assembly supporting consistent foliar coverage across field crops.',
    image: boomSprayerImg,
    alt: 'Illustrative tractor-mounted boom sprayer equipment',
    featured: false
  },
  {
    id: 'paddy-transplanter',
    name: 'Paddy Transplanter',
    spec: '4-row configuration',
    application: 'Rice transplantation',
    compatibility: 'Dedicated self-propelled walk-behind / ride-on class',
    details:
      'Walk-behind wetland rice transplanting concept supporting consistent hill spacing and reduced manual stooping.',
    image: paddyTransplanterImg,
    alt: 'Illustrative 4-row paddy rice transplanter in field',
    featured: false
  },
  {
    id: 'reaper',
    name: 'Reaper',
    spec: '1.2m working width',
    application: 'Suitable crop harvesting',
    compatibility: 'Self-propelled or tractor front-mounted depending on model',
    details:
      'Compact cutter-bar harvesting concept designed to cut and lay grain crops cleanly in windrows.',
    image: reaperImg,
    alt: 'Illustrative agricultural crop reaper harvesting machine',
    featured: false
  },
  {
    id: 'mini-power-tiller',
    name: 'Mini Power Tiller',
    spec: '12 HP',
    application: 'Compact cultivation',
    compatibility: 'Standalone walk-behind machine for small plots & bunds',
    details:
      'Compact rotary tilling unit well suited to terraced plots, coconut inter-rows, vegetable beds and narrow lanes.',
    image: miniPowerTillerImg,
    alt: 'Illustrative 12 HP compact walk-behind power tiller',
    featured: true
  },
  {
    id: 'agricultural-thresher',
    name: 'Agricultural Thresher',
    spec: 'Model-dependent capacity',
    application: 'Crop threshing',
    compatibility: 'PTO-driven or electric motor configuration per model',
    details:
      'Stationary grain separation unit designed around crop-specific drum and blower configurations.',
    image: thresherImg,
    alt: 'Illustrative agricultural grain threshing machine',
    featured: false
  }
];
