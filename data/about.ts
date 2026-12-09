import { menuProducts } from './menu-products';
import { sharedData } from './shared';

export const aboutData = {
  metadata: {
    title: 'About Us — Pepper & Crumb',
    description:
      'A neighborhood kitchen serving honest food, made by hand every day in Lagos. From our kitchen to your table.',
  },
  brandName: sharedData.brandName,
  header: sharedData.header,
  introduction: {
    eyebrow: 'OUR STORY — EST. 2021',
    heading: 'A kitchen with a big heart.',
    description:
      'For the early birds, the long-lunch lovers, the one-more-bite people. We made this place for you.',
  },
  beginnings: {
    image: {
      src: '/about/beginnings.jpg',
      alt: 'Three young Nigerian cafe owners and cooks in tomato red aprons smiling warmly around a bakery worktable with flour and pastries',
    },
    heading: 'It started with an extra plate.',
    paragraphs: [
      'In 2021, Tomi and Ada began cooking weekend batches for friends from a tiny kitchen in Yaba. One table, six borrowed plates, and far too many pots. Before long, our friends brought their friends, and we needed a bigger table.',
      'Pepper & Crumb is the home we built for that feeling: honest, seasonal food made with recipes we love, served with hospitality that makes you want to stay a little longer. We still bake every single morning. We still cook with heart.',
    ],
    signature: 'Tomi & Ada, founders',
  },
  philosophy: {
    eyebrow: 'GOOD FOOD IS NO ACCIDENT',
    heading: 'Honest food. Happy people.',
    principles: [
      {
        id: '01',
        number: '01',
        title: 'Start with the good stuff',
        description:
          "Seasonal produce from local farms we know and trust. If it isn't fresh, it isn't on the plate.",
      },
      {
        id: '02',
        number: '02',
        title: 'Make it by hand',
        description:
          'Dough rolled slowly. Soups simmered patiently. No shortcuts, ever.',
      },
      {
        id: '03',
        number: '03',
        title: 'Make everyone welcome',
        description:
          'Come as you are, pull up a chair, and leave full and happy.',
      },
    ],
    image: {
      src: '/about/produce.jpg',
      alt: 'Fresh ripe red tomatoes, sweet peppers and herbs in woven baskets at a Lagos produce market',
    },
  },
  team: {
    eyebrow: 'THE PEOPLE BEHIND THE HOT MEALS',
    heading: 'Good people. Great taste.',
    members: [
      {
        id: 'tomi-adeyemi',
        name: 'Tomi Adeyemi',
        role: 'Co-founder & Head Chef',
        bio: 'Keeper of the jollof pot. Champion of slow sauces and bold spice.',
        image: {
          src: '/about/team-tomi.jpg',
          alt: 'Chef Tomi Adeyemi in a red apron smiling warmly in cafe kitchen',
        },
      },
      {
        id: 'ada-okafor',
        name: 'Ada Okafor',
        role: 'Co-founder & Host',
        bio: 'Greets every guest like family. Curator of warm vibes and morning coffee.',
        image: {
          src: '/about/team-ada.jpg',
          alt: 'Ada Okafor smiling warmly holding a tray of freshly baked pastries',
        },
      },
      {
        id: 'bisi-bello',
        name: 'Bisi Bello',
        role: 'Head Baker',
        bio: 'Up at 4am so you have warm crusty loaves and flaky pastries before work.',
        image: {
          src: '/about/team-bisi.jpg',
          alt: 'Baker hands kneading bread dough on floured wooden bakery table',
        },
      },
    ],
  },
  catering: {
    eyebrow: 'WE FEED YOUR PEOPLE',
    heading: "We'll bring the good food.",
    descriptions: [
      'Office lunches, birthday feasts, and family gatherings. From sandwich platters and fresh salads to big pots of jollof and sides, we make feeding a crowd easy and memorable.',
      'Packages start for groups of 10 or more. 48 hours notice required.',
    ],
    action: {
      label: "Let's Plan a Feast →",
      href: '/#contact',
    },
    image: {
      src: '/about/catering.jpg',
      alt: 'Generous catered lunch spread with jollof rice, chicken skewers, fresh salad and golden pastries in cream serving platters on long table',
    },
  },
  footer: {
    brandName: 'pepper & crumb',
    description:
      'A neighborhood kitchen serving honest food, made by hand every day in Lagos. From our kitchen to your table.',
    socialHandles: 'Instagram • TikTok • Facebook',
    navigationGroups: [
      {
        title: 'VISIT US',
        links: [
          { label: 'Victoria Island, Lagos', href: '#visit' },
          { label: 'Mon–Sat: 8am–10pm', href: '#hours' },
          { label: 'Sun: 9am–8pm', href: '#hours' },
        ],
      },
      {
        title: 'QUICK LINKS',
        links: [
          { label: 'Menu', href: '/#menu' },
          { label: 'Our Story', href: '/about' },
          { label: 'Catering', href: '#catering' },
          { label: 'Journal', href: '/#journal' },
          { label: 'Careers', href: '#careers' },
        ],
      },
      {
        title: 'GET IN TOUCH',
        links: [
          { label: 'hello@pepperandcrumb.ng', href: 'mailto:hello@pepperandcrumb.ng' },
          { label: '+234 812 345 6789', href: 'tel:+2348123456789' },
          { label: 'Victoria Island, Lagos', href: '#location' },
        ],
      },
    ],
    copyright: '© 2024 Pepper & Crumb. All rights reserved.',
    legalLinks: [
      { label: 'Privacy Policy', href: '#' },
      { label: 'Terms of Service', href: '#' },
      { label: 'Cookie Preferences', href: '#' },
    ],
  },
} as const;

export type AboutData = typeof aboutData;
