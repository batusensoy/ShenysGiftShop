import React from 'react';

interface ScallopedAwningProps {
  /** Colour matching the real storefront awning or brand yellow */
  color?: 'sky' | 'yellow' | 'warm';
  /** Height of the scalloped trim in pixels */
  height?: number;
  className?: string;
}

const COLOR_MAP: Record<NonNullable<ScallopedAwningProps['color']>, string> = {
  sky: 'var(--brand-sky)',
  yellow: 'var(--brand-yellow)',
  warm: 'var(--surface-warm)',
};

/**
 * Architectural scalloped trim inspired directly by the real sky-blue
 * scalloped awning above Sheny's Gift Shop's physical storefront.
 */
export function ScallopedAwning({
  color = 'sky',
  height = 18,
  className = '',
}: ScallopedAwningProps) {
  const fill = COLOR_MAP[color];
  // Seamless repeating semicircle pattern using inline SVG pattern
  const patternId = `scallop-${color}-${height}`;

  return (
    <div
      aria-hidden="true"
      className={`w-full overflow-hidden leading-none select-none ${className}`}
      style={{ height }}
    >
      <svg
        width="100%"
        height={height}
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id={patternId}
            x="0"
            y="0"
            width={height * 2}
            height={height}
            patternUnits="userSpaceOnUse"
          >
            <path
              d={`M 0 0 L ${height * 2} 0 L ${height * 2} ${height * 0.2} A ${height} ${height * 0.8} 0 0 1 0 ${height * 0.2} Z`}
              fill={fill}
            />
          </pattern>
        </defs>
        <rect width="100%" height={height} fill={`url(#${patternId})`} />
      </svg>
    </div>
  );
}
