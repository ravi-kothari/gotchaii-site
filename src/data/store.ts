import mysticBlue from '../assets/mystic-blue.jpg';
import immunityGold from '../assets/immunity-gold.jpg';
import bollywoodMasala from '../assets/bollywood-masala.jpg';
import autumnBreeze from '../assets/autumn-breeze.jpg';
import darjeelingRoyale from '../assets/darjeeling-royale.png';

/*
  Central store configuration.
  Leave URLs blank until the Square Online store is published — buttons will
  cleanly fall back to in-page anchors until then. Once live, paste the
  Square store URL and per-product links here to wire every Buy button at once.
*/
export const storeConfig = {
  squareStoreUrl: 'https://gotchaii.square.site',
  // Optional hero video slot: drop e.g. hero-blends.mp4 into public/videos/
  // and set '/videos/hero-blends.mp4' here to replace the moving blend reel.
  heroVideoUrl: '',
  // Optional growth & inquiry hooks (leave blank until ready).
  eGiftCardUrl: '',
  contactEmail: '',
  cateringFormUrl: '',
  blendPrice: '$12.99',
  giftBoxPrice: '$14.99',
  productUrls: {
    'mystic-blue': 'https://gotchaii.square.site/product/mystic-blue/QGVWJXEAQUKBHBLMTC4LAFXF',
    'immunity-gold': 'https://gotchaii.square.site/product/immunity-gold/6WIJ2V2IBLFNIAEYI7GBME47',
    'bollywood-masala': 'https://gotchaii.square.site/product/bollywood-masala/D3IXHDMPFM323MTTLMQLBVAL',
    'autumn-breeze': 'https://gotchaii.square.site/product/autumn-breeze/ADKUBKNPTB5MCSLZ2S6U6XBX',
    'darjeeling-royale': 'https://gotchaii.square.site/product/darjeeling-royale/XXMG5RAL6IPPPOXBIQKKZXRW',
    'gift-box': 'https://gotchaii.square.site/product/gift-box/DF2S2PZAZKMF6ITIH3WICQNQ',
  } as Record<string, string>,
};

export interface ShopHref {
  href: string;
  external: boolean;
}

export function resolveShopHref(
  basePath: string,
  slug?: string,
  fallbackHash = '#blends',
): ShopHref {
  const productUrl = slug ? storeConfig.productUrls[slug]?.trim() : '';
  if (productUrl) {
    return { href: productUrl, external: true };
  }

  const storeUrl = storeConfig.squareStoreUrl.trim();
  if (storeUrl) {
    return { href: storeUrl, external: true };
  }

  const normalizedBase = basePath.replace(/\/$/, '');
  const normalizedFallback = fallbackHash.replace(/^\//, '');
  return {
    href: `${normalizedBase}/${normalizedFallback}`,
    external: false,
  };
}

export interface Blend {
  slug: string;
  name: string;
  kicker: string;
  note: string;
  caffeine: 'Caffeine-free' | 'Caffeinated';
  desc: string;
  img: ImageMetadata;
  alt: string;
}

export const blends: Blend[] = [
  {
    slug: 'mystic-blue',
    name: 'Mystic Blue',
    kicker: 'The color-changing ritual',
    note: 'Blue tea · 100g',
    caffeine: 'Caffeine-free',
    desc: 'A vivid botanical infusion that turns every glass into a moment.',
    img: mysticBlue,
    alt: 'Mystic Blue package beside a glass cup of vivid blue butterfly-pea tea.',
  },
  {
    slug: 'immunity-gold',
    name: 'Immunity Gold',
    kicker: 'The golden ritual',
    note: 'Turmeric tisane · 100g',
    caffeine: 'Caffeine-free',
    desc: 'A warming turmeric tisane with layered Indian spices.',
    img: immunityGold,
    alt: 'Immunity Gold package beside a clay cup of golden turmeric tea.',
  },
  {
    slug: 'bollywood-masala',
    name: 'Bollywood Masala',
    kicker: 'The lively classic',
    note: 'Masala chaii · 250g',
    caffeine: 'Caffeinated',
    desc: 'A joyful, full-bodied masala chaii with a warm spice finish.',
    img: bollywoodMasala,
    alt: 'Bollywood Masala package beside a glass of milky masala chaii and whole spices.',
  },
  {
    slug: 'autumn-breeze',
    name: 'Autumn Breeze',
    kicker: 'The cozy seasonal cup',
    note: 'Black apple cinnamon · 100g',
    caffeine: 'Caffeinated',
    desc: 'Black tea, apple and cinnamon wrapped in a warm, comforting blend.',
    img: autumnBreeze,
    alt: 'Autumn Breeze package beside a bowl of tea with cinnamon and dried apple.',
  },
  {
    slug: 'darjeeling-royale',
    name: 'Darjeeling Royale',
    kicker: 'The bright garden classic',
    note: 'Orthodox black tea · 100g',
    caffeine: 'Caffeinated',
    desc: 'A crisp, aromatic Darjeeling black tea — bright, floral, and effortless hot or over ice.',
    img: darjeelingRoyale,
    alt: 'Darjeeling Royale package beside a warm cup of amber Darjeeling black tea and loose leaves.',
  },
];
