export interface BlogPost {
  id: string;
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  image: string;
  author: string;
  date: string;
  featured?: boolean;
  readTime?: string;
}

export interface BlogCategory {
  id: string;
  label: string;
}

export const blogCategories: BlogCategory[] = [
  { id: 'all', label: 'All stories' },
  { id: 'kitchen', label: 'From the kitchen' },
  { id: 'table', label: 'Around our table' },
  { id: 'ingredients', label: 'Our ingredients' },
  { id: 'gatherings', label: 'Gatherings' },
];

export const blogPosts: BlogPost[] = [
  {
    id: 'jollof-story',
    slug: 'a-little-smoke-a-lot-of-soul',
    category: 'From the kitchen',
    title: 'A little smoke. A lot of soul.',
    excerpt: 'The slow, joyful ritual behind our signature smoky jollof bowl—and why we never rush a good pot.',
    image: '/landing/jollof.jpg',
    author: 'Tomi Adeyemi',
    date: '10 Oct 2026',
    featured: true,
    readTime: '5 MIN READ',
  },
  {
    id: 'morning-routine',
    slug: 'before-the-neighborhood-wakes',
    category: 'From the kitchen',
    title: 'Before the neighborhood wakes',
    excerpt: 'Our 5am bakery routine and why we start before dawn.',
    image: '/landing/bun.jpg',
    author: 'Amara Eze',
    date: 'January 12, 2026',
  },
  {
    id: 'hospitality',
    slug: 'there-is-always-room-for-one-more',
    category: 'Around our table',
    title: 'There is always room for one more',
    excerpt: 'How we built a cafe that feels like home.',
    image: '/landing/gather.jpg',
    author: 'Chinedu Okafor',
    date: 'January 8, 2026',
  },
  {
    id: 'market-day',
    slug: 'good-things-start-at-the-market',
    category: 'Our ingredients',
    title: 'Good things start at the market',
    excerpt: 'Choosing the freshest tomatoes for our signature dishes.',
    image: '/landing/toast.jpg',
    author: 'Amara Eze',
    date: 'January 5, 2026',
  },
  {
    id: 'big-plates',
    slug: 'some-people-chase-shiny-big-plates',
    category: 'Gatherings',
    title: 'Some people chase shiny big plates',
    excerpt: 'Our philosophy on generous portions and shared meals.',
    image: '/landing/jollof.jpg',
    author: 'Chinedu Okafor',
    date: 'January 2, 2026',
  },
  {
    id: 'hibiscus-drink',
    slug: 'a-cooler-with-a-brighter-side',
    category: 'From the kitchen',
    title: 'A cooler with a brighter side',
    excerpt: 'Making the perfect hibiscus zobo drink.',
    image: '/landing/image4.jpg',
    author: 'Amara Eze',
    date: 'December 28, 2025',
  },
];

export const blogData = {
  metadata: {
    title: 'Journal — Pepper & Crumb',
    description: 'Stories, recipes, and inspiration from our kitchen.',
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
      { label: 'Journal', href: '/journal' },
      { label: 'Contact', href: '/#contact' },
    ],
  },
  hero: {
    eyebrow: 'NOTES FROM OUR TABLE',
    heading: 'Stories from the kitchen',
    description: 'Recipes, stories, and the occasional rant about why good food takes time.',
  },
  newsletter: {
    eyebrow: 'FRESH NOTES, OCCASIONALLY',
    heading: 'Stay in the loop',
    description: 'Get recipes, stories, and updates delivered to your inbox.',
    inputLabel: 'Your email address',
    actionLabel: 'Subscribe',
    note: 'No spam, ever. Just good food talk.',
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

export type BlogData = typeof blogData;
