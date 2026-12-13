import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, Clock, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import {
  SITE_CONFIG,
  buildMailtoHref,
  buildTelHref,
} from '@/config/site';
import { PRODUCT_CATEGORIES } from '@/data/categories';
import { ScallopedAwning } from '@/components/brand/ScallopedAwning';

export function SiteFooter() {
  const { contact } = SITE_CONFIG;
  const telHref = buildTelHref(contact.phoneHref);
  const mailtoHref = buildMailtoHref(contact.email);
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-brand-brown-deep text-surface-canvas mt-20">
      {/* Storefront sky-blue scalloped awning transition */}
      <div className="bg-surface-canvas">
        <ScallopedAwning color="sky" height={16} />
      </div>
      <div className="h-1.5 bg-brand-yellow w-full" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link
              href="/"
              className="inline-block rounded-2xl bg-brand-yellow px-4 py-3 shadow-retail-md transition-transform duration-200 hover:-translate-y-0.5"
              aria-label={`${SITE_CONFIG.name} — Back to home`}
            >
              <Image
                src={SITE_CONFIG.assets.wordmarkTransparent}
                alt={SITE_CONFIG.name}
                width={619}
                height={216}
                className="h-10 w-auto object-contain"
              />
            </Link>

            <p className="text-sm leading-relaxed text-surface-warm/85 max-w-sm">
              {SITE_CONFIG.description}
            </p>

            <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-medium text-brand-yellow">
              <span className="h-2 w-2 rounded-full bg-brand-sky" aria-hidden="true" />
              In-store discovery &amp; browsing — visit us in person
            </p>
          </div>

          {/* Explore Links */}
          <div className="lg:col-span-2">
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-brand-yellow">
              Explore
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SITE_CONFIG.navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-surface-warm/85 hover:text-brand-yellow transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories Quick-Links */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-brand-yellow">
              Collections
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {PRODUCT_CATEGORIES.map((category) => (
                <li key={category.slug}>
                  <Link
                    href={`/products?category=${category.slug}`}
                    className="text-surface-warm/85 hover:text-brand-yellow transition-colors"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Visit & Contact Summary */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-brand-yellow">
              Visit &amp; Contact
            </h2>

            <ul className="space-y-3 text-sm text-surface-warm/90">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-brand-sky shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  {contact.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </div>
              </li>

              <li className="flex items-start gap-2.5">
                <Clock className="h-4 w-4 text-brand-sky shrink-0 mt-0.5" aria-hidden="true" />
                <div className="tabular-nums">
                  <span className="block">{contact.openingHours[0]?.days}</span>
                  <span className="text-surface-warm/75">
                    {contact.openingHours[0]?.hours}
                  </span>
                </div>
              </li>

              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-brand-sky shrink-0" aria-hidden="true" />
                {telHref ? (
                  <a
                    href={telHref}
                    className="hover:text-brand-yellow transition-colors tabular-nums"
                  >
                    {contact.phoneDisplay}
                  </a>
                ) : (
                  <span className="text-surface-warm/75 tabular-nums">
                    {contact.phoneDisplay}
                  </span>
                )}
              </li>

              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-brand-sky shrink-0" aria-hidden="true" />
                <a
                  href={mailtoHref}
                  className="hover:text-brand-yellow transition-colors break-all"
                >
                  {contact.email}
                </a>
              </li>
            </ul>

            <div className="pt-2 flex flex-wrap gap-2">
              {contact.instagramUrl ? (
                <a
                  href={contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-2 text-xs font-semibold text-surface-canvas hover:bg-brand-yellow hover:text-brand-brown-deep transition-colors"
                >
                  <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{contact.instagramHandle}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : (
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-2 text-xs font-semibold text-surface-canvas hover:bg-brand-yellow hover:text-brand-brown-deep transition-colors"
                >
                  <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{contact.instagramHandle}</span>
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-surface-warm/70">
          <p>
            © {currentYear} {SITE_CONFIG.name}. All rights reserved.
          </p>
          <p>
            Product showcase for our physical store · In-store availability may vary.
          </p>
        </div>
      </div>
    </footer>
  );
}
