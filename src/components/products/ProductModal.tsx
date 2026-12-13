'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { Mail, MapPin, MessageCircle, Store, X } from 'lucide-react';
import type { Product } from '@/data/products';
import { getCategoryBySlug } from '@/data/categories';
import {
  SITE_CONFIG,
  buildMailtoHref,
  buildWhatsAppHref,
} from '@/config/site';
import { EASE_OUT_EXPO } from '@/components/motion/MotionPrimitives';
import { ProductImage } from './ProductImage';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
}

export function ProductModal({ product, onClose }: ProductModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!product) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Focus close button for keyboard accessibility
    const timer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 30);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [product, onClose]);

  const category = product ? getCategoryBySlug(product.category) : undefined;
  const whatsappHref = product
    ? buildWhatsAppHref(SITE_CONFIG.contact.whatsappNumber, product.name)
    : null;
  const mailtoHref = product
    ? buildMailtoHref(SITE_CONFIG.contact.email, product.name)
    : '#';

  return (
    <AnimatePresence>
      {product && (
        <div
          className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center p-0 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            key="product-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-brand-brown-deep/45 backdrop-blur-[2px]"
            aria-hidden="true"
          />

          {/* Modal Sheet */}
          <motion.div
            key="product-modal-dialog"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.98 }}
            transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
            className="relative z-10 w-full max-w-3xl max-h-[92vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-surface-canvas border border-brand-subtle shadow-retail-lg"
          >
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close product details"
              className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full bg-surface-canvas/95 text-brand-brown-deep border border-brand-subtle shadow-retail-sm transition-colors hover:bg-brand-yellow"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12">
              {/* Left: Consistent 4:5 Product Plate */}
              <div className="md:col-span-6">
                <ProductImage
                  product={product}
                  sizes="(max-width: 768px) 100vw, 420px"
                  className="md:rounded-l-3xl"
                />
              </div>

              {/* Right: Editorial Product Info & Direct Inquiry Links */}
              <div className="md:col-span-6 flex flex-col justify-between p-6 sm:p-7">
                <div>
                  <div className="flex flex-wrap items-center gap-2 pr-10">
                    <span className="inline-flex items-center rounded-full bg-brand-sky-soft px-3 py-1 text-xs font-semibold text-brand-sky-deep">
                      {category?.name ?? product.category}
                    </span>
                    {product.note && (
                      <span className="inline-flex items-center rounded-full bg-brand-yellow px-3 py-1 text-xs font-bold text-brand-brown-deep">
                        {product.note}
                      </span>
                    )}
                  </div>

                  <h2
                    id="product-modal-title"
                    className="mt-4 font-display text-2xl sm:text-3xl font-bold leading-tight text-brand-brown-deep"
                  >
                    {product.name}
                  </h2>

                  {product.price && (
                    <p className="mt-2 text-lg font-bold text-brand-brown tabular-nums">
                      {product.price}
                    </p>
                  )}

                  <p className="mt-4 text-sm sm:text-base leading-relaxed text-brand-brown-muted">
                    {product.description}
                  </p>

                  {/* Physical Store Showcase Notice */}
                  <div className="mt-6 rounded-2xl bg-surface-warm p-4 border border-brand-subtle">
                    <div className="flex items-start gap-3">
                      <Store
                        className="h-5 w-5 text-brand-brown shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div className="text-xs sm:text-sm leading-relaxed text-brand-brown-deep">
                        <p className="font-semibold">Available to browse in our physical shop</p>
                        <p className="mt-0.5 text-brand-brown-muted">
                          We do not sell online—reach out if you would like us to check today&apos;s shelf availability before you visit.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Direct Contact Actions */}
                <div className="mt-6 space-y-2.5 pt-4 border-t border-brand-subtle">
                  <Link
                    href={`/contact?item=${encodeURIComponent(product.name)}`}
                    onClick={onClose}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-yellow px-5 py-3.5 text-sm font-bold text-brand-brown-deep border border-brand-brown/25 shadow-retail-sm transition-all hover:bg-brand-yellow-deep"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Ask About This Product</span>
                  </Link>

                  <div className="grid grid-cols-2 gap-2">
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center justify-center gap-1.5 rounded-full bg-surface-card px-3.5 py-2.5 text-xs font-semibold text-brand-brown-deep border border-brand-subtle transition-colors hover:bg-surface-warm"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Email Shop</span>
                    </a>

                    {whatsappHref ? (
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 rounded-full bg-surface-card px-3.5 py-2.5 text-xs font-semibold text-brand-brown-deep border border-brand-subtle transition-colors hover:bg-surface-warm"
                      >
                        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>WhatsApp</span>
                      </a>
                    ) : (
                      <Link
                        href="/contact"
                        onClick={onClose}
                        className="inline-flex items-center justify-center gap-1.5 rounded-full bg-surface-card px-3.5 py-2.5 text-xs font-semibold text-brand-brown-deep border border-brand-subtle transition-colors hover:bg-surface-warm"
                      >
                        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Visit Store</span>
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
