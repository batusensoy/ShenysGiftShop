'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import type { Product } from '@/data/products';
import { getCategoryBySlug } from '@/data/categories';
import { ProductImage } from './ProductImage';

interface ProductCardProps {
  product: Product;
  onSelect?: (product: Product) => void;
  priority?: boolean;
}

export function ProductCard({
  product,
  onSelect,
  priority = false,
}: ProductCardProps) {
  const category = getCategoryBySlug(product.category);
  const askHref = `/contact?item=${encodeURIComponent(product.name)}`;

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl bg-surface-card border border-brand-subtle shadow-retail-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-strong hover:shadow-retail-md">
      {/* Clickable Photo + Details Trigger */}
      <button
        type="button"
        onClick={() => onSelect?.(product)}
        aria-label={`View details for ${product.name}`}
        className="text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-brown focus-visible:ring-inset"
      >
        <div className="relative">
          <ProductImage product={product} priority={priority} />

          {/* Optional editorial tag (e.g. "In-store favourite") */}
          {product.note && (
            <span className="absolute left-3 top-3 inline-flex items-center rounded-full bg-brand-yellow px-2.5 py-1 text-[11px] font-bold tracking-wide text-brand-brown-deep border border-brand-brown/15 shadow-retail-sm">
              {product.note}
            </span>
          )}
        </div>

        <div className="px-4 pt-4 pb-3 sm:px-5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-brand-sky-deep">
              {category?.shortName ?? product.category}
            </span>
            {product.price && (
              <span className="text-sm font-bold text-brand-brown-deep tabular-nums">
                {product.price}
              </span>
            )}
          </div>

          <h3 className="mt-1.5 font-display text-lg font-bold leading-snug text-brand-brown-deep group-hover:text-brand-brown transition-colors">
            {product.name}
          </h3>

          <p className="mt-1.5 text-sm leading-relaxed text-brand-brown-muted line-clamp-2">
            {product.description}
          </p>
        </div>
      </button>

      {/* Non-ecommerce action footer: Inspect or Ask in Store */}
      <div className="mt-auto flex items-center justify-between gap-2 border-t border-brand-subtle px-4 py-3 sm:px-5 bg-surface-canvas/50">
        <button
          type="button"
          onClick={() => onSelect?.(product)}
          className="inline-flex items-center gap-1 text-xs font-semibold text-brand-brown-deep hover:text-brand-sky-deep transition-colors py-1"
        >
          <span>Inspect piece</span>
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
        </button>

        <Link
          href={askHref}
          className="inline-flex items-center gap-1.5 rounded-full bg-surface-warm px-3 py-1.5 text-xs font-semibold text-brand-brown-deep border border-brand-subtle transition-colors hover:bg-brand-yellow hover:border-brand-brown/30"
        >
          <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Ask about this</span>
        </Link>
      </div>
    </article>
  );
}
