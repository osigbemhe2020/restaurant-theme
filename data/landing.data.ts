import { sharedData } from './shared';

export const landingData = {
  brandName: sharedData.brandName,
  metadata: {
    title: 'SME PAD — Food',
    description: 'Nigerian neighborhood cafe serving authentic cuisine',
  },
  header: sharedData.header,
  hero: {
    eyebrow: 'ALL-DAY KITCHEN · BAKERY · GOOD COMPANY',
    headingLines: ['A little spice', 'A lot of soul'],
    description: 'Big-hearted plates, still-warm pastries and one more reason to linger. Made fresh in our little corner of Lagos.',
    actions: [
      { label: 'Find your favorite', href: '/menu' },
      { label: 'Meet Pepper and crumb', href: '/about' },
    ],
    image: { src: '/landing/hero-img.jpg', alt: 'Overhead editorial food photograph of Nigerian neighborhood cafe feast' },
    sealLines: ['Freshly', 'Made'],
    caption: 'A TABLE FULL OF FAVORITES, A DAY FULL OF POSSIBILITIES.',
    location: 'WUSE, ABUJA',
  },
  about: {
    eyebrow: 'Hello Neigbour',
    headingLines: ['Your everyday', 'Kind of special'],
    paragraphs: [
      'We’re Pepper & Crumb: a neighborhood kitchen, bakery and gathering place. We believe good food should feel like being welcomed home—with a little surprise on the side.',
      'From morning coffee to an evening feast, there’s a seat here with your name on it.',
    ],
    action: 'Our Story →',
    image: { src: '/landing/circle-img.jpg', alt: 'Candid editorial interior photograph of a warm lively neighborhood cafe in Lagos' },
  },
  featuredMenu: {
    eyebrow: 'The Regular Regulars', heading: 'Love at First Bite',
    description: 'The crowd pleasers. the comfort orders the "same again please" favourites',
    action: 'Full Menu',
    addToCartLabel: 'Add to Cart',
    availabilityLabel: 'Available',
    products: [
      { id: 1, name: 'Smoky Jollof Rice ', description: 'Smoky jollof rice with chargrilled chicken thigh', price: '₦4,500', dietary: 'Contains Nuts', image: '/landing/jollof.jpg' },
      { id: 2, name: 'Sunny-Side Toast', description: 'Thick sourdough toast with smashed avocado and poached eggs', price: '₦3,500', dietary: 'Vegetarian', image: '/landing/toast.jpg' },
      { id: 3, name: 'Cinnamon Bun', description: 'Glossy golden sticky cinnamon bun with cream icing', price: '₦2,500', dietary: 'Contains Dairy', image: '/landing/bun.jpg' },
    ],
  },
  services: {
    eyebrow: 'How ever you gather', heading: 'Good Food Your Way',
    action: 'Book Now',
    cards: [
      { id: 1, title: 'Pull up a Chair', description: 'Exclusive dining experience for intimate gatherings', price: 'From ₦50,000', image: '/landing/home.jpg' },
      { id: 2, title: 'Take the Good Stuff Home', description: 'Professional catering for your business events', price: 'From ₦100,000', image: '/landing/bun.jpg' },
      { id: 3, title: 'Feed the Whole Crowd', description: 'Full-service catering for your special day', price: 'From ₦200,000', image: '/landing/gather.jpg' },
    ],
  },
  trust: {
    eyebrow: 'Why Choose Us', heading: 'Trust & Quality',
    description: 'We are committed to delivering the best Nigerian cuisine experience.',
    benefits: [
      { id: 1, number: '01', title: 'Fresh Ingredients', description: 'Sourced daily from local markets' },
      { id: 2, number: '02', title: 'Authentic Recipes', description: 'Passed down through generations' },
      { id: 3, number: '03', title: 'Exceptional Service', description: 'Warm hospitality every time' },
    ],
    statistics: [
      '5+ Years of Service',
      '10,000+ Happy Customers',
      '50+ Menu Items',
      '4.9 Star Rating',
    ],
    testimonial: {
      eyebrow: 'Guest Testimonial',
      quote: '“The jollof rice is absolutely divine! It tastes just like my grandmother’s recipe. The atmosphere is warm and welcoming, making it the perfect spot for family gatherings.”',
      author: 'Adewale Okafor',
      descriptor: 'Lagos Regular',
      image: { src: '/landing/image4.jpg', alt: 'Friends enjoying an afternoon at a Lagos cafe' },
    },
  },
  conversion: {
    eyebrow: 'Ready to Order?',
    heading: 'Taste the Difference Today',
    description: 'Order now and experience authentic Nigerian cuisine delivered to your doorstep.',
    action: 'Order Now',
  },
  journal: {
    eyebrow: 'Latest Journal', heading: 'Stories from the Kitchen',
    action: 'All Posts',
    readAction: 'Read Article →',
    posts: [
      { id: 1, category: 'Recipe', title: 'The Secret to Perfect Jollof Rice', description: 'Learn the traditional techniques that make our jollof rice unforgettable.', author: 'Chef Ade', date: 'Dec 15, 2024', image: '/landing/jollof.jpg' },
      { id: 2, category: 'Story', title: 'Our Journey: From Lagos to Your Table', description: 'Discover the story behind SME PAD and our passion for Nigerian cuisine.', author: 'Team SME', date: 'Dec 10, 2024', image: '/landing/pull.jpg' },
      { id: 3, category: 'Community', title: 'Celebrating Nigerian Food Culture', description: 'Join us as we explore the rich culinary heritage of Nigeria.', author: 'Guest Writer', date: 'Dec 5, 2024', image: '/landing/image4.jpg' },
    ],
  },
  contact: {
    eyebrow: 'Visit Us',
    headingLines: ['Come Experience', 'Our Warmth'],
    paragraphs: [
      'Located in the heart of Lagos, our cafe offers a cozy atmosphere perfect for family gatherings, business meetings, or a quiet meal.',
      'Open daily from 10am to 10pm. Weekends from 10am to 8pm.',
    ],
    directionsAction: 'Get Directions',
    image: { src: '/landing/home.jpg', alt: 'Candid editorial interior photograph of a warm lively neighborhood cafe' },
    formHeading: 'Send us a message',
    fields: [
      { id: 'name', label: 'Name', placeholder: 'Your name', type: 'text' },
      { id: 'email', label: 'Email', placeholder: 'your@email.com', type: 'text' },
      { id: 'message', label: 'Message', placeholder: 'How can we help?', type: 'textarea' },
    ],
    submitAction: 'Send Message',
    responseNote: 'We’ll get back to you within 24 hours.',
  },
  footer: {
    description: 'Authentic Nigerian cuisine served with love and tradition in the heart of Lagos.',
    socialHandles: '@smepadlagos • @smepadcatering',
    navigationGroups: [
      {
        title: 'Explore',
        links: [
          { label: 'Menu', href: '#menu' }, { label: 'About', href: '#about' },
          { label: 'Services', href: '#services' }, { label: 'Journal', href: '#journal' },
          { label: 'Visit', href: '#visit' }, { label: 'Contact', href: '#contact' },
        ],
      },
      {
        title: 'Services',
        links: [
          { label: 'Catering', href: '#catering' }, { label: 'Private Dining', href: '#private-dining' },
          { label: 'Events', href: '#events' }, { label: 'Gift Cards', href: '#gift-cards' },
        ],
      },
      {
        title: 'Follow Us',
        links: [
          { label: 'Instagram', href: '#instagram' }, { label: 'Twitter', href: '#twitter' },
          { label: 'Facebook', href: '#facebook' }, { label: 'LinkedIn', href: '#linkedin' },
        ],
      },
    ],
    copyright: '© 2024 SME PAD. All rights reserved. Made with love in Lagos, Nigeria.',
    legalLinks: [
      { label: 'Privacy Policy', href: '#' },
      { label: 'Terms of Service', href: '#' },
    ],
  },
} as const;
