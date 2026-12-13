'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { MapPin, Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '@/config/site';
import { EASE_OUT_EXPO } from '@/components/motion/MotionPrimitives';

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Lock body scroll and close on Escape when mobile menu is open
  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-colors duration-200 ${
          scrolled
            ? 'bg-surface-canvas/95 backdrop-blur-md border-b border-brand-subtle shadow-retail-sm'
            : 'bg-surface-canvas border-b border-transparent'
        }`}
      >
      {/* Subtle sky-blue storefront awning hairline at very top */}
      <div className="h-1 w-full bg-brand-sky" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 sm:h-20 items-center justify-between gap-4">
          {/* Brand Wordmark */}
          <Link
            href="/"
            className="group relative flex items-center gap-2 rounded-xl py-1 pr-2 focus-visible:outline-none"
            aria-label={`${SITE_CONFIG.name} — Home`}
          >
            <Image
              src={SITE_CONFIG.assets.wordmarkTransparent}
              alt={SITE_CONFIG.name}
              width={619}
              height={216}
              priority
              className="h-9 sm:h-11 w-auto object-contain transition-transform duration-200 ease-out group-hover:-translate-y-0.5"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-1"
          >
            {SITE_CONFIG.navigation.map((item) => {
              const isActive =
                item.href === '/'
                  ? pathname === '/'
                  : pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative px-4 py-2 text-sm font-semibold rounded-full transition-colors duration-150 ${
                    isActive
                      ? 'text-brand-brown-deep'
                      : 'text-brand-brown-muted hover:text-brand-brown-deep'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
                      className="absolute inset-0 rounded-full bg-brand-yellow -z-10"
                    />
                  )}
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Visit CTA + Mobile Toggle */}
          <div className="flex items-center gap-2.5">
            <Link
              href="/contact"
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-brand-brown text-surface-canvas px-4 py-2.5 text-sm font-semibold transition-all duration-150 hover:bg-brand-brown-deep hover:-translate-y-0.5 shadow-retail-sm"
            >
              <MapPin className="h-4 w-4 text-brand-yellow" aria-hidden="true" />
              <span>Visit the Shop</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-xl border border-brand-subtle bg-surface-card text-brand-brown-deep transition-colors hover:bg-brand-yellow/60"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>
      </header>

      {/* Mobile Navigation Drawer (rendered outside blurred header so fixed positioning covers full viewport) */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              key="mobile-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 top-[68px] sm:top-[84px] z-40 bg-brand-brown-deep/40 backdrop-blur-sm md:hidden"
              aria-hidden="true"
            />
            <motion.div
              id="mobile-nav-drawer"
              key="mobile-panel"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
              className="fixed left-0 right-0 top-[68px] sm:top-[84px] z-50 border-b border-brand-subtle bg-[#FFFDF7] px-4 pb-6 pt-4 shadow-retail-lg md:hidden"
            >
              <nav aria-label="Mobile navigation" className="flex flex-col gap-1.5">
                {SITE_CONFIG.navigation.map((item) => {
                  const isActive =
                    item.href === '/'
                      ? pathname === '/'
                      : pathname === item.href || pathname.startsWith(`${item.href}/`);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      aria-current={isActive ? 'page' : undefined}
                      className={`flex items-center justify-between rounded-xl px-4 py-3.5 text-base font-semibold transition-colors ${
                        isActive
                          ? 'bg-brand-yellow text-brand-brown-deep'
                          : 'text-brand-brown-deep hover:bg-surface-warm'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="h-2 w-2 rounded-full bg-brand-brown" aria-hidden="true" />
                      )}
                    </Link>
                  );
                })}
              </nav>

              <div className="mt-5 rounded-2xl bg-surface-warm p-4 border border-brand-subtle">
                <p className="text-xs font-semibold uppercase tracking-wider text-brand-brown-muted">
                  Physical Store Showcase
                </p>
                <p className="mt-1 text-sm text-brand-brown-deep">
                  Browse our curated shelves online, then pop in under the blue awning to explore in person.
                </p>
                <Link
                  href="/contact"
                  className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-brown px-4 py-3 text-sm font-semibold text-surface-canvas"
                >
                  <MapPin className="h-4 w-4 text-brand-yellow" aria-hidden="true" />
                  <span>Find Us &amp; Contact</span>
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
