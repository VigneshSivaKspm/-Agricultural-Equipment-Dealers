import paddyImg from '../assets/crops/paddy-salem.jpg';
import sugarcaneImg from '../assets/crops/sugarcane-india.jpg';
import coconutImg from '../assets/crops/coconut-farm.jpg';
import maizeImg from '../assets/crops/maize-field.jpg';
import vegetableImg from '../assets/crops/vegetable-field.jpg';

export const CROP_SOLUTIONS = [
  {
    id: 'paddy',
    name: 'Paddy Farming',
    shortName: 'Paddy',
    image: paddyImg,
    alt: 'Lush green paddy fields in Tamil Nadu suitable for wet-land rice cultivation',
    description:
      'Explore machinery concepts suitable for rice cultivation, field preparation, transplantation and harvesting under appropriate field conditions.',
    categories: [
      'Power tillers',
      'Paddy transplanters',
      'Suitable rotary tillers',
      'Rice harvesting machinery',
      'Agricultural pumps'
    ]
  },
  {
    id: 'sugarcane',
    name: 'Sugarcane Farming',
    shortName: 'Sugarcane',
    image: sugarcaneImg,
    alt: 'Mature Indian sugarcane plantation rows',
    description:
      'Discover machinery categories relevant to sugarcane field preparation, crop management and agricultural transport.',
    categories: [
      'Utility tractors',
      'Cultivators',
      'Suitable ridgers',
      'Agricultural trailers',
      'Crop-specific harvesting equipment'
    ]
  },
  {
    id: 'coconut',
    name: 'Coconut & Plantation Farming',
    shortName: 'Coconut & Plantations',
    image: coconutImg,
    alt: 'Coconut plantation grove suited to compact agricultural equipment',
    description:
      'Explore compact and manoeuvrable machinery concepts for plantation environments and restricted working spaces.',
    categories: [
      'Compact tractors',
      'Mini power tillers',
      'Brush cutters',
      'Suitable sprayers',
      'Irrigation equipment'
    ]
  },
  {
    id: 'maize-groundnut',
    name: 'Maize & Groundnut Farming',
    shortName: 'Maize & Groundnut',
    image: maizeImg,
    alt: 'Dryland maize cultivation field under clear daylight',
    description:
      'Discover machinery categories supporting land preparation, sowing and crop-specific harvesting operations.',
    categories: [
      'Seed drills',
      'Cultivators',
      'Disc harrows',
      'Crop-specific harvesting equipment',
      'Threshers'
    ]
  },
  {
    id: 'vegetable-horticulture',
    name: 'Vegetable & Horticulture Farming',
    shortName: 'Vegetables & Horticulture',
    image: vegetableImg,
    alt: 'Organised green vegetable cultivation rows',
    description:
      'Explore machinery concepts designed around smaller cultivation spaces and specialised farming operations.',
    categories: [
      'Compact tillers',
      'Bed preparation implements',
      'Suitable seeders',
      'Irrigation equipment',
      'Crop application equipment'
    ]
  }
];
