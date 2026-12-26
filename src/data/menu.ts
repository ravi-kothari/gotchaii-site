import rawMenu from './menu.json';

export interface MenuEvent {
  title: string;
  season: string;
  schedule: string;
  address: string;
  note: string;
}

export interface MenuDrink {
  id: string;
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
