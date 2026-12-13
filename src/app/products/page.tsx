import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/config/site';
import { ProductCatalogue } from '@/components/products/ProductCatalogue';

export const metadata: Metadata = {
  title: 'Products & Collections',
  description: `Browse curated home decor, gifts, stationery, kitchenware, games, and seasonal finds showcased at ${SITE_CONFIG.name}.`,
};

function CatalogueFallback() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {Array.from({ length: 8 }).map((_, idx) => (
        <div
          key={idx}
          className="rounded-2xl bg-surface-warm/80 border border-brand-subtle aspect-[4/5] animate-pulse"
        />
      ))}
    </div>
  );
}

export default function ProductsPage() {
  return (
    <div className="bg-surface-canvas py-10 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <header className="max-w-3xl mb-10">
          <div className="inline-flex items-center gap-2 rounded-full bg-brand-yellow-soft px-3.5 py-1 text-xs font-bold text-brand-brown-deep border border-brand-brown/15">
            <span>In-Store Product Showcase</span>
          </div>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl font-extrabold text-brand-brown-deep tracking-tight">
            Explore our collections
          </h1>
          <p className="mt-3 text-base sm:text-lg leading-relaxed text-brand-brown-muted">
            Browse our shelves by category for gift inspiration. Everything shown here is curated for our physical store—tap any piece to inspect it or ask if it is currently available.
          </p>
        </header>

        <Suspense fallback={<CatalogueFallback />}>
          <ProductCatalogue />
        </Suspense>
      </div>
    </div>
  );
}
