export interface CartItem {
  id: string;
  name: string;
  detail: string;
  image: string;
  unitPrice: number;
  quantity: number;
}

export const cartItems: CartItem[] = [
  { id: 'jollof', name: 'Smoky jollof bowl', detail: 'Grilled chicken · Medium heat', image: '/landing/jollof.jpg', unitPrice: 6500, quantity: 1 },
  { id: 'hibiscus', name: 'House hibiscus cooler', detail: '350ml · Chilled', image: '/landing/hero-img.jpg', unitPrice: 2000, quantity: 2 },
];
