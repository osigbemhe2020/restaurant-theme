export const sharedData = {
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
      { label: 'Contact', href: '/contact' },
    ],
  },
} as const;

export type SharedData = typeof sharedData;
