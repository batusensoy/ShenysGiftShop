'use client';

import React, { useState } from 'react';
import type { Product } from '@/data/products';
import { StaggerGrid, StaggerItem } from '@/components/motion/MotionPrimitives';
import { ProductCard } from './ProductCard';
import { ProductModal } from './ProductModal';

interface FeaturedProductsSectionProps {
  products: Product[];
}

export function FeaturedProductsSection({
  products,
}: FeaturedProductsSectionProps) {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  return (
    <>
      <StaggerGrid className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 sm:gap-6">
        {products.map((product, index) => (
          <StaggerItem key={product.id}>
            <ProductCard
              product={product}
              onSelect={setSelectedProduct}
              priority={index < 4}
            />
          </StaggerItem>
        ))}
      </StaggerGrid>

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </>
  );
}
