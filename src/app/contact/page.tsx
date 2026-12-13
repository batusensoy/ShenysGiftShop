import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import { ArrowUpRight, Clock, Gift, MapPin, Navigation, Store } from 'lucide-react';
import { SITE_CONFIG } from '@/config/site';
import { ScallopedAwning } from '@/components/brand/ScallopedAwning';
import { ContactActions } from '@/components/contact/ContactActions';

export const metadata: Metadata = {
  title: 'Contact & Visit Us',
  description: `Find ${SITE_CONFIG.name} in person, check our opening hours, get directions, or reach us directly by phone, email, WhatsApp, or Instagram.`,
};

export default function ContactPage() {
  const { contact, assets, name } = SITE_CONFIG;

  return (
    <div id="contact-details" className="bg-surface-canvas py-10 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Page Header */}
        <header className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-brand-sky-soft px-3.5 py-1 text-xs font-bold text-brand-sky-deep border border-brand-sky/40">
            <span>Contact &amp; Visit Us</span>
          </div>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl font-extrabold text-brand-brown-deep tracking-tight">
            Say hello or pop into the shop
          </h1>
          <p className="mt-3 text-base sm:text-lg leading-relaxed text-brand-brown-muted">
            Have a question about something you saw in our catalogue, looking for a gift suggestion, or planning a visit? Reach us directly—no contact forms or automated replies.
          </p>
        </header>

        {/* Main 2-Column Layout: Direct Contact Actions + Physical Store Panel */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left: Direct Contact Links (tel, mailto, WhatsApp, Instagram) */}
          <div className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="h-80 rounded-3xl bg-surface-warm/70 animate-pulse" />
              }
            >
              <ContactActions />
            </Suspense>

            {/* Good to Know Before You Visit */}
            <div className="mt-6 rounded-3xl bg-surface-warm/80 p-6 sm:p-7 border border-brand-subtle">
              <h2 className="font-display text-lg font-bold text-brand-brown-deep">
                Good to know before you visit
              </h2>
              <ul className="mt-4 space-y-3 text-sm text-brand-brown-muted">
                <li className="flex items-start gap-3">
                  <Store className="h-4 w-4 text-brand-brown shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong className="font-semibold text-brand-brown-deep">In-store browsing only:</strong>{' '}
                    Our website showcases a taste of our range; we do not offer online checkout or shipping.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Gift className="h-4 w-4 text-brand-brown shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong className="font-semibold text-brand-brown-deep">Need help picking a gift?</strong>{' '}
                    Tell us who you are shopping for when you visit or message us—we are always happy to suggest ideas.
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* Right: Physical Store Address, Hours, Storefront Photo & Directions */}
          <aside className="lg:col-span-5 overflow-hidden rounded-3xl bg-surface-card border border-brand-brown/20 shadow-retail-md">
            <div className="bg-brand-sky px-6 py-4 flex items-center justify-between gap-2">
              <span className="font-display text-sm font-bold text-brand-brown-deep">
                Find {name}
              </span>
              <span className="rounded-full bg-brand-yellow px-2.5 py-0.5 text-[11px] font-bold text-brand-brown-deep">
                Under the blue awning
              </span>
            </div>
            <ScallopedAwning color="sky" height={14} />

            {/* Compact Storefront Recognition Photo */}
            <div className="px-6 pt-5">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-brand-subtle">
                <Image
                  src={assets.storefrontPhoto}
                  alt="Look for the yellow Sheny's Gift Shop sign and sky-blue awning outside the entrance"
                  fill
                  sizes="(max-width: 1024px) 100vw, 440px"
                  style={{ objectPosition: '50% 38%' }}
                  className="object-cover"
                />
              </div>
              <p className="mt-2 text-xs text-brand-brown-muted">
                Look out for our sunny yellow sign and sky-blue scalloped awning.
              </p>
            </div>

            <div className="p-6 space-y-6">
              {/* Address */}
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h2 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-sky-deep">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                    <span>Shop Address</span>
                  </h2>
                  {contact.addressIsPlaceholder && (
                    <span className="text-[11px] font-medium text-brand-brown-muted">
                      Editable placeholder
                    </span>
                  )}
                </div>
                <address className="mt-2 not-italic text-sm sm:text-base font-medium text-brand-brown-deep leading-relaxed">
                  {contact.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </div>

              {/* Opening Hours */}
              <div className="pt-5 border-t border-brand-subtle">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-sky-deep">
                    <Clock className="h-4 w-4" aria-hidden="true" />
                    <span>Opening Hours</span>
                  </h2>
                  {contact.openingHoursIsPlaceholder && (
                    <span className="text-[11px] font-medium text-brand-brown-muted">
                      Editable placeholder
                    </span>
                  )}
                </div>
                <dl className="mt-3 space-y-2.5 text-sm tabular-nums">
                  {contact.openingHours.map((slot) => (
                    <div
                      key={slot.days}
                      className="flex items-baseline justify-between gap-4"
                    >
                      <dt className="text-brand-brown-muted">{slot.days}</dt>
                      <dd className="font-semibold text-brand-brown-deep text-right">
                        {slot.hours}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Google Maps Directions Button */}
              <div className="pt-5 border-t border-brand-subtle">
                {contact.googleMapsUrl ? (
                  <a
                    href={contact.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-yellow px-5 py-3.5 text-sm font-bold text-brand-brown-deep border border-brand-brown/25 shadow-retail-sm hover:bg-brand-yellow-deep transition-colors"
                  >
                    <Navigation className="h-4 w-4" aria-hidden="true" />
                    <span>Get Directions on Google Maps</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : (
                  <div className="rounded-2xl bg-surface-warm/80 p-4 border border-dashed border-brand-brown/25 text-center">
                    <p className="text-xs font-semibold text-brand-brown-deep">
                      Google Maps Directions Link Ready
                    </p>
                    <p className="mt-1 text-xs text-brand-brown-muted">
                      Paste your Google Maps URL into <code className="rounded bg-surface-canvas px-1 py-0.5">googleMapsUrl</code> in <code className="rounded bg-surface-canvas px-1 py-0.5">src/config/site.ts</code> to activate the one-tap directions button.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
