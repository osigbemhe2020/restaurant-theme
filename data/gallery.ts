export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  caption: string;
  detail: string;
  category: string;
  layout: 'full' | 'half' | 'third';
}

export interface GalleryCategory {
  id: string;
  label: string;
}

export const galleryCategories: GalleryCategory[] = [
  { id: 'all', label: 'All images' },
  { id: 'food', label: 'Food & Dishes' },
  { id: 'cafe', label: 'Cafe Interior' },
  { id: 'people', label: 'People & Team' },
  { id: 'bakery', label: 'Bakery' },
];

export const galleryImages: GalleryImage[] = [
  {
    id: 'feast',
    src: '/landing/home.jpg',
    alt: 'Overhead editorial food photograph of Nigerian neighborhood cafe feast',
    caption: 'A feast for friends',
    detail: 'Weekend gathering',
    category: 'food',
    layout: 'full',
  },
  {
    id: 'cafe-interior',
    src: '/landing/jollof.jpg',
    alt: 'Candid editorial interior photograph of a warm lively neighborhood cafe in Lagos',
    caption: 'Our cozy corner',
    detail: 'Cafe interior',
    category: 'cafe',
    layout: 'half',
  },
  {
    id: 'bakery-hands',
    src: '/landing/bun.jpg',
    alt: 'Close-up editorial photograph of hands kneading bread dough',
    caption: 'Made by hand',
    detail: 'Bakery team',
    category: 'bakery',
    layout: 'half',
  },
  {
    id: 'cinnamon-bun',
    src: '/landing/toast.jpg',
    alt: 'Close-up editorial food photography of a glossy golden sticky cinnamon bun',
    caption: 'Brown butter bun',
    detail: 'Signature pastry',
    category: 'bakery',
    layout: 'third',
  },
  {
    id: 'hibiscus-drink',
    src: '/landing/image4.jpg',
    alt: 'Editorial photograph of tall iced Nigerian hibiscus zobo drink',
    caption: 'House hibiscus cooler',
    detail: 'Refreshing drinks',
    category: 'food',
    layout: 'third',
  },
  {
    id: 'jollof-plate',
    src: '/landing/pull.jpg',
    alt: 'Close overhead food photograph of smoky Nigerian jollof rice',
    caption: 'Smoky jollof bowl',
    detail: 'Big plates',
    category: 'food',
    layout: 'third',
  },
  {
    id: 'team-portrait',
    src: '/landing/gather.jpg',
    alt: 'Candid editorial portrait of three young Nigerian cafe owners and cooks',
    caption: 'Our kitchen crew',
    detail: 'Team portrait',
    category: 'people',
    layout: 'half',
  },
  {
    id: 'friends-dining',
    src: '/landing/hero-img.jpg',
    alt: 'Candid editorial photograph of four Nigerian friends laughing over plates',
    caption: 'Good times',
    detail: 'Friends dining',
    category: 'people',
    layout: 'half',
  },
];

export const galleryData = {
  metadata: {
    title: 'Gallery — Pepper & Crumb',
    description: 'A visual taste of life at pepper & crumb — our food, our space, and the people who make it special.',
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
      { label: 'Gallery', href: '/gallery' },
      { label: 'Contact', href: '/#contact' },
    ],
  },
  hero: {
    eyebrow: 'A TASTE OF LIFE HERE',
    heading: 'Life at pepper & crumb',
    description: 'From our sunlit kitchen to your neighborhood table, this is where good food and good people come together.',
  },
  conversion: {
    eyebrow: 'YOUR NEXT GOOD MEAL',
    heading: 'Come hungry. Leave happy.',
    description: 'Pull up a chair, pick up an order, or let us bring the good stuff to you.',
    actionLabel: 'Explore the menu →',
    actionHref: '/menu',
  },
  footer: {
    brandName: 'pepper & crumb',
    description: 'Handcrafted Nigerian comfort food, baked fresh daily in our cozy Lagos neighborhood cafe.',
    socialHandles: 'Instagram • Twitter • Facebook',
    navigationGroups: [
      {
        title: 'Company',
        links: [
          { label: 'About us', href: '/about' },
          { label: 'Our story', href: '/about#story' },
          { label: 'Careers', href: '/about#careers' },
          { label: 'Press', href: '/about#press' },
        ],
      },
      {
        title: 'Menu',
        links: [
          { label: 'Full menu', href: '/menu' },
          { label: 'Big plates', href: '/menu?category=big-plates' },
          { label: 'Bakery', href: '/menu?category=bakery' },
          { label: 'Drinks', href: '/menu?category=drinks' },
        ],
      },
      {
        title: 'Legal',
        links: [
          { label: 'Privacy policy', href: '/privacy' },
          { label: 'Terms of service', href: '/terms' },
          { label: 'Accessibility', href: '/accessibility' },
          { label: 'Cookie policy', href: '/cookies' },
        ],
      },
    ],
    copyright: '© 2026 pepper & crumb. All rights reserved.',
    legalLinks: [
      { label: 'Privacy', href: '/privacy' },
      { label: 'Terms', href: '/terms' },
    ],
  },
} as const;

export type GalleryData = typeof galleryData;
