import field25Img from '../assets/tractors/field-25.jpg';
import terra35Img from '../assets/tractors/terra-35.jpg';
import force45Img from '../assets/tractors/force-45.jpg';
import titan50Img from '../assets/tractors/titan-50.jpg';
import max60Img from '../assets/tractors/max-60.jpg';
import pro75Img from '../assets/tractors/pro-75.jpg';

export const TRACTOR_FILTERS = [
  'All Machinery',
  'Compact Tractors',
  'Utility Tractors',
  'High-Power Tractors',
  '2WD',
  '4WD'
];

export const TRACTORS = [
  {
    id: 'leo-agro-field-25',
    name: 'LEO Agro Field 25',
    hp: '25 HP',
    hpNumeric: 25,
    drive: '2WD',
    category: 'Compact Tractors',
    price: '₹4,25,000',
    application: 'Orchards, inter-row cultivation & compact landholdings',
    description:
      'A compact tractor concept intended for lighter agricultural operations, smaller landholdings and applications requiring manoeuvrability.',
    image: field25Img,
    alt: 'Illustrative compact 25 HP 2WD agricultural tractor concept shown in showroom setup',
    specs: {
      engineConfiguration: '3-cylinder diesel concept',
      transmission: '6F + 2R sliding mesh concept',
      steering: 'Mechanical / optional power steering concept',
      pto: '540 RPM concept',
      hydraulicLift: '850 kg (illustrative)',
      fuelTank: '28 litres (illustrative)',
      hitchCategory: 'Category I concept',
      suitableImplements: 'Mini rotavators, orchard sprayers, light cultivators'
    }
  },
  {
    id: 'leo-agro-terra-35',
    name: 'LEO Agro Terra 35',
    hp: '35 HP',
    hpNumeric: 35,
    drive: '2WD',
    category: 'Utility Tractors',
    price: '₹5,65,000',
    application: 'Routine cultivation, haulage & medium implements',
    description:
      'A versatile tractor concept designed around routine cultivation, transport and compatible agricultural implements.',
    image: terra35Img,
    alt: 'Illustrative 35 HP 2WD utility agricultural tractor concept',
    specs: {
      engineConfiguration: '3-cylinder concept',
      transmission: '8F + 2R',
      steering: 'Power steering concept',
      pto: '540 RPM concept',
      hydraulicLift: '1,200 kg',
      fuelTank: '45 litres',
      hitchCategory: 'Category I / II concept',
      suitableImplements: '5 ft rotary tiller, 9-tine cultivator, 9-row seed drill'
    }
  },
  {
    id: 'leo-agro-force-45',
    name: 'LEO Agro Force 45',
    hp: '45 HP',
    hpNumeric: 45,
    drive: '2WD',
    category: 'Utility Tractors',
    price: '₹7,25,000',
    application: 'General farm operations, tillage & PTO implements',
    description:
      'A mid-range tractor concept for general farm operations, land preparation and compatible PTO-driven implements.',
    image: force45Img,
    alt: 'Illustrative 45 HP 2WD mid-range agricultural tractor concept',
    specs: {
      engineConfiguration: '3-cylinder concept',
      transmission: '8F + 2R',
      steering: 'Power steering concept',
      pto: '540 RPM concept',
      hydraulicLift: '1,600 kg',
      fuelTank: '50 litres',
      hitchCategory: 'Category II concept',
      suitableImplements: '6 ft rotavator, 2-bottom MB plough, 3-tonne trailer'
    }
  },
  {
    id: 'leo-agro-titan-50',
    name: 'LEO Agro Titan 50',
    hp: '50 HP',
    hpNumeric: 50,
    drive: '4WD',
    category: 'Utility Tractors',
    price: '₹8,95,000',
    application: 'Wetland puddling, heavy tillage & high-traction terrain',
    description:
      'A four-wheel-drive tractor concept intended for applications requiring additional traction under suitable field conditions.',
    image: titan50Img,
    alt: 'Illustrative 50 HP 4WD agricultural tractor concept',
    specs: {
      engineConfiguration: '3-cylinder concept',
      transmission: '12F + 12R',
      steering: 'Power steering concept',
      pto: '540 RPM concept',
      hydraulicLift: '1,800 kg',
      fuelTank: '60 litres',
      hitchCategory: 'Category II concept',
      suitableImplements: '7 ft rotavator, disc harrow, paddy wetland cage wheels'
    }
  },
  {
    id: 'leo-agro-max-60',
    name: 'LEO Agro Max 60',
    hp: '60 HP',
    hpNumeric: 60,
    drive: '4WD',
    category: 'High-Power Tractors',
    price: '₹10,75,000',
    application: 'Heavy-duty soil preparation & commercial contracting',
    description:
      'A higher-power agricultural tractor concept designed around larger implements and more demanding field operations.',
    image: max60Img,
    alt: 'Illustrative 60 HP 4WD higher-power agricultural tractor concept',
    specs: {
      engineConfiguration: '4-cylinder turbo concept',
      transmission: '12F + 12R synchromesh concept',
      steering: 'Hydrostatic power steering concept',
      pto: '540 / 540E RPM concept',
      hydraulicLift: '2,100 kg (illustrative)',
      fuelTank: '65 litres (illustrative)',
      hitchCategory: 'Category II heavy concept',
      suitableImplements: '7 ft heavy rotavator, 12-disc harrow, boom sprayer'
    }
  },
  {
    id: 'leo-agro-pro-75',
    name: 'LEO Agro Pro 75',
    hp: '75 HP',
    hpNumeric: 75,
    drive: '4WD',
    category: 'High-Power Tractors',
    price: '₹13,50,000',
    isFlagship: true,
    application: 'Commercial estates, heavy haulage & high-capacity implements',
    description:
      'A high-capacity tractor concept intended for commercial farming operations and compatible heavy-duty agricultural implements.',
    image: pro75Img,
    alt: 'Illustrative 75 HP 4WD flagship agricultural tractor concept',
    specs: {
      engineConfiguration: '4-cylinder intercooled concept',
      transmission: '16F + 8R shuttle shift concept',
      steering: 'Hydrostatic power steering concept',
      pto: '540 / 1000 RPM dual concept',
      hydraulicLift: '2,500 kg (illustrative)',
      fuelTank: '80 litres (illustrative)',
      hitchCategory: 'Category II / III concept',
      suitableImplements: 'Heavy-duty disc harrows, multi-row planters, commercial trailers'
    }
  }
];

export const COMPARISON_MODELS = [
  {
    id: 'leo-agro-terra-35',
    shortName: 'Terra 35',
    hp: '35 HP',
    drive: '2WD',
    engineConfiguration: '3-cylinder concept',
    transmission: '8F + 2R',
    steering: 'Power steering concept',
    pto: '540 RPM concept',
    hydraulicLift: '1,200 kg',
    fuelTank: '45 litres',
    price: '₹5,65,000',
    image: terra35Img
  },
  {
    id: 'leo-agro-force-45',
    shortName: 'Force 45',
    hp: '45 HP',
    drive: '2WD',
    engineConfiguration: '3-cylinder concept',
    transmission: '8F + 2R',
    steering: 'Power steering concept',
    pto: '540 RPM concept',
    hydraulicLift: '1,600 kg',
    fuelTank: '50 litres',
    price: '₹7,25,000',
    image: force45Img
  },
  {
    id: 'leo-agro-titan-50',
    shortName: 'Titan 50',
    hp: '50 HP',
    drive: '4WD',
    engineConfiguration: '3-cylinder concept',
    transmission: '12F + 12R',
    steering: 'Power steering concept',
    pto: '540 RPM concept',
    hydraulicLift: '1,800 kg',
    fuelTank: '60 litres',
    price: '₹8,95,000',
    image: titan50Img
  }
];

export const TECHNICAL_EXPLANATIONS = [
  {
    term: 'Engine Horsepower',
    detail:
      'Indicates gross mechanical output produced by the engine. Actual field capability also depends on torque backup, gearing and soil conditions.'
  },
  {
    term: 'PTO Horsepower',
    detail:
      'Power delivered at the rear Power Take-Off shaft to drive active implements like rotavators, sprayers and threshers.'
  },
  {
    term: 'Hydraulic Lifting Capacity',
    detail:
      'Illustrative maximum load the three-point linkage can raise. Heavy mounted implements require matching lift reserve and front ballast.'
  },
  {
    term: 'Transmission Configuration',
    detail:
      'Forward and reverse gear counts (e.g., 8F + 2R or 12F + 12R) control working speed matching across tillage, sowing and transport.'
  },
  {
    term: '2WD and 4WD',
    detail:
      '2WD drives the rear axle for standard dryland and haulage tasks; 4WD engages the front axle for extra traction in wet or sloping terrain.'
  },
  {
    term: 'Implement Compatibility',
    detail:
      'Depends on tractor PTO HP, hitch category, hydraulic flow, lift capacity and manufacturer recommendations — never horsepower alone.'
  }
];
