export const contactPageData = {
  navigation: [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Menu', href: '/menu' },
    { label: 'Gallery', href: '/gallery' },
    { label: 'Journal', href: '/journal' },
    { label: 'Contact', href: '/contact' },
  ],
  metadata: {
    title: 'Contact | SME PAD',
    description: 'Ask us about a gathering, visit, or anything cooking.',
  },
  hero: {
    eyebrow: 'A TABLE, A PARTY, A LITTLE HELLO',
    heading: 'We’re all ears.',
    description: 'Come by for something delicious, ask us about a gathering, or send a note just because. There is always a person at the other end.',
  },
  visit: {
    heading: 'Find your way to our table.',
    image: '/landing/home.jpg',
    imageAlt: 'Warm neighborhood cafe dining room with guests and plants',
    address: ['14 Palm Avenue, Lekki Phase 1, Lagos, Nigeria'],
    hours: ['Monday–Sunday · 8am–10pm', 'Delivery · 10am–9pm', 'Kitchen last orders · 9pm'],
    phone: '+234 800 555 0142',
    email: 'hello@pepperandcrumb.co',
    accessibility: 'Step-free entry available. Street parking is limited. For groups of 8 or more, please call ahead.',
  },
  form: {
    title: 'Tell us what’s cooking.',
    topics: ['Catering / Private gathering', 'A question about the menu', 'An allergy or dietary need', 'Something else'],
  },
  faqs: {
    eyebrow: 'GOOD TO KNOW',
    heading: 'A little planning. A lovely visit.',
    description: 'For an order in progress, please call us with your order number. For everything else, here are a few helpful answers.',
    items: [
      { question: 'Do I need a reservation?', answer: 'Walk-ins are welcome. Call ahead for groups of 8 or more so we can make room.' },
      { question: 'Where do you deliver?', answer: 'We deliver within Lekki Phase 1. Delivery starts at ₦1,500 and typically takes 35–50 minutes.' },
      { question: 'Can you cater for dietary needs?', answer: 'Yes. We offer vegan, vegetarian and gluten-free options. Tell us about allergies before ordering.' },
      { question: 'How do I book catering?', answer: 'Share your date and headcount at least 72 hours ahead. Catering starts at ₦8,500 per guest for 15+ people.' },
    ],
  },
} as const;
