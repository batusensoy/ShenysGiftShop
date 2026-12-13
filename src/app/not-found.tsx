import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Home } from 'lucide-react';
import { SITE_CONFIG } from '@/config/site';

export default function NotFound() {
  return (
    <div className="bg-surface-canvas py-20 sm:py-28">
      <div className="mx-auto max-w-xl px-4 text-center">
        <div className="mx-auto inline-flex h-28 w-28 items-center justify-center rounded-3xl bg-brand-yellow p-4 border border-brand-brown/20 shadow-retail-md">
          <Image
            src={SITE_CONFIG.assets.mascotTransparent}
            alt={SITE_CONFIG.name}
            width={649}
            height={602}
            className="h-full w-full object-contain"
          />
        </div>
        <p className="mt-6 text-xs font-bold uppercase tracking-widest text-brand-sky-deep">
          Page Not Found
        </p>
        <h1 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold text-brand-brown-deep">
          We couldn&apos;t find that shelf
        </h1>
        <p className="mt-3 text-base text-brand-brown-muted">
          The page you were looking for may have moved. Head back to our homepage or browse our curated product collections.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-brand-yellow px-6 py-3 text-sm font-bold text-brand-brown-deep border border-brand-brown/25 hover:bg-brand-yellow-deep transition-colors"
          >
            <Home className="h-4 w-4" aria-hidden="true" />
            <span>Back Home</span>
          </Link>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 rounded-full bg-surface-card px-6 py-3 text-sm font-semibold text-brand-brown-deep border border-brand-strong hover:bg-surface-warm transition-colors"
          >
            <span>Explore Products</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
