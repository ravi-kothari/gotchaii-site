import rawMenu from './menu.json';
import cafeDrinks from '../assets/cafe-drinks.png';
import mangoMasalaImg from '../assets/drinks/mango-masala.jpg';
import mysticBlueImg from '../assets/drinks/mystic-blue.jpg';
import masalaColdFoamImg from '../assets/drinks/masala-cold-foam.jpg';
import classicStovetopMasalaImg from '../assets/drinks/classic-stovetop-masala.jpg';
import immunityGoldLatteImg from '../assets/drinks/immunity-gold-latte.jpg';
import autumnBreezeChaiiImg from '../assets/drinks/autumn-breeze-chaii.jpg';

export interface MenuEvent {
  title: string;
  season: string;
  schedule: string;
  address: string;
  note: string;
}

export interface MenuDrink {
  id: string;
  imageKey?: string;
  name: string;
  notes: string;
  description: string;
  pouringNow: boolean;
  featuredOnHome: boolean;
  seasonTag: string;
  served: string;
  caffeine: string;
  price: string;
}

export interface MenuData {
  liveSheetCsvUrl: string;
  currentEvent: MenuEvent;
  drinks: MenuDrink[];
}

export const drinkImageMap: Record<string, { img: ImageMetadata; alt: string }> = {
  'mango-masala': {
    img: mangoMasalaImg,
    alt: 'Layered iced Mango Masala chaii in a fluted glass topped with diced mango and rose petals.',
  },
  'mystic-blue': {
    img: mysticBlueImg,
    alt: 'Vivid cobalt-blue iced Mystic Blue butterfly-pea tea with lime wheels and a violet citrus swirl.',
  },
  'masala-cold-foam': {
    img: masalaColdFoamImg,
    alt: 'Iced Masala Cold Foam chaii crowned with silky ivory salted foam, rose petals, and crushed cardamom.',
  },
  'classic-stovetop-masala': {
    img: classicStovetopMasalaImg,
    alt: 'Steaming handmade terracotta kulhar filled with frothy stovetop masala chaii beside whole spices.',
  },
  'immunity-gold-latte': {
    img: immunityGoldLatteImg,
    alt: 'Steaming ceramic cup of golden turmeric Immunity Gold Latte with cinnamon-dusted foam and fresh turmeric.',
  },
  'autumn-breeze-chaii': {
    img: autumnBreezeChaiiImg,
    alt: 'Steaming stoneware mug of amber Autumn Breeze spiced apple-cinnamon chaii with dried apple wheel.',
  },
  default: {
    img: cafeDrinks,
    alt: 'Three iced Got Chaii pours: Mango Masala, Mystic Blue, and Masala Cold Foam.',
  },
};

export function getDrinkImage(drink: MenuDrink): { img: ImageMetadata; alt: string } {
  const key = (drink.imageKey || drink.id || '').trim().toLowerCase();
  return drinkImageMap[key] || drinkImageMap.default;
}

function validateMenu(data: unknown): MenuData {
  if (!data || typeof data !== 'object') {
    throw new Error('src/data/menu.json must contain a JSON object.');
  }
  const obj = data as Partial<MenuData>;
  if (!obj.currentEvent || typeof obj.currentEvent.title !== 'string') {
    throw new Error('src/data/menu.json is missing currentEvent.title.');
  }
  if (!Array.isArray(obj.drinks)) {
    throw new Error('src/data/menu.json must contain a "drinks" array.');
  }

  obj.drinks.forEach((drink, idx) => {
    if (!drink || typeof drink !== 'object') {
      throw new Error(`src/data/menu.json drinks[${idx}] must be an object.`);
    }
    if (!drink.id?.trim()) {
      throw new Error(`src/data/menu.json drinks[${idx}] is missing a non-empty "id".`);
    }
    if (!drink.name?.trim()) {
      throw new Error(`src/data/menu.json drinks[${idx}] ("${drink.id}") is missing a non-empty "name".`);
    }
    if (!drink.notes?.trim()) {
      throw new Error(`src/data/menu.json drinks[${idx}] ("${drink.id}") is missing a non-empty "notes" field.`);
    }
  });

  return obj as MenuData;
}

export const menuData: MenuData = validateMenu(rawMenu);

export function getAllDrinks(): MenuDrink[] {
  return menuData.drinks;
}

export function getHomePours(): MenuDrink[] {
  const featured = menuData.drinks.filter((d) => d.featuredOnHome);
  if (featured.length > 0) {
    return featured.slice(0, 3);
  }
  return menuData.drinks.filter((d) => d.pouringNow).slice(0, 3);
}
