export interface AccessoryItem {
  id: string;
  name: string;
  category: string;
  desc: string;
  status: 'coming-soon' | 'available';
  price?: string;
  buyUrl?: string;
  icon: 'pan' | 'strainer' | 'kulhar' | 'bundle';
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
    status: 'coming-soon',
    icon: 'pan',
  },
  {
    id: 'fine-mesh-strainer',
    name: 'Fine-Mesh Strainers',
    category: 'Brewing gear',
    desc: 'Double-mesh stainless steel strainer built to catch crushed cardamom, ginger, and loose tea cleanly.',
    status: 'coming-soon',
    icon: 'strainer',
  },
  {
    id: 'kulhars-drinkware',
    name: 'Kulhars & Drinkware',
    category: 'Drinkware',
    desc: 'Earthy handmade clay kulhars for hot masala chaii and clear glasses made to show off iced pours.',
    status: 'coming-soon',
    icon: 'kulhar',
  },
  {
    id: 'starter-bundles',
    name: 'Chaii Starter Bundles',
    category: 'Starter sets',
    desc: 'Signature blends paired with essential brewing tools so you can recreate the market cup at home.',
    status: 'coming-soon',
    icon: 'bundle',
  },
];
