import tractorPlowingImg from '../assets/gallery/tractor-plowing.jpg';
import seedDrillImg from '../assets/implements/seed-drill.jpg';
import boomSprayerImg from '../assets/implements/boom-sprayer.jpg';
import reaperImg from '../assets/implements/reaper.jpg';

export const SEASONAL_GUIDE = [
  {
    id: 'pre-sowing',
    phase: 'Phase 01',
    title: 'Pre-Sowing Preparation',
    image: tractorPlowingImg,
    alt: 'Illustrative tractor performing primary soil preparation in open farmland',
    equipment: ['Ploughs', 'Cultivators', 'Rotavators', 'Disc harrows'],
    description:
      'Explore machinery categories relevant to preparing fields before sowing or planting.'
  },
  {
    id: 'sowing-establishment',
    phase: 'Phase 02',
    title: 'Sowing & Crop Establishment',
    image: seedDrillImg,
    alt: 'Illustrative seed drill for controlled seed placement',
    equipment: ['Seed drills', 'Planters', 'Paddy transplanters'],
    description:
      'Discover equipment concepts supporting crop establishment and suitable seed placement.'
  },
  {
    id: 'crop-growth',
    phase: 'Phase 03',
    title: 'Crop Growth & Maintenance',
    image: boomSprayerImg,
    alt: 'Illustrative tractor-mounted boom sprayer equipment',
    equipment: [
      'Sprayers',
      'Irrigation equipment',
      'Inter-row cultivation equipment'
    ],
    description:
      'Explore machinery supporting crop maintenance and agricultural water management.'
  },
  {
    id: 'harvest-post',
    phase: 'Phase 04',
    title: 'Harvest & Post-Harvest',
    image: reaperImg,
    alt: 'Illustrative crop harvesting reaper machine in field',
    equipment: [
      'Reapers',
      'Harvesters',
      'Threshers',
      'Agricultural trailers'
    ],
    description:
      'Discover equipment categories relevant to harvesting, processing and transporting agricultural produce.'
  }
];
