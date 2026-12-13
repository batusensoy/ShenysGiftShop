import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  Clock,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
} from 'lucide-react';
import {
  SITE_CONFIG,
  buildMailtoHref,
  buildTelHref,
  buildWhatsAppHref,
} from '@/config/site';
import { PRODUCT_CATEGORIES, type CategoryTone } from '@/data/categories';
import { getCategoryCounts, getFeaturedProducts } from '@/data/products';
import { Reveal } from '@/components/motion/MotionPrimitives';
import { ScallopedAwning } from '@/components/brand/ScallopedAwning';
import { CategoryIcon } from '@/components/products/CategoryIcon';
import { FeaturedProductsSection } from '@/components/products/FeaturedProductsSection';

const CATEGORY_TONE_CLASSES: Record<CategoryTone, string> = {
  yellow: 'bg-brand-yellow-soft/80 hover:bg-brand-yellow/90 border-brand-brown/15',
  sky: 'bg-brand-sky-soft hover:bg-brand-sky/35 border-brand-sky-deep/20',
  warm: 'bg-surface-warm hover:bg-brand-yellow-soft/75 border-brand-subtle',
  cream: 'bg-surface-card hover:bg-brand-sky-soft/70 border-brand-subtle',
};

export default function HomePage() {
  const featuredProducts = getFeaturedProducts();
  const categoryCounts = getCategoryCounts();
  const { contact, about, assets } = SITE_CONFIG;

  const telHref = buildTelHref(contact.phoneHref);
  const mailtoHref = buildMailtoHref(contact.email);
  const whatsappHref = buildWhatsAppHref(contact.whatsappNumber);

  return (
    <div>
      {/* =========================================================
          1. HERO — Authentic Brand Editorial Split + Real Storefront
         ========================================================= */}
      <section className="relative overflow-hidden bg-surface-canvas pt-8 pb-16 sm:pt-12 sm:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Shop Personality & Primary CTAs */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-brand-sky-soft px-3.5 py-1.5 text-xs font-semibold text-brand-sky-deep border border-brand-sky/40">
                <span className="h-2 w-2 rounded-full bg-brand-sky" aria-hidden="true" />
                <span>Independent Gift Shop · Curated for In-Store Discovery</span>
              </div>

              <h1 className="font-display text-4xl font-extrabold tracking-tight text-brand-brown-deep sm:text-5xl lg:text-[3.4rem] lg:leading-[1.06]">
                Thoughtful gifts, playful finds &amp;{' '}
                <span className="relative inline-block">
                  <span className="relative z-10">everyday joy.</span>
                  <span
                    aria-hidden="true"
                    className="absolute bottom-1 left-0 right-0 h-3.5 rounded-sm bg-brand-yellow -z-0"
                  />
                </span>
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-brand-brown-muted sm:text-lg">
                Welcome to <strong className="font-semibold text-brand-brown-deep">Sheny&apos;s Gift Shop</strong>—a warm neighbourhood corner packed with colourful home pieces, charming stationery, tableware, seasonal surprises, and gifts worth unwrapping.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 rounded-full bg-brand-yellow px-6 py-3.5 text-sm sm:text-base font-bold text-brand-brown-deep border border-brand-brown/30 shadow-sticker transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0"
                >
                  <span>Explore Products</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-surface-card px-6 py-3.5 text-sm sm:text-base font-semibold text-brand-brown-deep border border-brand-strong transition-colors hover:bg-surface-warm"
                >
                  <MapPin className="h-4 w-4 text-brand-sky-deep" aria-hidden="true" />
                  <span>Visit the Store</span>
                </Link>
              </div>

              {/* Concise Retail Facts Strip */}
              <div className="grid grid-cols-3 gap-4 pt-5 border-t border-brand-subtle max-w-lg">
                <div>
                  <p className="font-display text-xl sm:text-2xl font-bold text-brand-brown-deep tabular-nums">
                    {PRODUCT_CATEGORIES.length}
                  </p>
                  <p className="text-xs text-brand-brown-muted">Curated shelves</p>
                </div>
                <div>
                  <p className="font-display text-xl sm:text-2xl font-bold text-brand-brown-deep">
                    In-store
                  </p>
                  <p className="text-xs text-brand-brown-muted">Browse &amp; discover</p>
                </div>
                <div>
                  <p className="font-display text-xl sm:text-2xl font-bold text-brand-brown-deep">
                    Handpicked
                  </p>
                  <p className="text-xs text-brand-brown-muted">Fresh seasonal finds</p>
                </div>
              </div>
            </div>

            {/* Right Column: Real Storefront Composition */}
            <div className="lg:col-span-6">
              <div className="relative mx-auto max-w-xl lg:max-w-none">
                {/* Crisp architectural backing frame in brand yellow */}
                <div
                  aria-hidden="true"
                  className="absolute -right-2 -top-2 sm:-right-3 sm:-top-3 h-full w-full rounded-3xl bg-brand-yellow border border-brand-brown/15"
                />

                {/* Main Real Storefront Photo */}
                <div className="relative overflow-hidden rounded-3xl border border-brand-brown/20 bg-surface-warm shadow-retail-lg aspect-[4/4.3] sm:aspect-[4/4.1]">
                  <Image
                    src={assets.storefrontPhoto}
                    alt="Outside Sheny's Gift Shop showing the bright yellow street sign, sky-blue scalloped awning, and a warm welcome at the entrance"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 560px"
                    style={{ objectPosition: '50% 34%' }}
                    className="object-cover"
                  />
                </div>

                {/* Grounded Signboard Emblem Card */}
                <div className="relative sm:absolute sm:-bottom-6 sm:left-6 mt-4 sm:mt-0 max-w-xs rounded-2xl bg-brand-yellow p-3.5 pr-5 border border-brand-brown/25 shadow-retail-md flex items-center gap-3.5">
                  <div className="h-14 w-14 shrink-0 rounded-xl bg-surface-canvas/90 p-1.5 border border-brand-brown/15 flex items-center justify-center">
                    <Image
                      src={assets.mascotTransparent}
                      alt=""
                      width={649}
                      height={602}
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div>
                    <p className="font-display text-sm font-bold text-brand-brown-deep leading-tight">
                      Find us under the blue awning
                    </p>
                    <p className="mt-0.5 text-xs text-brand-brown-muted">
                      Walk in to browse, touch &amp; wrap your next gift.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          2. FEATURED CATEGORIES — "Wander the Shelves"
         ========================================================= */}
      <section className="py-16 sm:py-20 bg-surface-warm/60 border-y border-brand-subtle">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-brand-sky-deep">
                  Collections
                </p>
                <h2 className="mt-1.5 font-display text-3xl sm:text-4xl font-bold text-brand-brown-deep">
                  Wander the shelves
                </h2>
              </div>
              <Link
                href="/products"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-brown-deep hover:text-brand-sky-deep transition-colors"
              >
                <span>Browse full catalogue</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-8 grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-4 sm:gap-5">
            {PRODUCT_CATEGORIES.map((category) => {
              const count = categoryCounts[category.slug] ?? 0;
              return (
                <Link
                  key={category.slug}
                  href={`/products?category=${category.slug}`}
                  className={`group flex flex-col justify-between rounded-2xl border p-4 sm:p-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-retail-md ${CATEGORY_TONE_CLASSES[category.tone]}`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-surface-canvas text-brand-brown-deep border border-brand-subtle shadow-retail-sm">
                      <CategoryIcon icon={category.icon} className="h-5 w-5" />
                    </span>
                    <span className="text-xs font-semibold text-brand-brown-muted tabular-nums">
                      {count} {count === 1 ? 'item' : 'items'}
                    </span>
                  </div>

                  <div className="mt-5">
                    <h3 className="font-display text-base sm:text-lg font-bold text-brand-brown-deep leading-snug">
                      {category.name}
                    </h3>
                    <p className="mt-1 hidden sm:block text-xs leading-relaxed text-brand-brown-muted line-clamp-2">
                      {category.description}
                    </p>
                  </div>
                </Link>
              );
            })}

            {/* 8th balanced tile: Explore All */}
            <Link
              href="/products"
              className="group flex flex-col justify-between rounded-2xl bg-brand-brown-deep text-surface-canvas p-4 sm:p-5 border border-brand-brown-deep transition-all duration-200 hover:-translate-y-0.5 hover:shadow-retail-md"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-yellow text-brand-brown-deep">
                  <Sparkles className="h-5 w-5" aria-hidden="true" />
                </span>
                <ArrowRight
                  className="h-5 w-5 text-brand-yellow transition-transform duration-150 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </div>
              <div className="mt-5">
                <h3 className="font-display text-base sm:text-lg font-bold text-surface-canvas leading-snug">
                  See Everything
                </h3>
                <p className="mt-1 hidden sm:block text-xs leading-relaxed text-surface-warm/75">
                  Filter by category, search by keyword, and discover what is waiting in store.
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* =========================================================
          3. CURATED FEATURED PRODUCTS — Gallery Showcase (No Cart)
         ========================================================= */}
      <section className="py-16 sm:py-24 bg-surface-canvas">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-widest text-brand-sky-deep">
                  Handpicked Highlights
                </p>
                <h2 className="mt-1.5 font-display text-3xl sm:text-4xl font-bold text-brand-brown-deep">
                  A peek at our shelves
                </h2>
                <p className="mt-2 text-sm sm:text-base text-brand-brown-muted">
                  Click any item to inspect it closer or send us a quick message to check in-store availability.
                </p>
              </div>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 self-start sm:self-auto rounded-full bg-surface-warm px-5 py-2.5 text-sm font-semibold text-brand-brown-deep border border-brand-subtle hover:bg-brand-yellow transition-colors"
              >
                <span>View All Products</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <FeaturedProductsSection products={featuredProducts} />
        </div>
      </section>

      {/* =========================================================
          4. ABOUT THE SHOP — Store Personality & Pillars
         ========================================================= */}
      <section className="py-16 sm:py-24 bg-surface-warm border-y border-brand-subtle">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            {/* Mascot Emblem & Intro */}
            <Reveal className="lg:col-span-5 space-y-6">
              <div className="inline-block overflow-hidden rounded-3xl bg-brand-yellow p-6 sm:p-8 border border-brand-brown/20 shadow-retail-md">
                <Image
                  src={assets.mascotTransparent}
                  alt="Sheny's Gift Shop illustrated character happily carrying stacked gift boxes"
                  width={649}
                  height={602}
                  className="h-40 sm:h-48 w-auto mx-auto object-contain"
                />
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-brand-sky-deep">
                  About Sheny&apos;s
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-brand-brown-deep leading-tight">
                  {about.headline}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-brand-brown-muted">
                  {about.intro}
                </p>
              </div>

              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-full bg-brand-brown px-5 py-3 text-sm font-semibold text-surface-canvas transition-colors hover:bg-brand-brown-deep"
              >
                <span>Read Our Story</span>
                <ArrowRight className="h-4 w-4 text-brand-yellow" aria-hidden="true" />
              </Link>
            </Reveal>

            {/* Editorial Pillars List (no repetitive boxes) */}
            <Reveal delay={0.08} className="lg:col-span-7">
              <div className="rounded-3xl bg-surface-canvas p-6 sm:p-10 border border-brand-subtle shadow-retail-sm divide-y divide-brand-brown/10">
                {about.pillars.map((pillar, idx) => (
                  <div
                    key={pillar.title}
                    className={`${idx === 0 ? 'pb-6' : idx === about.pillars.length - 1 ? 'pt-6' : 'py-6'} flex items-start gap-5`}
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-yellow font-display text-sm font-extrabold text-brand-brown-deep border border-brand-brown/20 tabular-nums">
                      0{idx + 1}
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-bold text-brand-brown-deep">
                        {pillar.title}
                      </h3>
                      <p className="mt-1.5 text-sm sm:text-base leading-relaxed text-brand-brown-muted">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* =========================================================
          5. VISIT THE PHYSICAL STORE — Scalloped Awning Showcase
         ========================================================= */}
      <section className="py-16 sm:py-24 bg-surface-canvas">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="overflow-hidden rounded-3xl border border-brand-brown/20 bg-surface-card shadow-retail-md">
              {/* Sky-blue awning header echoing the real storefront */}
              <div className="bg-brand-sky px-6 py-4 sm:px-10 flex flex-wrap items-center justify-between gap-2">
                <p className="font-display text-sm sm:text-base font-bold text-brand-brown-deep">
                  Visit the Physical Store
                </p>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-yellow px-3 py-1 text-xs font-bold text-brand-brown-deep">
                  Walk-ins always welcome
                </span>
              </div>
              <ScallopedAwning color="sky" height={16} />

              <div className="grid grid-cols-1 gap-8 p-6 sm:p-10 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7 space-y-4">
                  <h2 className="font-display text-3xl sm:text-4xl font-bold text-brand-brown-deep">
                    Come browse in person—nothing beats seeing the colours up close.
                  </h2>
                  <p className="text-base leading-relaxed text-brand-brown-muted max-w-2xl">
                    Some pieces are best picked up, held, and paired together right at the counter. Stop by Sheny&apos;s Gift Shop to explore the latest arrivals, pick out wrapping, or ask for a gift recommendation.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3">
                    <div className="rounded-2xl bg-surface-warm/70 p-4 border border-brand-subtle">
                      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-sky-deep">
                        <MapPin className="h-4 w-4" aria-hidden="true" />
                        <span>Address</span>
                      </div>
                      <p className="mt-2 text-sm text-brand-brown-deep leading-relaxed">
                        {contact.addressLines.join(', ')}
                      </p>
                    </div>

                    <div className="rounded-2xl bg-surface-warm/70 p-4 border border-brand-subtle">
                      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-sky-deep">
                        <Clock className="h-4 w-4" aria-hidden="true" />
                        <span>Opening Hours</span>
                      </div>
                      <ul className="mt-2 space-y-1 text-sm text-brand-brown-deep tabular-nums">
                        {contact.openingHours.map((slot) => (
                          <li key={slot.days} className="flex justify-between gap-2">
                            <span className="text-brand-brown-muted">{slot.days}</span>
                            <span className="font-semibold">{slot.hours}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Right: Direct Contact & Directions Actions */}
                <div className="lg:col-span-5 rounded-2xl bg-brand-yellow-soft/60 p-6 border border-brand-brown/15 space-y-4">
                  <h3 className="font-display text-xl font-bold text-brand-brown-deep">
                    Get in touch directly
                  </h3>
                  <p className="text-sm text-brand-brown-muted">
                    Looking for a specific gift or want to check today&apos;s hours? Reach us straight away—no forms or waiting rooms.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5 pt-1">
                    {telHref ? (
                      <a
                        href={telHref}
                        className="inline-flex items-center justify-between rounded-xl bg-surface-card px-4 py-3 text-sm font-semibold text-brand-brown-deep border border-brand-subtle hover:border-brand-brown/40 transition-colors"
                      >
                        <span className="inline-flex items-center gap-2.5">
                          <Phone className="h-4 w-4 text-brand-sky-deep" aria-hidden="true" />
                          <span>Call {contact.phoneDisplay}</span>
                        </span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    ) : (
                      <Link
                        href="/contact"
                        className="inline-flex items-center justify-between rounded-xl bg-surface-card px-4 py-3 text-sm font-semibold text-brand-brown-deep border border-brand-subtle hover:border-brand-brown/40 transition-colors"
                      >
                        <span className="inline-flex items-center gap-2.5">
                          <Phone className="h-4 w-4 text-brand-sky-deep" aria-hidden="true" />
                          <span>Call the Shop</span>
                        </span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    )}

                    <a
                      href={mailtoHref}
                      className="inline-flex items-center justify-between rounded-xl bg-surface-card px-4 py-3 text-sm font-semibold text-brand-brown-deep border border-brand-subtle hover:border-brand-brown/40 transition-colors"
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <Mail className="h-4 w-4 text-brand-sky-deep" aria-hidden="true" />
                        <span>Send an Email</span>
                      </span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>

                    {whatsappHref ? (
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-between rounded-xl bg-surface-card px-4 py-3 text-sm font-semibold text-brand-brown-deep border border-brand-subtle hover:border-brand-brown/40 transition-colors"
                      >
                        <span className="inline-flex items-center gap-2.5">
                          <MessageCircle className="h-4 w-4 text-brand-sky-deep" aria-hidden="true" />
                          <span>Message on WhatsApp</span>
                        </span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    ) : (
                      <Link
                        href="/contact"
                        className="inline-flex items-center justify-between rounded-xl bg-surface-card px-4 py-3 text-sm font-semibold text-brand-brown-deep border border-brand-subtle hover:border-brand-brown/40 transition-colors"
                      >
                        <span className="inline-flex items-center gap-2.5">
                          <Instagram className="h-4 w-4 text-brand-sky-deep" aria-hidden="true" />
                          <span>Follow {contact.instagramHandle}</span>
                        </span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    )}
                  </div>

                  <Link
                    href="/contact"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-brown px-5 py-3 text-sm font-semibold text-surface-canvas transition-colors hover:bg-brand-brown-deep"
                  >
                    <MapPin className="h-4 w-4 text-brand-yellow" aria-hidden="true" />
                    <span>All Contact Details &amp; Directions</span>
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
