import { CategoryOverviewItem, ProductCategoryId, ProductItem, SourcingCorridorNode } from '../types';

export const GENERATED_IMAGES = {
  heroGlobalTrade: '/src/assets/images/hero_global_trade_1796642889548.jpg',
  aboutSourcingEditorial: '/src/assets/images/about_sourcing_editorial_1796642889445.jpg',
  catFoodProducts: '/src/assets/images/cat_food_products_1796642889649.jpg',
  catBeverages: '/src/assets/images/cat_beverages_1796642890731.jpg',
  catFunctionalIngredients: '/src/assets/images/cat_functional_ingredients_1796642891939.jpg',
  globalLogisticsPort: '/src/assets/images/global_logistics_port_1796642891561.jpg',
} as const;

export const PRODUCT_FILTER_TABS: { id: ProductCategoryId; label: string }[] = [
  { id: 'all', label: 'All Categories' },
  { id: 'food-grocery', label: 'Food & Grocery' },
  { id: 'beverages', label: 'Beverages' },
  { id: 'functional', label: 'Functional Food Ingredients' },
  { id: 'processed', label: 'Processed Food' },
  { id: 'specialty', label: 'Specialty Ingredients' },
];

export const HOME_CATEGORIES: CategoryOverviewItem[] = [
  {
    id: 'food-products',
    title: 'Food Products',
    filterKey: 'food-grocery',
    description:
      'Pantry staples, extra virgin oils, artisanal grains, and culinary essentials imported for retail and foodservice distribution.',
    spanClass: 'lg:col-span-3',
    imageSrc: GENERATED_IMAGES.catFoodProducts,
    imageAlt: 'Cold-pressed extra virgin olive oil and artisanal pantry grains',
  },
  {
    id: 'beverages',
    title: 'Beverages',
    filterKey: 'beverages',
    description:
      'Single-origin coffees, botanical infusions, specialty teas, and craft non-alcoholic beverages for hospitality and retail.',
    spanClass: 'lg:col-span-3',
    imageSrc: GENERATED_IMAGES.catBeverages,
    imageAlt: 'Single-origin Arabica coffee beans and botanical loose-leaf teas',
  },
  {
    id: 'functional-ingredients',
    title: 'Functional Ingredients',
    filterKey: 'functional',
    description:
      'Botanical extracts, ceremonial powders, and nutrient-dense superfood inputs for modern FMCG formulation.',
    spanClass: 'lg:col-span-2',
    imageSrc: GENERATED_IMAGES.catFunctionalIngredients,
    imageAlt: 'Ceremonial grade matcha and standardized botanical extracts',
  },
  {
    id: 'specialty-processed',
    title: 'Specialty & Processed Foods',
    filterKey: 'processed',
    description:
      'Preserved delicacies, marinated antipasti, sauces, and ready-to-serve culinary formats for HoReCa buyers.',
    spanClass: 'lg:col-span-2',
    imageAlt: 'Preserved Mediterranean olives, sun-dried tomatoes, and marinated antipasti',
    editorialPlate: 'processed',
  },
  {
    id: 'bulk-ingredients',
    title: 'Bulk Food Ingredients',
    filterKey: 'food-grocery',
    description:
      'Raw cacao, tree nuts, ancient grains, and unrefined sweeteners in commercial bulk packaging for manufacturers.',
    spanClass: 'lg:col-span-2',
    imageAlt: 'Export-graded bulk grains, raw cacao nibs, and whole tree nuts',
    editorialPlate: 'bulk',
  },
];

export const PRODUCTS_CATALOGUE: ProductItem[] = [
  {
    id: 'extra-virgin-olive-oil',
    title: 'Extra Virgin Olive Oil',
    category: 'food-grocery',
    categoryLabel: 'Food & Grocery',
    origin: 'Mediterranean Basin',
    description:
      'First-harvest cold-pressed olive oil available in retail glass, foodservice tins, and bulk IBC formats.',
    packagingSpec: '500ml Glass · 5L Foodservice Tin · 1,000L IBC',
    imageSrc: GENERATED_IMAGES.catFoodProducts,
    imageAlt: 'Cold-Pressed Extra Virgin Olive Oil',
  },
  {
    id: 'single-origin-arabica',
    title: 'Single-Origin Arabica Coffee',
    category: 'beverages',
    categoryLabel: 'Beverages',
    origin: 'Highland Estates',
    description:
      'Whole-bean green and roasted specialty lots graded for hospitality groups, roasteries, and retail distribution.',
    packagingSpec: '60kg GrainPro Jute · 1kg Valve Bags',
    imageSrc: GENERATED_IMAGES.catBeverages,
    imageAlt: 'Single-Origin Arabica Coffee Beans',
  },
  {
    id: 'ceremonial-matcha',
    title: 'Ceremonial Matcha & Botanicals',
    category: 'functional',
    categoryLabel: 'Functional Ingredients',
    origin: 'East Asia',
    description:
      'Shade-grown stone-milled tea powders and standardized botanical extracts for functional beverage and FMCG brands.',
    packagingSpec: '1kg Foil Pouch · 20kg Fiber Drum',
    imageSrc: GENERATED_IMAGES.catFunctionalIngredients,
    imageAlt: 'Ceremonial Matcha & Botanical Extracts',
  },
  {
    id: 'preserved-olives-antipasti',
    title: 'Preserved Olives & Antipasti',
    category: 'processed',
    categoryLabel: 'Processed Food',
    origin: 'Southern Europe',
    description:
      'Brined table olives, sun-dried tomatoes, and marinated vegetables packed in foodservice jars and pouches.',
    packagingSpec: '1.5kg HoReCa Pouch · 4kg Catering Jar',
    imageAlt: 'Preserved Mediterranean Olives and Antipasti',
    editorialPlate: 'processed',
  },
  {
    id: 'black-truffle-condiments',
    title: 'Black Truffle Condiments',
    category: 'specialty',
    categoryLabel: 'Specialty Ingredients',
    origin: 'European Culinary Estates',
    description:
      'Preserved truffle preparations and concentrated culinary pastes tailored for fine dining and specialty retail.',
    packagingSpec: '180g Retail Glass · 500g Chef Jar',
    imageAlt: 'Black Truffle & Gourmet Infusions',
    editorialPlate: 'truffle',
  },
  {
    id: 'heirloom-grains-cacao',
    title: 'Heirloom Grains, Cacao & Nuts',
    category: 'food-grocery',
    categoryLabel: 'Food & Grocery',
    origin: 'Andean & Tropical Origins',
    description:
      'Cleaned, export-graded quinoa, raw cacao nibs, and whole tree nuts supplied in 25kg commercial sacks.',
    packagingSpec: '25kg Multi-Wall Kraft · 1MT Tote',
    imageAlt: 'Organic Quinoa, Cacao & Tree Nuts',
    editorialPlate: 'bulk',
  },
];

export const SOURCING_NODES: SourcingCorridorNode[] = [
  {
    id: 'americas-north',
    region: 'North America',
    hub: 'Tree Nuts & Heritage Grains',
    commodities: 'Almonds, specialty legumes, craft pantry inputs',
    cx: 205,
    cy: 155,
  },
  {
    id: 'americas-south',
    region: 'Andean & Tropical Origins',
    hub: 'Coffee, Cacao & Ancient Grains',
    commodities: 'Highland Arabica, raw cacao nibs, organic quinoa',
    cx: 285,
    cy: 300,
  },
  {
    id: 'europe-med',
    region: 'Mediterranean & Europe',
    hub: 'Primary Import & Consolidation Hub',
    commodities: 'Extra virgin olive oil, antipasti, preserved truffles',
    cx: 495,
    cy: 125,
    isPrimaryHub: true,
  },
  {
    id: 'africa-east',
    region: 'East & North Africa',
    hub: 'Single-Origin Botanicals & Coffee',
    commodities: 'Washed Arabica, hibiscus, aromatic spices',
    cx: 535,
    cy: 245,
  },
  {
    id: 'asia-east',
    region: 'East & Southeast Asia',
    hub: 'Functional Extracts & Tea Hub',
    commodities: 'Ceremonial matcha, botanical infusions, spice extracts',
    cx: 745,
    cy: 160,
    isPrimaryHub: true,
  },
  {
    id: 'oceania',
    region: 'Oceania',
    hub: 'Regional Distribution Corridor',
    commodities: 'Retail foodservice supply and cold-chain replenishment',
    cx: 835,
    cy: 330,
  },
];

export const CORPORATE_CONTACT = {
  headquarters: 'Paarth Enterprises (Regd. Office), Parikh Chal, Railway Station Road, Mandsaur',
  email: 'trade@vamiimports.co.in',
  phone: '+91 79871 82311',
  hours: 'Monday – Saturday, 10:00 – 19:00 IST',
};
