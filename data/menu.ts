import { menuProducts } from './menu-products';

export interface CategoryInfo {
  id: string;
  label: string;
  breadcrumb?: string;
  eyebrow: string;
  heading: string;
  description: string;
  searchPlaceholder: string;
  heroImage?: {
    src: string;
    alt: string;
  };
  dietaryFilters: Array<{ id: string; label: string }>;
  sortSummary: string;
  conversion: {
    eyebrow: string;
    heading: string;
    description: string;
    actionLabel: string;
    actionHref: string;
  };
}

export const menuCategories: Record<string, CategoryInfo> = {
  all: {
    id: 'all',
    label: 'All good things',
    eyebrow: 'FULL MENU • MADE FRESH DAILY',
    heading: 'What are you craving?',
    description:
      'From morning coffee to weekend feasts, browse the good stuff, choose a quantity, and order every happy meal.',
    searchPlaceholder: 'Search dishes, ingredients or products...',
    dietaryFilters: [
      { id: 'all', label: 'All Foods' },
      { id: 'vegetarian', label: 'Vegetarian' },
      { id: 'vegan', label: 'Vegan' },
      { id: 'gluten-free', label: 'Gluten-free' },
    ],
    sortSummary: 'Showing all good things • Prices include tax',
    conversion: {
      eyebrow: 'YOUR NEXT GOOD MEAL',
      heading: 'Come hungry. Leave happy.',
      description: 'Pull up a chair, pick up an order, or let us bring the good stuff to you.',
      actionLabel: 'Explore the menu →',
      actionHref: '#menu-catalog',
    },
  },
  'big-plates': {
    id: 'big-plates',
    label: 'Big plates',
    breadcrumb: 'Home / Menu / Big plates',
    eyebrow: 'BIG-HEARTED PLATES • MADE TO ORDER',
    heading: 'Big plates',
    description:
      'Generous bowls, flame-grilled favorites and bright market greens. From our smoky jollof to suya spiced chicken, find a little comfort and a lot of taste — made fresh to your day.',
    searchPlaceholder: 'Search big plate favorites...',
    heroImage: {
      src: '/landing/bun.jpg',
      alt: 'Smoky jollof bowl with chicken thigh and fried plantains',
    },
    dietaryFilters: [
      { id: 'all', label: 'All big plates' },
      { id: 'vegan', label: 'Vegan' },
      { id: 'gluten-free', label: 'Gluten-free' },
      { id: 'contains-peanuts', label: 'Contains peanuts' },
    ],
    sortSummary: '3 big plate favorites • Prices include tax',
    conversion: {
      eyebrow: 'FEEDING YOUR PEOPLE',
      heading: 'Big plates. Bigger gatherings.',
      description:
        'Office lunches, birthdays and just-because gatherings. Our catering starts at ₦8,500 per guest for 10 or more people.',
      actionLabel: "Let's plan a feast →",
      actionHref: '/about#catering',
    },
  },
  bakery: {
    id: 'bakery',
    label: 'Bakery',
    breadcrumb: 'Home / Menu / Bakery',
    eyebrow: 'FRESH FROM THE OVEN',
    heading: 'Flour. Butter. Happiness.',
    description:
      'Meet our bakery: small-batch buns, golden pastries, generous cakes and cookies worth keeping to yourself. Baked here every morning, until the last crumb is gone.',
    searchPlaceholder: 'Search buns, cakes, cookies...',
    heroImage: {
      src: '/landing/jollof.jpg',
      alt: 'Glossy golden sticky cinnamon bun with delicate cream icing',
    },
    dietaryFilters: [
      { id: 'all', label: 'All bakery' },
      { id: 'vegetarian', label: 'Vegetarian' },
      { id: 'available-now', label: 'Available now' },
    ],
    sortSummary: '3 of 8 bakery favorites • Prices include tax',
    conversion: {
      eyebrow: 'MORE CRUMBS, MORE JOY',
      heading: 'A box for your whole crowd.',
      description:
        'Office treats, party favors or a very thoughtful gift. Tell us your favorites and we will put together a bakery box just for you.',
      actionLabel: 'Ask about bakery boxes →',
      actionHref: '/about#catering',
    },
  },
  drinks: {
    id: 'drinks',
    label: 'Drinks',
    breadcrumb: 'Home / Menu / Drinks',
    eyebrow: 'COLD PRESSED & FRESHLY BREWED',
    heading: 'Sip. Refresh. Repeat.',
    description:
      'Handcrafted zobo infusions, freshly roasted Lagos coffee, chilled tropical juices and house sodas made with real fruit and botanical syrups.',
    searchPlaceholder: 'Search drinks, juices, brews...',
    heroImage: {
      src: '/landing/hero-img.jpg',
      alt: 'House hibiscus cooler with fresh mint and citrus',
    },
    dietaryFilters: [
      { id: 'all', label: 'All drinks' },
      { id: 'caffeine-free', label: 'Caffeine-free' },
      { id: 'vegan', label: 'Vegan' },
      { id: 'no-sugar', label: 'No added sugar' },
    ],
    sortSummary: '5 drinks & cooler favorites • Prices include tax',
    conversion: {
      eyebrow: 'CHILLED & READY',
      heading: 'Cold drinks for hot days.',
      description:
        'Ordering for a crowd or special event? Get a party crate of chilled bottled coolers delivered ice-cold.',
      actionLabel: 'Order a drinks box →',
      actionHref: '/about#catering',
    },
  },
  brunch: {
    id: 'brunch',
    label: 'All-day brunch',
    breadcrumb: 'Home / Menu / All-day brunch',
    eyebrow: 'MORNING TO AFTERNOON',
    heading: 'Rise, shine & savor.',
    description:
      'Thick sourdough toasts, poached eggs, warm grain bowls, and breakfast pastries baked at dawn.',
    searchPlaceholder: 'Search brunch specials...',
    heroImage: {
      src: '/landing/toast.jpg',
      alt: 'Thick sourdough toast with smashed avocado and soft eggs',
    },
    dietaryFilters: [
      { id: 'all', label: 'All brunch' },
      { id: 'vegetarian', label: 'Vegetarian' },
      { id: 'gluten-free', label: 'Gluten-free option' },
    ],
    sortSummary: 'Brunch favorites • Prices include tax',
    conversion: {
      eyebrow: 'WEEKEND BRUNCH',
      heading: 'Start the day right.',
      description: 'Breakfast and brunch served all day, every day from 8am.',
      actionLabel: 'Reserve a brunch table →',
      actionHref: '/#contact',
    },
  },
};

export const menuData = {
  metadata: {
    title: 'Menu — Pepper & Crumb',
    description:
      'From morning coffee to weekend feasts, explore our handcrafted seasonal menu made fresh daily in Lagos.',
  },
  brandName: 'pepper & crumb',
  header: {
    announcement: 'OUR NEIGHBORHOOD DELI & BAKERY • OPEN DAILY FROM 8AM • VISIT US TODAY',
    brandName: 'pepper & crumb',
    cartLabel: 'Cart (0)',
    orderLabel: 'Order something good →',
    navigation: [
      { label: 'Home', href: '/' },
      { label: 'About', href: '/about' },
      { label: 'Menu', href: '/menu' },
      { label: 'Catering', href: '/about#catering' },
      { label: 'Journal', href: '/#journal' },
      { label: 'Contact', href: '/#contact' },
    ],
  },
  fulfilment: {
    modes: [
      { id: 'delivery', label: 'Delivery', active: true },
      { id: 'pickup', label: 'Pickup', active: false },
      { id: 'dine-in', label: 'Dine-in', active: false },
    ],
    info: 'Order from VI • 30 - 45 mins • Fee: ₦1,000',
  },
  categoriesNav: [
    { id: 'all', label: 'All good things' },
    { id: 'brunch', label: 'All-day brunch' },
    { id: 'big-plates', label: 'Big plates' },
    { id: 'bakery', label: 'Bakery' },
    { id: 'drinks', label: 'Drinks' },
  ],
  allergenNote: {
    heading: 'A little note before you order.',
    description:
      'Our kitchen handles nuts, dairy, eggs, and gluten. Please tell us about allergies before ordering. Vegetarian and gluten-free options are shown in every section; cross-contact may occur. Availability is seasonal and daily.',
    contactText: 'Need help choosing? Call +234 800 000 0142 📞',
    contactHref: 'tel:+2348000000142',
  },
  pagination: {
    summary: 'Showing favorites • 8 per page',
    pages: [{ page: '1', active: true }, { page: '2', active: false }, { page: '3', active: false }],
    nextLabel: 'Next →',
  },
  products: menuProducts,
} as const;

export type MenuData = typeof menuData;
