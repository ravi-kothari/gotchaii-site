import bollywoodMasala from '../assets/bollywood-masala.jpg';
import mysticBlue from '../assets/mystic-blue.jpg';
import immunityGold from '../assets/immunity-gold.jpg';
import autumnBreeze from '../assets/autumn-breeze.jpg';
import darjeelingRoyale from '../assets/darjeeling-royale.png';

export interface BrewStep {
  number: string;
  title: string;
  detail: string;
}

export interface BrewGuide {
  slug: string;
  name: string;
  kicker: string;
  methodTag: string;
  time: string;
  ratio: string;
  yield: string;
  caffeine: 'Caffeine-free' | 'Caffeinated';
  img: ImageMetadata;
  alt: string;
  /*
    Video slot for Google Flow walkthroughs.
    - Local video: place file in public/videos/ and set e.g. '/videos/bollywood-masala.mp4'
      (or use a full https:// URL to a hosted .mp4/.webm or embed page).
    - Leave empty ('') to show the blend photograph with a coming-soon badge.
  */
  videoUrl: string;
  videoCaption: string;
  ingredients: string[];
  steps: BrewStep[];
  icedLabel: string;
  icedNote: string;
  proTip: string;
}

export const brewGuides: BrewGuide[] = [
  {
    slug: 'bollywood-masala',
    name: 'Bollywood Masala',
    kicker: 'The lively classic',
    methodTag: 'Stovetop boil',
    time: '6–8 min',
    ratio: '1 heaping tbsp per cup',
    yield: '1 generous cup',
    caffeine: 'Caffeinated',
    img: bollywoodMasala,
    alt: 'Bollywood Masala package beside a glass of milky masala chaii and whole spices.',
    videoUrl: '',
    videoCaption: '',
    ingredients: [
      '1 cup cold water',
      '1 heaping tbsp Bollywood Masala blend',
      '1 cup whole milk (or creamy oat milk)',
      '1–2 tsp jaggery, brown sugar, or sweetener to taste',
    ],
    steps: [
      {
        number: '01',
        title: 'Boil water & whole spices',
        detail:
          'Combine 1 cup of cold water and 1 heaping tablespoon of Bollywood Masala in a small saucepan. Bring to a rolling boil and let it bubble for 2 minutes so the spices release their aromatics.',
      },
      {
        number: '02',
        title: 'Simmer the tea leaves',
        detail:
          'Lower the heat to medium and let the tea swell and deepen to a rich copper color for about 1–2 minutes. Gentle simmering builds body without bitterness.',
      },
      {
        number: '03',
        title: 'Pour milk & let it rise',
        detail:
          'Add 1 cup of whole milk (or creamy oat milk). Raise the heat and watch closely — as soon as the chaii foams and rises toward the rim, drop the heat and simmer 2–3 minutes.',
      },
      {
        number: '04',
        title: 'Strain, sweeten & pour',
        detail:
          'Turn off the heat and pour through a fine-mesh strainer into your mug. Sweeten with jaggery or brown sugar. For stall-style froth, pour back and forth between two cups before serving.',
      },
    ],
    icedLabel: 'Make it iced',
    icedNote:
      'Brew slightly stronger with half the water, let cool for 10 minutes, sweeten while warm, and pour over a tall glass of ice. Top with cold milk or salted cold foam.',
    proTip:
      'Resist skipping the boil. Steeping masala chaii in a mug leaves the ginger, cloves, and cardamom behind — the stovetop simmer is what unlocks full flavor.',
  },
  {
    slug: 'mystic-blue',
    name: 'Mystic Blue',
    kicker: 'The color-changing ritual',
    methodTag: 'Hot or iced steep',
    time: '4–5 min',
    ratio: '1 tsp per 8 oz cup',
    yield: '1 vivid cup',
    caffeine: 'Caffeine-free',
    img: mysticBlue,
    alt: 'Mystic Blue package beside a glass cup of vivid blue butterfly-pea tea.',
    videoUrl: '',
    videoCaption: '',
    ingredients: [
      '8 oz just-off-boiling water (about 195–205°F)',
      '1 tsp Mystic Blue botanical blend',
      'Fresh lemon or lime wedge (for the color shift)',
      'Optional: honey, agave, or ice',
    ],
    steps: [
      {
        number: '01',
        title: 'Heat fresh water',
        detail:
          'Bring filtered water just to a boil, then let it settle off the heat for 30 seconds so the delicate botanical petals keep their bright, smooth flavor.',
      },
      {
        number: '02',
        title: 'Steep until deep cobalt',
        detail:
          'Pour the hot water over 1 teaspoon of Mystic Blue in a clear mug or infuser so you can watch the deep indigo color bloom. Steep for 4–5 minutes.',
      },
      {
        number: '03',
        title: 'Strain cleanly',
        detail:
          'Strain the petals through a fine-mesh sieve or remove your infuser. Leave as-is for a pure electric-blue cup.',
      },
      {
        number: '04',
        title: 'Add citrus for the magic',
        detail:
          'Squeeze in fresh lemon or lime juice and stir gently — watch the pH shift turn the drink from vivid blue to glowing violet-pink in seconds.',
      },
    ],
    icedLabel: 'Color-change iced mocktail',
    icedNote:
      'Steep double-strength in half the hot water, chill over plenty of ice, add a drizzle of honey or simple syrup, and finish with sparkling water and a squeeze of lime.',
    proTip:
      'Serve in clear glass! Mystic Blue is naturally caffeine-free and shines both before and after the citrus swirl.',
  },
  {
    slug: 'immunity-gold',
    name: 'Immunity Gold',
    kicker: 'The golden ritual',
    methodTag: 'Steep or golden milk',
    time: '5–7 min',
    ratio: '1 tsp per cup',
    yield: '1 warming cup',
    caffeine: 'Caffeine-free',
    img: immunityGold,
    alt: 'Immunity Gold package beside a clay cup of golden turmeric tea.',
    videoUrl: '',
    videoCaption: '',
    ingredients: [
      '1 cup hot water (or half water, half milk)',
      '1 tsp Immunity Gold turmeric tisane',
      'Optional: pinch of honey or jaggery',
      'Optional: splash of oat, almond, or whole milk',
    ],
    steps: [
      {
        number: '01',
        title: 'Choose water or golden milk',
        detail:
          'For a light herbal cup, use 1 cup of water. For a richer golden latte, combine ½ cup water and ½ cup milk in a small saucepan.',
      },
      {
        number: '02',
        title: 'Simmer or cover & steep',
        detail:
          'Bring water to a boil and simmer Immunity Gold for 5 minutes (or pour boiling water over the blend, cover, and steep 6–7 minutes) to coax out the turmeric and spice warmth.',
      },
      {
        number: '03',
        title: 'Warm the milk (optional)',
        detail:
          'If making a golden latte, pour in your milk and gently heat until steaming and glossy — no hard boil needed once milk is added.',
      },
      {
        number: '04',
        title: 'Strain & sweeten softly',
        detail:
          'Pour through a fine-mesh strainer. Stir in honey or jaggery while warm to balance the earthy turmeric and peppery finish.',
      },
    ],
    icedLabel: 'Make it iced',
    icedNote:
      'Simmer a concentrated batch in water, strain, stir in honey, and cool. Pour over ice with cold oat milk for a refreshing iced golden latte.',
    proTip:
      'Turmeric pairs beautifully with a touch of healthy fat from whole, coconut, or oat milk — it rounds out the spice and gives a velvety golden cup.',
  },
  {
    slug: 'autumn-breeze',
    name: 'Autumn Breeze',
    kicker: 'The cozy seasonal cup',
    methodTag: 'Hot steep or stovetop',
    time: '4–5 min',
    ratio: '1 tsp per 8 oz cup',
    yield: '1 cozy cup',
    caffeine: 'Caffeinated',
    img: autumnBreeze,
    alt: 'Autumn Breeze package beside a bowl of tea with cinnamon and dried apple.',
    videoUrl: '',
    videoCaption: '',
    ingredients: [
      '8 oz hot water (about 205–212°F)',
      '1 tsp Autumn Breeze black apple-cinnamon blend',
      'Optional: brown sugar, maple syrup, or honey',
      'Optional: splash of steamed milk or apple cider',
    ],
    steps: [
      {
        number: '01',
        title: 'Warm your water & mug',
        detail:
          'Bring fresh water to a rolling boil. A quick hot rinse in your mug keeps the spiced apple-cinnamon aromas lifted longer.',
      },
      {
        number: '02',
        title: 'Steep the black tea & fruit',
        detail:
          'Pour hot water over 1 teaspoon of Autumn Breeze and steep covered for 4–5 minutes so the black tea stays smooth while the apple and cinnamon bloom.',
      },
      {
        number: '03',
        title: 'Strain away leaves & spices',
        detail:
          'Strain cleanly into your mug. If you enjoy a creamier finish, add a splash of steamed milk right after straining.',
      },
      {
        number: '04',
        title: 'Sweeten & savor',
        detail:
          'Try a drizzle of maple syrup or brown sugar to bring out the baked-apple notes. Garnish with a cinnamon stick when hosting.',
      },
    ],
    icedLabel: 'Crisp iced apple chaii',
    icedNote:
      'Steep double-strength for 5 minutes, strain over ice, and top with chilled water or a splash of apple cider for an autumn iced refresher.',
    proTip:
      'Want it extra bold? Give it a 2-minute gentle simmer on the stovetop with milk for an apple-cinnamon latte feel.',
  },
  {
    slug: 'darjeeling-royale',
    name: 'Darjeeling Royale',
    kicker: 'The bright garden classic',
    methodTag: 'Delicate hot or iced steep',
    time: '3–4 min',
    ratio: '1 tsp per 8 oz cup',
    yield: '1 bright cup',
    caffeine: 'Caffeinated',
    img: darjeelingRoyale,
    alt: 'Darjeeling Royale package beside a warm cup of amber Darjeeling black tea and loose leaves.',
    videoUrl: '',
    videoCaption: '',
    ingredients: [
      '8 oz filtered water just off the boil (195–200°F)',
      '1 tsp Darjeeling Royale orthodox black tea',
      'Optional: fresh lemon twist or touch of honey',
      'Optional: fresh lemonade or peach slice for iced pours',
    ],
    steps: [
      {
        number: '01',
        title: 'Heat water just under boiling',
        detail:
          'Bring fresh water to a boil and let it rest off the heat for 45–60 seconds so it settles around 195–200°F — gentle heat protects the delicate floral aroma.',
      },
      {
        number: '02',
        title: 'Warm your cup & add leaves',
        detail:
          'Rinse your teapot or mug with hot water, then add 1 teaspoon of whole-leaf Darjeeling Royale into an infuser or strainer.',
      },
      {
        number: '03',
        title: 'Steep 3–4 minutes',
        detail:
          'Pour the water over the leaves and steep uncovered for 3–4 minutes until the liquor glows bright amber-gold. Taste at 3 minutes so it stays crisp and smooth.',
      },
      {
        number: '04',
        title: 'Strain & enjoy bright',
        detail:
          'Remove the leaves promptly to avoid over-steeping. Sip plain to catch the light muscatel notes, or add a tiny twist of lemon or drop of honey.',
      },
    ],
    icedLabel: 'Iced Darjeeling lemonade',
    icedNote:
      'Steep double-strength for 4 minutes, chill completely over a tall glass of ice, and top with fresh lemonade or a splash of peach and ginger for a crisp refresher.',
    proTip:
      'Orthodox Darjeeling shines brightest on its own without heavy milk — keep the water just under a rolling boil so the floral muscatel notes stay sweet instead of brisk.',
  },
];
