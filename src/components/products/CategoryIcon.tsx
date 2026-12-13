import React from 'react';
import {
  Coffee,
  Gift,
  Lamp,
  Pencil,
  Puzzle,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';
import type { ProductCategory } from '@/data/categories';

export function CategoryIcon({
  icon,
  className = 'h-5 w-5',
}: {
  icon: ProductCategory['icon'];
  className?: string;
}) {
  switch (icon) {
    case 'lamp':
      return <Lamp className={className} aria-hidden="true" />;
    case 'gift':
      return <Gift className={className} aria-hidden="true" />;
    case 'pencil':
      return <Pencil className={className} aria-hidden="true" />;
    case 'coffee':
      return <Coffee className={className} aria-hidden="true" />;
    case 'puzzle':
      return <Puzzle className={className} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={className} aria-hidden="true" />;
    case 'shopping-bag':
      return <ShoppingBag className={className} aria-hidden="true" />;
  }
}
