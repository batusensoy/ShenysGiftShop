import React from 'react';
import Image from 'next/image';
import { withBasePath } from '@/config/site';
import type { ImageBackdrop, PlaceholderMotif, Product } from '@/data/products';

const BACKDROP_STYLES: Record<ImageBackdrop, string> = {
  warm: 'bg-[#F7EFE0]',
  white: 'bg-[#FFFFFF]',
  yellow: 'bg-[#FFFEC8]',
  sky: 'bg-[#E9F7FF]',
};

/**
 * Refined minimal editorial line art displayed ONLY while a product uses a
 * photography placeholder slot. Replaced automatically as soon as `product.image`
 * points to a real photograph in /public/images/products/.
 */
function PlaceholderIllustration({ motif }: { motif?: PlaceholderMotif }) {
  const stroke = '#563116';
  const fillAccent = '#FFFD74';
  const skyAccent = '#68CEFE';

  switch (motif) {
    case 'vase':
      return (
        <svg viewBox="0 0 120 120" className="h-24 w-24" fill="none" aria-hidden="true">
          <path d="M60 36V20M60 28C54 22 48 24 46 28M60 24C66 18 72 20 74 24" stroke={stroke} strokeWidth="2.4" strokeLinecap="round" />
          <path d="M47 38H73L70 50C79 58 82 72 76 86C72 95 66 98 60 98C54 98 48 95 44 86C38 72 41 58 50 50L47 38Z" fill={fillAccent} stroke={stroke} strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M44 72H76" stroke={stroke} strokeWidth="2" strokeDasharray="3 4" strokeLinecap="round" />
        </svg>
      );
    case 'candle':
      return (
        <svg viewBox="0 0 120 120" className="h-24 w-24" fill="none" aria-hidden="true">
          <path d="M60 22C65 29 65 35 60 38C55 35 55 29 60 22Z" fill={fillAccent} stroke={stroke} strokeWidth="2.2" />
          <rect x="53" y="42" width="14" height="34" rx="3" fill="#FFFFFF" stroke={stroke} strokeWidth="2.4" />
          <path d="M40 76H80L75 88H45L40 76Z" fill={skyAccent} stroke={stroke} strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M46 96H74" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
          <path d="M60 88V96" stroke={stroke} strokeWidth="2.5" />
        </svg>
      );
    case 'giftbox':
      return (
        <svg viewBox="0 0 120 120" className="h-24 w-24" fill="none" aria-hidden="true">
          <rect x="30" y="52" width="60" height="44" rx="6" fill={fillAccent} stroke={stroke} strokeWidth="2.5" />
          <rect x="25" y="40" width="70" height="14" rx="4" fill="#FFFFFF" stroke={stroke} strokeWidth="2.5" />
          <path d="M60 40V96" stroke={stroke} strokeWidth="2.5" />
          <path d="M60 40C52 38 44 33 46 27C48 22 56 26 60 40ZM60 40C68 38 76 33 74 27C72 22 64 26 60 40Z" fill={skyAccent} stroke={stroke} strokeWidth="2.3" strokeLinejoin="round" />
        </svg>
      );
    case 'pouch':
      return (
        <svg viewBox="0 0 120 120" className="h-24 w-24" fill="none" aria-hidden="true">
          <path d="M28 46H92L96 86C96 90 92 94 88 94H32C28 94 24 90 24 86L28 46Z" fill={fillAccent} stroke={stroke} strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M26 46H94" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="88" cy="46" r="5" fill={skyAccent} stroke={stroke} strokeWidth="2.2" />
          <path d="M40 66H80M46 77H74" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'notebook':
      return (
        <svg viewBox="0 0 120 120" className="h-24 w-24" fill="none" aria-hidden="true">
          <rect x="34" y="24" width="54" height="72" rx="6" fill={fillAccent} stroke={stroke} strokeWidth="2.5" />
          <path d="M45 24V96" stroke={stroke} strokeWidth="2.5" />
          <rect x="54" y="40" width="24" height="16" rx="3" fill="#FFFFFF" stroke={stroke} strokeWidth="2.2" />
          <path d="M78 24V96" stroke={skyAccent} strokeWidth="3.5" />
        </svg>
      );
    case 'cards':
      return (
        <svg viewBox="0 0 120 120" className="h-24 w-24" fill="none" aria-hidden="true">
          <rect x="26" y="42" width="60" height="44" rx="5" fill={skyAccent} stroke={stroke} strokeWidth="2.4" />
          <rect x="34" y="34" width="60" height="44" rx="5" fill="#FFFFFF" stroke={stroke} strokeWidth="2.4" />
          <path d="M35 36L64 58L93 36" stroke={stroke} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="64" cy="57" r="4.5" fill={fillAccent} stroke={stroke} strokeWidth="2" />
        </svg>
      );
    case 'mug':
      return (
        <svg viewBox="0 0 120 120" className="h-24 w-24" fill="none" aria-hidden="true">
          <path d="M32 42H78V76C78 86 70 94 60 94H50C40 94 32 86 32 76V42Z" fill={fillAccent} stroke={stroke} strokeWidth="2.5" />
          <path d="M78 50H86C92 50 96 55 96 61C96 67 92 72 86 72H78" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
          <path d="M46 32C46 27 50 27 50 22M60 32C60 27 64 27 64 22" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="55" cy="67" r="6" fill={skyAccent} stroke={stroke} strokeWidth="2" />
        </svg>
      );
    case 'plate':
      return (
        <svg viewBox="0 0 120 120" className="h-24 w-24" fill="none" aria-hidden="true">
          <circle cx="60" cy="60" r="34" fill="#FFFFFF" stroke={stroke} strokeWidth="2.5" />
          <circle cx="60" cy="60" r="22" fill={fillAccent} stroke={stroke} strokeWidth="2.2" strokeDasharray="5 4" />
          <circle cx="60" cy="60" r="6" fill={skyAccent} stroke={stroke} strokeWidth="2" />
        </svg>
      );
    case 'puzzle':
      return (
        <svg viewBox="0 0 120 120" className="h-24 w-24" fill="none" aria-hidden="true">
          <path d="M34 34H54C54 28 66 28 66 34H86V54C92 54 92 66 86 66V86H66C66 80 54 80 54 86H34V66C40 66 40 54 34 54V34Z" fill={skyAccent} stroke={stroke} strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="60" cy="60" r="8" fill={fillAccent} stroke={stroke} strokeWidth="2.2" />
        </svg>
      );
    case 'plush':
      return (
        <svg viewBox="0 0 120 120" className="h-24 w-24" fill="none" aria-hidden="true">
          <circle cx="42" cy="38" r="10" fill={fillAccent} stroke={stroke} strokeWidth="2.4" />
          <circle cx="78" cy="38" r="10" fill={fillAccent} stroke={stroke} strokeWidth="2.4" />
          <circle cx="60" cy="60" r="26" fill={fillAccent} stroke={stroke} strokeWidth="2.5" />
          <circle cx="51" cy="56" r="2.8" fill={stroke} />
          <circle cx="69" cy="56" r="2.8" fill={stroke} />
          <path d="M55 66C58 69 62 69 65 66" stroke={stroke} strokeWidth="2.3" strokeLinecap="round" />
        </svg>
      );
    case 'ornament':
      return (
        <svg viewBox="0 0 120 120" className="h-24 w-24" fill="none" aria-hidden="true">
          <path d="M60 20V32" stroke={stroke} strokeWidth="2.4" strokeLinecap="round" />
          <rect x="52" y="32" width="16" height="8" rx="2" fill={skyAccent} stroke={stroke} strokeWidth="2.2" />
          <circle cx="60" cy="67" r="27" fill={fillAccent} stroke={stroke} strokeWidth="2.5" />
          <path d="M36 67C46 60 74 74 84 67" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'wreath':
      return (
        <svg viewBox="0 0 120 120" className="h-24 w-24" fill="none" aria-hidden="true">
          <circle cx="60" cy="62" r="30" stroke={stroke} strokeWidth="2.5" fill={fillAccent} />
          <circle cx="60" cy="62" r="16" stroke={stroke} strokeWidth="2.5" fill="#FFFDF7" />
          <circle cx="60" cy="32" r="5" fill={skyAccent} stroke={stroke} strokeWidth="2" />
          <circle cx="84" cy="48" r="4" fill={skyAccent} stroke={stroke} strokeWidth="2" />
          <circle cx="36" cy="76" r="4" fill={skyAccent} stroke={stroke} strokeWidth="2" />
        </svg>
      );
    case 'tote':
      return (
        <svg viewBox="0 0 120 120" className="h-24 w-24" fill="none" aria-hidden="true">
          <path d="M46 44V34C46 26 74 26 74 34V44" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
          <path d="M30 44H90L86 94H34L30 44Z" fill={fillAccent} stroke={stroke} strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="60" cy="68" r="9" fill={skyAccent} stroke={stroke} strokeWidth="2.2" />
        </svg>
      );
    case 'bottle':
    default:
      return (
        <svg viewBox="0 0 120 120" className="h-24 w-24" fill="none" aria-hidden="true">
          <rect x="50" y="22" width="20" height="12" rx="3" fill={skyAccent} stroke={stroke} strokeWidth="2.4" />
          <path d="M44 44C44 38 48 34 54 34H66C72 34 76 38 76 44V90C76 94 73 96 69 96H51C47 96 44 94 44 90V44Z" fill={fillAccent} stroke={stroke} strokeWidth="2.5" />
          <path d="M44 62H76" stroke={stroke} strokeWidth="2.2" />
        </svg>
      );
  }
}

interface ProductImageProps {
  product: Product;
  sizes?: string;
  priority?: boolean;
  className?: string;
  /** Shows a subtle "Photo slot" indicator only on placeholder plates */
  showPlaceholderBadge?: boolean;
}

/**
 * Consistent 4:5 gallery container engineered to handle varied real-world
 * product photographs cleanly without stretching or unintended cropping.
 */
export function ProductImage({
  product,
  sizes = '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw',
  priority = false,
  className = '',
  showPlaceholderBadge = true,
}: ProductImageProps) {
  const backdropClass = BACKDROP_STYLES[product.imageBackdrop ?? 'warm'];
  const hasRealImage = Boolean(product.image && product.image.trim().length > 0);
  const fit = product.imageFit ?? 'cover';

  return (
    <div
      className={`relative aspect-[4/5] w-full overflow-hidden ${backdropClass} ${className}`}
    >
      {hasRealImage ? (
        <div
          className={`relative h-full w-full ${
            fit === 'contain' ? 'p-5 sm:p-6' : ''
          }`}
        >
          <Image
            src={withBasePath(product.image)}
            alt={product.imageAlt || product.name}
            fill
            sizes={sizes}
            priority={priority}
            style={{ objectPosition: product.imagePosition ?? 'center' }}
            className={`${
              fit === 'contain' ? 'object-contain' : 'object-cover'
            } transition-transform duration-500 ease-out group-hover:scale-[1.03]`}
          />
        </div>
      ) : (
        <div className="relative flex h-full w-full flex-col items-center justify-center p-6 studio-grid-bg">
          <div className="flex h-36 w-36 items-center justify-center rounded-3xl bg-surface-canvas/85 border border-brand-subtle shadow-retail-sm transition-transform duration-300 ease-out group-hover:-translate-y-1">
            <PlaceholderIllustration motif={product.placeholderMotif} />
          </div>
          {showPlaceholderBadge && (
            <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-surface-canvas/90 border border-brand-subtle px-3 py-1 text-[11px] font-semibold tracking-wide text-brand-brown-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-sky" aria-hidden="true" />
              Photo slot · Ready for your image
            </span>
          )}
        </div>
      )}
    </div>
  );
}
