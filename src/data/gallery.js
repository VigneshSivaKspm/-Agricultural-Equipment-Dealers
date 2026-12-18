import heroOverheadImg from '../assets/machinery/hero-tractor.jpg';
import miniPowerTillerImg from '../assets/implements/mini-power-tiller.jpg';
import compactFieldImg from '../assets/gallery/compact-field.jpg';
import showroomImg from '../assets/services/showroom.jpg';
import seedDrillImg from '../assets/implements/seed-drill.jpg';
import harvesterSafeImg from '../assets/gallery/harvester-safe.jpg';
import dealershipYardImg from '../assets/services/dealership-yard.jpg';
import agritechnicaTractorImg from '../assets/gallery/agritechnica-tractor.jpg';
import trailerImg from '../assets/implements/tractor-trailer.jpg';
import irrigationImg from '../assets/services/irrigation.jpg';

export const GALLERY_ITEMS = [
  {
    id: 'gal-1',
    title: 'Primary Tillage & Cultivated Field Rows',
    category: 'Field Demonstration',
    caption: 'Illustrative machinery demonstration showing straight cultivated field passes.',
    image: heroOverheadImg,
    alt: 'Aerial view of an agricultural tractor pulling a plough across cultivated soil rows',
    layout: 'hero'
  },
  {
    id: 'gal-2',
    title: 'Compact Power Tiller Unit',
    category: 'Compact Cultivation',
    caption: 'Illustrative compact rotary tiller suited to smaller plots and bund margins.',
    image: miniPowerTillerImg,
    alt: 'Walk-behind compact agricultural power tiller equipment',
    layout: 'portrait'
  },
  {
    id: 'gal-3',
    title: 'Compact Tractor with Guarded PTO Implement',
    category: 'Implement Pairing',
    caption: 'Illustrative compact tractor fitted with a shielded PTO driveline attachment.',
    image: compactFieldImg,
    alt: 'Compact agricultural tractor connected to a rear implement with guarded PTO shaft',
    layout: 'portrait'
  },
  {
    id: 'gal-4',
    title: 'Agricultural Machinery Dealership Yard',
    category: 'Showroom Concept',
    caption: 'Illustrative dealership showroom and equipment staging facility.',
    image: showroomImg,
    alt: 'Agricultural machinery dealership building with tractors lined outside',
    layout: 'standard'
  },
  {
    id: 'gal-5',
    title: 'Controlled Seed Placement Drill',
    category: 'Sowing Equipment',
    caption: 'Illustrative seed drill configuration in field working setting.',
    image: seedDrillImg,
    alt: 'Tractor-mounted seed drill implement in agricultural field',
    layout: 'standard'
  },
  {
    id: 'gal-6',
    title: 'Dryland Crop Harvesting Equipment',
    category: 'Harvesting',
    caption: 'Illustrative combine harvester working in open dryland field conditions.',
    image: harvesterSafeImg,
    alt: 'Agricultural combine harvester operating in a field',
    layout: 'standard'
  },
  {
    id: 'gal-7',
    title: 'Service Bay & Equipment Staging',
    category: 'Workshop & Service',
    caption: 'Illustrative dealership workshop and seasonal preparation bay.',
    image: dealershipYardImg,
    alt: 'Agricultural dealership service yard and machinery bay',
    layout: 'standard'
  },
  {
    id: 'gal-8',
    title: 'Modern Utility Tractor Chassis Detail',
    category: 'Engineering Showcase',
    caption: 'Illustrative utility tractor engineering presentation at agricultural exhibition.',
    image: agritechnicaTractorImg,
    alt: 'Modern agricultural tractor chassis and front axle assembly at machinery exhibition',
    layout: 'standard'
  },
  {
    id: 'gal-9',
    title: 'Agricultural Haulage Trailer',
    category: 'Farm Transport',
    caption: 'Illustrative heavy-duty agricultural trailer staged for produce transport.',
    image: trailerImg,
    alt: 'Agricultural haulage trailer parked in farm staging yard',
    layout: 'standard'
  },
  {
    id: 'gal-10',
    title: 'Impact Sprinkler Water Management',
    category: 'Irrigation Equipment',
    caption: 'Illustrative agricultural impact sprinkler assembly for field irrigation.',
    image: irrigationImg,
    alt: 'Close-up of metallic agricultural impact sprinkler head in green field',
    layout: 'standard'
  }
];
