'use client';

import React, { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  ArrowUpRight,
  Instagram,
  Mail,
  MessageCircle,
  Phone,
  Sparkles,
  X,
} from 'lucide-react';
import {
  SITE_CONFIG,
  buildMailtoHref,
  buildTelHref,
  buildWhatsAppHref,
} from '@/config/site';

export function ContactActions() {
  const searchParams = useSearchParams();
  const rawItem = searchParams.get('item');
  // Cap length and strip control chars safely; React escapes text automatically
  const sanitizedInitialItem = rawItem
    ? rawItem.replace(/[\r\n\t]/g, ' ').trim().slice(0, 120)
    : '';

  const [dismissed, setDismissed] = useState(false);
  const activeItem = dismissed ? '' : sanitizedInitialItem;

  const { contact } = SITE_CONFIG;
  const telHref = buildTelHref(contact.phoneHref);
  const mailtoHref = buildMailtoHref(contact.email, activeItem || undefined);
  const whatsappHref = buildWhatsAppHref(
    contact.whatsappNumber,
    activeItem || undefined
  );

  return (
    <div className="space-y-6">
      {/* Contextual Product Inquiry Banner (Zero-Backend) */}
      {activeItem && (
        <div
          role="status"
          className="flex items-start justify-between gap-4 rounded-2xl bg-brand-yellow px-5 py-4 border border-brand-brown/25 shadow-retail-sm"
        >
          <div className="flex items-start gap-3">
            <Sparkles
              className="h-5 w-5 text-brand-brown shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-brand-brown">
                Asking about a product
              </p>
              <p className="mt-0.5 font-display text-lg font-bold text-brand-brown-deep">
                {activeItem}
              </p>
              <p className="mt-0.5 text-xs sm:text-sm text-brand-brown-muted">
                Tap Email or WhatsApp below—we have pre-filled this product name in your message automatically.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setDismissed(true)}
            aria-label="Clear selected product"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-surface-canvas/80 text-brand-brown-deep hover:bg-surface-canvas transition-colors"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Direct Contact Cards Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {/* Telephone Card */}
        <div className="flex flex-col justify-between rounded-3xl bg-surface-card p-6 border border-brand-subtle shadow-retail-sm">
          <div>
            <div className="flex items-center justify-between">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-yellow text-brand-brown-deep border border-brand-brown/15">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </span>
              {contact.phoneIsPlaceholder && (
                <span className="rounded-full bg-surface-warm px-2.5 py-1 text-[11px] font-semibold text-brand-brown-muted">
                  Placeholder
                </span>
              )}
            </div>
            <h2 className="mt-4 font-display text-xl font-bold text-brand-brown-deep">
              Call the Shop
            </h2>
            <p className="mt-1 text-sm text-brand-brown-muted">
              Quickest way to check whether a specific piece is on the shelf today.
            </p>
            <p className="mt-3 font-semibold text-brand-brown-deep tabular-nums">
              {contact.phoneDisplay}
            </p>
          </div>

          <div className="mt-5">
            {telHref ? (
              <a
                href={telHref}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-brown px-5 py-3 text-sm font-semibold text-surface-canvas hover:bg-brand-brown-deep transition-colors"
              >
                <Phone className="h-4 w-4 text-brand-yellow" aria-hidden="true" />
                <span>Call Now</span>
              </a>
            ) : (
              <span className="inline-flex w-full items-center justify-center rounded-full bg-surface-warm px-5 py-3 text-xs font-semibold text-brand-brown-muted border border-dashed border-brand-brown/25">
                Add phoneHref in src/config/site.ts
              </span>
            )}
          </div>
        </div>

        {/* Email Card */}
        <div className="flex flex-col justify-between rounded-3xl bg-surface-card p-6 border border-brand-subtle shadow-retail-sm">
          <div>
            <div className="flex items-center justify-between">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-sky-soft text-brand-sky-deep border border-brand-sky/40">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </span>
              {contact.emailIsPlaceholder && (
                <span className="rounded-full bg-surface-warm px-2.5 py-1 text-[11px] font-semibold text-brand-brown-muted">
                  Placeholder
                </span>
              )}
            </div>
            <h2 className="mt-4 font-display text-xl font-bold text-brand-brown-deep">
              Send an Email
            </h2>
            <p className="mt-1 text-sm text-brand-brown-muted">
              Ask about gift ideas, seasonal stock, or putting together a thoughtful gift bundle.
            </p>
            <p className="mt-3 font-semibold text-brand-brown-deep break-all">
              {contact.email}
            </p>
          </div>

          <div className="mt-5">
            <a
              href={mailtoHref}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-yellow px-5 py-3 text-sm font-bold text-brand-brown-deep border border-brand-brown/25 hover:bg-brand-yellow-deep transition-colors"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>{activeItem ? 'Email About This Piece' : 'Open Email App'}</span>
            </a>
          </div>
        </div>

        {/* WhatsApp Card */}
        <div className="flex flex-col justify-between rounded-3xl bg-surface-card p-6 border border-brand-subtle shadow-retail-sm">
          <div>
            <div className="flex items-center justify-between">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-yellow-soft text-brand-brown-deep border border-brand-brown/15">
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
              </span>
              {contact.whatsappIsPlaceholder && (
                <span className="rounded-full bg-surface-warm px-2.5 py-1 text-[11px] font-semibold text-brand-brown-muted">
                  Optional · Placeholder
                </span>
              )}
            </div>
            <h2 className="mt-4 font-display text-xl font-bold text-brand-brown-deep">
              WhatsApp Message
            </h2>
            <p className="mt-1 text-sm text-brand-brown-muted">
              Send a quick note or ask for a snapshot from the shelves before dropping in.
            </p>
            <p className="mt-3 font-semibold text-brand-brown-deep tabular-nums">
              {contact.whatsappDisplay}
            </p>
          </div>

          <div className="mt-5">
            {whatsappHref ? (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-brown px-5 py-3 text-sm font-semibold text-surface-canvas hover:bg-brand-brown-deep transition-colors"
              >
                <MessageCircle className="h-4 w-4 text-brand-yellow" aria-hidden="true" />
                <span>
                  {activeItem ? 'Ask on WhatsApp' : 'Chat on WhatsApp'}
                </span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : (
              <span className="inline-flex w-full items-center justify-center rounded-full bg-surface-warm px-5 py-3 text-xs font-semibold text-brand-brown-muted border border-dashed border-brand-brown/25">
                Add whatsappNumber in src/config/site.ts
              </span>
            )}
          </div>
        </div>

        {/* Instagram Card */}
        <div className="flex flex-col justify-between rounded-3xl bg-surface-card p-6 border border-brand-subtle shadow-retail-sm">
          <div>
            <div className="flex items-center justify-between">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-sky-soft text-brand-sky-deep border border-brand-sky/40">
                <Instagram className="h-5 w-5" aria-hidden="true" />
              </span>
              {contact.instagramIsPlaceholder && (
                <span className="rounded-full bg-surface-warm px-2.5 py-1 text-[11px] font-semibold text-brand-brown-muted">
                  Placeholder
                </span>
              )}
            </div>
            <h2 className="mt-4 font-display text-xl font-bold text-brand-brown-deep">
              Follow on Instagram
            </h2>
            <p className="mt-1 text-sm text-brand-brown-muted">
              See new arrivals as they hit the shelves, window displays, and seasonal gift previews.
            </p>
            <p className="mt-3 font-semibold text-brand-brown-deep">
              {contact.instagramHandle}
            </p>
          </div>

          <div className="mt-5">
            {contact.instagramUrl ? (
              <a
                href={contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-surface-warm px-5 py-3 text-sm font-semibold text-brand-brown-deep border border-brand-strong hover:bg-brand-yellow transition-colors"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
                <span>Visit {contact.instagramHandle}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : (
              <span className="inline-flex w-full items-center justify-center rounded-full bg-surface-warm px-5 py-3 text-xs font-semibold text-brand-brown-muted border border-dashed border-brand-brown/25">
                Add instagramUrl in src/config/site.ts
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
