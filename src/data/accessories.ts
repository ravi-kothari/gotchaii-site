import chaiPan from '../assets/accessories/chai-pan.jpg';
import fineMeshStrainer from '../assets/accessories/fine-mesh-strainer.jpg';
import kulharsDrinkware from '../assets/accessories/kulhars-drinkware.jpg';
import starterBundle from '../assets/accessories/starter-bundle.jpg';

export interface AccessoryItem {
  id: string;
  name: string;
  category: string;
  desc: string;
  img: ImageMetadata;
  alt: string;
  status: 'coming-soon' | 'available';
  price?: string;
  buyUrl?: string;
}

/*
  Ritual-first accessories inspired by Amala Chai & Chai Guys.
  Flip any item to status: 'available' and add price + buyUrl once stocked
  in Square Online.
*/
export const accessories: AccessoryItem[] = [
  {
    id: 'chai-pan',
    name: 'Chai Pans (Tapeli)',
    category: 'Brewing gear',
    desc: 'Stovetop pouring saucepan sized for boiling whole spices, tea, and milk together — no messy drips.',
    img: chaiPan,
    alt: 'Cream enamel chai pouring pan with a wooden handle simmering masala chaii with whole cardamom pods and cinnamon.',
    status: 'coming-soon',
  },
  {
    id: 'fine-mesh-strainer',
    name: 'Fine-Mesh Strainers',
    category: 'Brewing gear',
    desc: 'Double-mesh stainless steel strainer built to catch crushed cardamom, ginger, and loose tea cleanly.',
    img: fineMeshStrainer,
    alt: 'Stainless steel fine-mesh chai strainer resting on a speckled ceramic mug as hot masala chaii pours through.',
    status: 'coming-soon',
  },
  {
    id: 'kulhars-drinkware',
    name: 'Kulhars & Drinkware',
    category: 'Drinkware',
    desc: 'Earthy handmade clay kulhars for hot masala chaii and clear glasses made to show off iced pours.',
    img: kulharsDrinkware,
    alt: 'Two handmade terracotta clay kulhar cups beside a fluted glass of iced chaii on an antique brass tray.',
    status: 'coming-soon',
  },
  {
    id: 'starter-bundles',
    name: 'Chaii Starter Bundles',
    category: 'Starter sets',
    desc: 'Signature blends paired with essential brewing tools so you can recreate the market cup at home.',
    img: starterBundle,
    alt: 'Indian chai starter kit with hammered pouring pan, fine-mesh strainer, clay kulhar cups, spice bowl, and cream tea tin.',
    status: 'coming-soon',
  },
];
