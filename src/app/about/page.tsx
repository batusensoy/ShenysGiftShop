import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Camera, Heart, MapPin, Sparkles } from 'lucide-react';
import { SITE_CONFIG } from '@/config/site';
import { Reveal } from '@/components/motion/MotionPrimitives';
import { ScallopedAwning } from '@/components/brand/ScallopedAwning';

export const metadata: Metadata = {
  title: 'About the Shop',
  description: `Meet ${SITE_CONFIG.name}—our independent brick-and-mortar gift shop filled with curated home accents, stationery, tableware, and cheerful discoveries.`,
};

export default function AboutPage() {
  const { about, assets, name } = SITE_CONFIG;

  return (
    <div className="bg-surface-canvas">
      {/* =========================================================
          1. INTRO HERO
         ========================================================= */}
      <section className="pt-10 pb-16 sm:pt-16 sm:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-brand-sky-soft px-3.5 py-1.5 text-xs font-semibold text-brand-sky-deep border border-brand-sky/40">
                <span>About {name}</span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-brand-brown-deep tracking-tight leading-[1.08]">
                {about.headline}
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-brand-brown-muted">
                {about.intro}
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 rounded-full bg-brand-yellow px-6 py-3 text-sm font-bold text-brand-brown-deep border border-brand-brown/25 shadow-retail-sm hover:bg-brand-yellow-deep transition-colors"
                >
                  <span>Browse Our Shelves</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-surface-card px-6 py-3 text-sm font-semibold text-brand-brown-deep border border-brand-strong hover:bg-surface-warm transition-colors"
                >
                  <MapPin className="h-4 w-4 text-brand-sky-deep" aria-hidden="true" />
                  <span>Plan Your Visit</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-3xl border border-brand-brown/20 bg-surface-warm shadow-retail-lg aspect-[4/4.3]">
                <Image
                  src={assets.storefrontPhoto}
                  alt="The storefront of Sheny's Gift Shop with its sky-blue scalloped awning and sunny yellow signboard"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 560px"
                  style={{ objectPosition: '50% 34%' }}
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          2. STORY BEHIND THE SHOP (Editable Placeholder Content)
         ========================================================= */}
      <section className="py-16 sm:py-24 bg-surface-warm border-y border-brand-subtle">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="rounded-3xl bg-surface-canvas p-7 sm:p-12 border border-brand-subtle shadow-retail-sm">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs font-bold uppercase tracking-widest text-brand-sky-deep">
                  The Story Behind the Shop
                </p>
                {about.storyIsPlaceholder && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-yellow-soft px-3 py-1 text-[11px] font-semibold text-brand-brown-deep border border-brand-brown/15">
                    Editable slot · Update in src/config/site.ts
                  </span>
                )}
              </div>

              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold text-brand-brown-deep">
                A personal space built around joyful gifting
              </h2>

              <div className="mt-6 space-y-5 text-base sm:text-lg leading-relaxed text-brand-brown-muted">
                {about.storyPlaceholders.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className={
                      about.storyIsPlaceholder
                        ? 'rounded-2xl bg-surface-warm/70 p-4 border border-dashed border-brand-brown/25 text-brand-brown-deep/85'
                        : ''
                    }
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* =========================================================
          3. WHAT MAKES THE SHOP SPECIAL
         ========================================================= */}
      <section className="py-16 sm:py-24 bg-surface-canvas">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-brand-sky-deep">
                What Makes Us Special
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-brand-brown-deep">
                Designed for slow browsing &amp; happy discoveries
              </h2>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {about.pillars.map((pillar, idx) => (
              <Reveal key={pillar.title} delay={idx * 0.06}>
                <div className="h-full rounded-3xl bg-surface-card p-6 sm:p-7 border border-brand-subtle shadow-retail-sm">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-yellow font-display text-sm font-extrabold text-brand-brown-deep border border-brand-brown/20 tabular-nums">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-5 font-display text-xl font-bold text-brand-brown-deep">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-brand-brown-muted">
                    {pillar.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          4. INSIDE THE PHYSICAL STORE — Photo Slots
         ========================================================= */}
      <section className="py-16 sm:py-24 bg-surface-warm/60 border-t border-brand-subtle">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-brand-sky-deep">
                  Inside the Store
                </p>
                <h2 className="mt-1.5 font-display text-3xl sm:text-4xl font-bold text-brand-brown-deep">
                  Peek through the window
                </h2>
              </div>
              <p className="text-sm text-brand-brown-muted max-w-md">
                Add your interior shelf and counter photos in <code className="rounded bg-surface-card px-1.5 py-0.5 text-xs border border-brand-subtle">/public/images/store</code> to complete this gallery.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {/* Slot 1: Real Storefront */}
            <figure className="overflow-hidden rounded-3xl border border-brand-subtle bg-surface-card shadow-retail-sm">
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image
                  src={assets.storefrontPhoto}
                  alt="Sheny's Gift Shop street entrance with yellow sign and sky-blue awning"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  style={{ objectPosition: '50% 38%' }}
                  className="object-cover"
                />
              </div>
              <figcaption className="px-5 py-4 text-sm font-medium text-brand-brown-deep">
                Our entrance under the sky-blue awning
              </figcaption>
            </figure>

            {/* Slot 2: Interior Shelves Placeholder */}
            <figure className="overflow-hidden rounded-3xl border border-brand-subtle bg-surface-card shadow-retail-sm flex flex-col">
              <div className="relative aspect-[4/3] w-full bg-brand-yellow-soft/60 studio-grid-bg flex flex-col items-center justify-center p-6 text-center">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-surface-canvas border border-brand-subtle text-brand-brown">
                  <Camera className="h-5 w-5" aria-hidden="true" />
                </span>
                <p className="mt-3 font-display text-base font-bold text-brand-brown-deep">
                  Store Photo Slot 02
                </p>
                <p className="mt-1 text-xs text-brand-brown-muted max-w-[220px]">
                  Ideal for a wide shot of your colourful product shelves &amp; displays.
                </p>
              </div>
              <figcaption className="px-5 py-4 text-sm text-brand-brown-muted">
                Ready for interior shelf photography
              </figcaption>
            </figure>

            {/* Slot 3: Counter / Gift Wrapping Placeholder */}
            <figure className="overflow-hidden rounded-3xl border border-brand-subtle bg-surface-card shadow-retail-sm flex flex-col">
              <div className="relative aspect-[4/3] w-full bg-brand-sky-soft/70 studio-grid-bg flex flex-col items-center justify-center p-6 text-center">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-surface-canvas border border-brand-subtle text-brand-brown">
                  <Sparkles className="h-5 w-5" aria-hidden="true" />
                </span>
                <p className="mt-3 font-display text-base font-bold text-brand-brown-deep">
                  Store Photo Slot 03
                </p>
                <p className="mt-1 text-xs text-brand-brown-muted max-w-[220px]">
                  Ideal for your wrapping station, seasonal display table, or window view.
                </p>
              </div>
              <figcaption className="px-5 py-4 text-sm text-brand-brown-muted">
                Ready for counter &amp; seasonal display photo
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* =========================================================
          5. WELCOMING MESSAGE BAND
         ========================================================= */}
      <section className="py-16 sm:py-20 bg-surface-canvas">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="overflow-hidden rounded-3xl bg-brand-yellow border border-brand-brown/25 shadow-retail-md">
              <ScallopedAwning color="sky" height={14} />
              <div className="p-7 sm:p-12 flex flex-col md:flex-row items-center gap-8">
                <div className="h-28 w-28 sm:h-32 sm:w-32 shrink-0 rounded-2xl bg-surface-canvas/90 p-3 border border-brand-brown/15 flex items-center justify-center">
                  <Image
                    src={assets.mascotTransparent}
                    alt=""
                    width={649}
                    height={602}
                    className="h-full w-full object-contain"
                  />
                </div>
                <div className="text-center md:text-left">
                  <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-brand-brown">
                    <Heart className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>A Warm Welcome</span>
                  </p>
                  <p className="mt-3 font-display text-xl sm:text-2xl font-bold text-brand-brown-deep leading-snug">
                    {about.welcomingNote}
                  </p>
                  <div className="mt-6 flex flex-wrap justify-center md:justify-start gap-3">
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 rounded-full bg-brand-brown px-6 py-3 text-sm font-semibold text-surface-canvas hover:bg-brand-brown-deep transition-colors"
                    >
                      <MapPin className="h-4 w-4 text-brand-yellow" aria-hidden="true" />
                      <span>Find Our Shop</span>
                    </Link>
                    <Link
                      href="/products"
                      className="inline-flex items-center gap-2 rounded-full bg-surface-canvas px-6 py-3 text-sm font-semibold text-brand-brown-deep border border-brand-brown/20 hover:bg-surface-warm transition-colors"
                    >
                      <span>Explore Products</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
