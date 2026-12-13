'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { Search, SlidersHorizontal, Sparkles, Store, X } from 'lucide-react';
import {
  PRODUCT_CATEGORIES,
  getCategoryBySlug,
  type CategorySlug,
} from '@/data/categories';
import { PRODUCTS, getCategoryCounts, type Product } from '@/data/products';
import { EASE_OUT_EXPO } from '@/components/motion/MotionPrimitives';
import { CategoryIcon } from './CategoryIcon';
import { ProductCard } from './ProductCard';
import { ProductModal } from './ProductModal';

type ActiveCategory = 'all' | CategorySlug;

const VALID_SLUGS = new Set<string>(PRODUCT_CATEGORIES.map((c) => c.slug));

export function ProductCatalogue() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const categoryParam = searchParams.get('category');

  const initialCategory: ActiveCategory =
    categoryParam && VALID_SLUGS.has(categoryParam)
      ? (categoryParam as CategorySlug)
      : 'all';

  const [activeCategory, setActiveCategory] =
    useState<ActiveCategory>(initialCategory);
  const [searchQuery, setSearchQuery] = useState('');
  const [featuredOnly, setFeaturedOnly] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Keep state synced if the user navigates via footer/header category links
  useEffect(() => {
    if (categoryParam && VALID_SLUGS.has(categoryParam)) {
      setActiveCategory(categoryParam as CategorySlug);
    } else if (!categoryParam) {
      setActiveCategory('all');
    }
  }, [categoryParam]);

  const categoryCounts = useMemo(() => getCategoryCounts(), []);

  const handleCategoryChange = (next: ActiveCategory) => {
    setActiveCategory(next);
    const nextUrl = next === 'all' ? '/products' : `/products?category=${next}`;
    router.replace(nextUrl, { scroll: false });
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      if (activeCategory !== 'all' && product.category !== activeCategory) {
        return false;
      }
      if (featuredOnly && !product.featured) {
        return false;
      }
      if (q) {
        const categoryName =
          getCategoryBySlug(product.category)?.name.toLowerCase() ?? '';
        const haystack = `${product.name} ${product.description} ${categoryName} ${product.note ?? ''}`.toLowerCase();
        return haystack.includes(q);
      }
      return true;
    });
  }, [activeCategory, featuredOnly, searchQuery]);

  const activeCategoryMeta =
    activeCategory === 'all' ? undefined : getCategoryBySlug(activeCategory);

  const resetFilters = () => {
    handleCategoryChange('all');
    setSearchQuery('');
    setFeaturedOnly(false);
  };

  return (
    <div className="space-y-8">
      {/* Filter & Search Toolbar */}
      <div className="rounded-3xl bg-surface-card border border-brand-subtle p-4 sm:p-6 shadow-retail-sm space-y-5">
        {/* Top Row: Search + Featured Toggle */}
        <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
          <div className="relative flex-1 max-w-md">
            <label htmlFor="catalogue-search" className="sr-only">
              Search products
            </label>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-brand-brown-muted"
              aria-hidden="true"
            />
            <input
              id="catalogue-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search mugs, notebooks, vases, gifts..."
              className="w-full rounded-full bg-surface-canvas border border-brand-subtle pl-10 pr-9 py-2.5 text-sm text-brand-brown-deep placeholder:text-brand-brown-muted/70 focus:border-brand-brown focus:bg-surface-card transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 inline-flex h-6 w-6 items-center justify-center rounded-full text-brand-brown-muted hover:bg-surface-warm hover:text-brand-brown-deep"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-3">
            <button
              type="button"
              onClick={() => setFeaturedOnly((prev) => !prev)}
              aria-pressed={featuredOnly}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold border transition-colors ${
                featuredOnly
                  ? 'bg-brand-yellow text-brand-brown-deep border-brand-brown/30 shadow-retail-sm'
                  : 'bg-surface-canvas text-brand-brown-muted border-brand-subtle hover:text-brand-brown-deep hover:bg-surface-warm'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Handpicked only</span>
            </button>

            <span
              className="text-xs sm:text-sm font-medium text-brand-brown-muted tabular-nums"
              aria-live="polite"
            >
              {filteredProducts.length}{' '}
              {filteredProducts.length === 1 ? 'piece' : 'pieces'}
            </span>
          </div>
        </div>

        {/* Category Pills Row */}
        <div
          role="tablist"
          aria-label="Filter products by category"
          className="flex items-center gap-2 overflow-x-auto pb-1 -mx-1 px-1 sm:flex-wrap sm:overflow-visible sm:pb-0"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === 'all'}
            onClick={() => handleCategoryChange('all')}
            className={`relative shrink-0 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-colors ${
              activeCategory === 'all'
                ? 'text-brand-brown-deep'
                : 'text-brand-brown-muted hover:text-brand-brown-deep hover:bg-surface-warm'
            }`}
          >
            {activeCategory === 'all' && (
              <motion.span
                layoutId="catalogue-active-cat"
                transition={{ duration: 0.26, ease: EASE_OUT_EXPO }}
                className="absolute inset-0 rounded-full bg-brand-yellow border border-brand-brown/20 -z-0"
              />
            )}
            <span className="relative z-10">All Collections</span>
            <span className="relative z-10 text-[11px] opacity-75 tabular-nums">
              {PRODUCTS.length}
            </span>
          </button>

          {PRODUCT_CATEGORIES.map((category) => {
            const isSelected = activeCategory === category.slug;
            return (
              <button
                key={category.slug}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleCategoryChange(category.slug)}
                className={`relative shrink-0 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-colors ${
                  isSelected
                    ? 'text-brand-brown-deep'
                    : 'text-brand-brown-muted hover:text-brand-brown-deep hover:bg-surface-warm'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="catalogue-active-cat"
                    transition={{ duration: 0.26, ease: EASE_OUT_EXPO }}
                    className="absolute inset-0 rounded-full bg-brand-yellow border border-brand-brown/20 -z-0"
                  />
                )}
                <CategoryIcon
                  icon={category.icon}
                  className="relative z-10 h-3.5 w-3.5"
                />
                <span className="relative z-10">{category.shortName}</span>
                <span className="relative z-10 text-[11px] opacity-75 tabular-nums">
                  {categoryCounts[category.slug] ?? 0}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Category Context Strip */}
      {activeCategoryMeta && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl bg-brand-sky-soft/75 border border-brand-sky/35 px-5 py-4">
          <div className="flex items-start gap-3">
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-surface-canvas text-brand-brown-deep border border-brand-subtle">
              <CategoryIcon icon={activeCategoryMeta.icon} className="h-4 w-4" />
            </span>
            <div>
              <h2 className="font-display text-lg font-bold text-brand-brown-deep">
                {activeCategoryMeta.name}
              </h2>
              <p className="text-sm text-brand-brown-muted">
                {activeCategoryMeta.description}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => handleCategoryChange('all')}
            className="self-start sm:self-center shrink-0 text-xs font-semibold text-brand-sky-deep hover:text-brand-brown-deep underline underline-offset-4"
          >
            Show all shelves
          </button>
        </div>
      )}

      {/* Product Grid or Empty State */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 sm:gap-6">
          {filteredProducts.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelect={setSelectedProduct}
              priority={index < 4}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-3xl bg-surface-warm/70 border border-brand-subtle px-6 py-16 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-surface-canvas text-brand-brown border border-brand-subtle">
            <SlidersHorizontal className="h-5 w-5" aria-hidden="true" />
          </div>
          <h2 className="mt-4 font-display text-xl font-bold text-brand-brown-deep">
            No matching pieces found
          </h2>
          <p className="mt-1.5 text-sm text-brand-brown-muted max-w-md mx-auto">
            Try clearing your search or switching back to all collections. We also carry many more small-batch items in our physical store than we can photograph online!
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-brand-yellow px-5 py-2.5 text-sm font-bold text-brand-brown-deep border border-brand-brown/25 hover:bg-brand-yellow-deep transition-colors"
          >
            Reset all filters
          </button>
        </div>
      )}

      {/* Bottom In-Store Reminder */}
      <div className="rounded-3xl bg-surface-warm border border-brand-subtle p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
        <div className="flex items-start gap-4 max-w-2xl">
          <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand-yellow text-brand-brown-deep border border-brand-brown/20">
            <Store className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h2 className="font-display text-xl font-bold text-brand-brown-deep">
              Looking for a specific gift idea?
            </h2>
            <p className="mt-1 text-sm text-brand-brown-muted leading-relaxed">
              Our online showcase highlights a selection of what you will find on our shelves. Drop by the shop or send us a message—we love helping track down the right gift.
            </p>
          </div>
        </div>

        <Link
          href="/contact"
          className="shrink-0 inline-flex items-center justify-center rounded-full bg-brand-brown px-6 py-3 text-sm font-semibold text-surface-canvas hover:bg-brand-brown-deep transition-colors"
        >
          Ask the Shop
        </Link>
      </div>

      {/* Product Detail Modal */}
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
}
