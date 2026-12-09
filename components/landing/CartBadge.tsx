'use client';

import { useCartStore, selectItemCount } from '@/store/useCartStore';

export default function CartBadge({ label }: { label: string }) {
  const count = useCartStore(selectItemCount);
  const display = count > 0 ? `Cart (${count})` : label;
  return (
    <a href="/cart" className="landing-cart">
      {display}
    </a>
  );
}

