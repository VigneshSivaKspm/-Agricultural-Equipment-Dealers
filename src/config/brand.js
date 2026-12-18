import localLogo from '../assets/brand/logo.png';

export const BRAND_CONFIG = {
  businessName: 'LEO Agro',
  tagline: 'Powering Farms. Growing Futures.',
  supportingDescriptor: 'Agricultural Equipment',
  industry: 'Agricultural Machinery & Farm Mechanisation',
  isDemo: true,
  demoBannerText:
    'Demonstration Website — All models, specifications, prices, team profiles, testimonials and enquiries are illustrative.',
  officialLogoUrl: 'https://www.legendaryone.in/logo.png',
  localLogoSrc: localLogo,
  developerAttribution: {
    prefix: 'Crafted By',
    brand: 'Legendary One',
    url: 'https://www.legendaryone.in/'
  },
  contactPlaceholders: {
    address: 'Your City, Tamil Nadu, India',
    regionShort: 'Tamil Nadu, India',
    phone: '+91 XXXXX XXXXX',
    email: 'hello@example.com',
    hoursWeekday: 'Mon–Sat, 9 AM–6 PM',
    hoursSunday: 'Sunday: By appointment — demonstration only'
  },
  navigationLinks: [
    { label: 'Home', href: '#home', id: 'home' },
    { label: 'Machinery', href: '#machinery', id: 'machinery' },
    { label: 'Implements', href: '#implements', id: 'implements' },
    { label: 'Farm Solutions', href: '#farm-solutions', id: 'farm-solutions' },
    { label: 'Service', href: '#service', id: 'service' },
    { label: 'About', href: '#about', id: 'about' }
  ],
  themeColors: {
    forestGreen: '#183D2B',
    machineryGreen: '#285C3B',
    harvestGold: '#E8B33E',
    fieldOlive: '#718355',
    warmIvory: '#F8F5EC',
    pureWhite: '#FFFFFF',
    earthBrown: '#785A3C',
    industrialCharcoal: '#202820',
    mutedStone: '#626B60',
    deepForest: '#10271D',
    softSage: '#E7EDE3',
    machineryBorder: '#D7DED3',
    darkGold: '#805900'
  }
};
