import React, { useId } from 'react'

/**
 * Custom crisp SVG playing-card suit symbols in pure white.
 * No font-dependent Unicode glyphs, ranks, or extra labels.
 */
export function SuitIcon({ suit, className = 'w-5 h-5' }) {
  if (suit === 'spade') {
    return (
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 24 24"
        fill="currentColor"
        className={className}
      >
        <path d="M12 2.2C9.2 5.9 4.2 9.4 4.2 13.7c0 2.6 2 4.5 4.4 4.5 1.3 0 2.3-.5 2.9-1.3-.1 1.7-.7 3.1-2 4.4h5c-1.3-1.3-1.9-2.7-2-4.4.6.8 1.6 1.3 2.9 1.3 2.4 0 4.4-1.9 4.4-4.5C19.8 9.4 14.8 5.9 12 2.2Z" />
      </svg>
    )
  }

  if (suit === 'club') {
    return (
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 24 24"
        fill="currentColor"
        className={className}
      >
        <path d="M12 2.5a3.7 3.7 0 0 0-3.7 3.7c0 1.2.6 2.3 1.5 3a3.85 3.85 0 0 0-5.6 3.4c0 2.1 1.7 3.8 3.8 3.8 1.3 0 2.4-.6 3.1-1.6-.1 2.2-.7 4-2.1 5.7h6c-1.4-1.7-2-3.5-2.1-5.7.7 1 1.8 1.6 3.1 1.6 2.1 0 3.8-1.7 3.8-3.8a3.85 3.85 0 0 0-5.6-3.4c.9-.7 1.5-1.8 1.5-3A3.7 3.7 0 0 0 12 2.5Z" />
      </svg>
    )
  }

  if (suit === 'heart') {
    return (
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 24 24"
        fill="currentColor"
        className={className}
      >
        <path d="M12 20.6S3.6 15.1 3.6 9.1c0-2.7 2-4.7 4.5-4.7 1.6 0 3 .8 3.9 2.1.9-1.3 2.3-2.1 3.9-2.1 2.5 0 4.5 2 4.5 4.7 0 6-8.4 11.5-8.4 11.5Z" />
      </svg>
    )
  }

  // Diamond
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M12 2.2 19.6 12 12 21.8 4.4 12 12 2.2Z" />
    </svg>
  )
}

/**
 * Symmetrical geometric playing-card back lattice unique to each suit.
 */
function SuitBackPattern({ suit }) {
  const uid = useId().replace(/:/g, '')
  const patternId = `card-back-${suit}-${uid}`

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className="pointer-events-none absolute inset-3.5 w-[calc(100%-1.75rem)] h-[calc(100%-1.75rem)] rounded-[10px] opacity-[0.16]"
    >
      <defs>
        {suit === 'spade' && (
          <pattern id={patternId} width="24" height="24" patternUnits="userSpaceOnUse">
            <path
              d="M12 2 L22 12 L12 22 L2 12 Z"
              fill="none"
              stroke="var(--playing-card-pattern)"
              strokeWidth="0.7"
            />
            <path
              d="M12 6.5 C10.3 8.9 7.8 10.9 7.8 13.1 C7.8 14.5 8.9 15.6 10.2 15.6 C10.9 15.6 11.5 15.3 11.8 14.8 L11 17.5 H13 L12.2 14.8 C12.5 15.3 13.1 15.6 13.8 15.6 C15.1 15.6 16.2 14.5 16.2 13.1 C16.2 10.9 13.7 8.9 12 6.5 Z"
              fill="none"
              stroke="var(--playing-card-pattern)"
              strokeWidth="0.7"
            />
          </pattern>
        )}

        {suit === 'club' && (
          <pattern id={patternId} width="24" height="24" patternUnits="userSpaceOnUse">
            <circle cx="12" cy="12" r="9.5" fill="none" stroke="var(--playing-card-pattern)" strokeWidth="0.65" />
            <circle cx="12" cy="8.5" r="2.1" fill="none" stroke="var(--playing-card-pattern)" strokeWidth="0.7" />
            <circle cx="9.2" cy="13" r="2.1" fill="none" stroke="var(--playing-card-pattern)" strokeWidth="0.7" />
            <circle cx="14.8" cy="13" r="2.1" fill="none" stroke="var(--playing-card-pattern)" strokeWidth="0.7" />
            <path d="M11 16.8 H13" stroke="var(--playing-card-pattern)" strokeWidth="0.7" />
          </pattern>
        )}

        {suit === 'heart' && (
          <pattern id={patternId} width="24" height="24" patternUnits="userSpaceOnUse">
            <path
              d="M0 12 Q6 6 12 12 T24 12 M12 0 Q18 6 12 12 T12 24"
              fill="none"
              stroke="var(--playing-card-pattern)"
              strokeWidth="0.65"
            />
            <path
              d="M12 16.2 S8 13.4 8 10.6 C8 9.2 9.1 8.2 10.4 8.2 C11.2 8.2 11.7 8.6 12 9.2 C12.3 8.6 12.8 8.2 13.6 8.2 C14.9 8.2 16 9.2 16 10.6 C16 13.4 12 16.2 12 16.2 Z"
              fill="none"
              stroke="var(--playing-card-pattern)"
              strokeWidth="0.7"
            />
          </pattern>
        )}

        {suit === 'diamond' && (
          <pattern id={patternId} width="22" height="22" patternUnits="userSpaceOnUse">
            <path
              d="M11 1 L21 11 L11 21 L1 11 Z"
              fill="none"
              stroke="var(--playing-card-pattern)"
              strokeWidth="0.65"
            />
            <path
              d="M11 5.5 L16.5 11 L11 16.5 L5.5 11 Z"
              fill="none"
              stroke="var(--playing-card-pattern)"
              strokeWidth="0.7"
            />
            <circle cx="11" cy="11" r="1" fill="var(--playing-card-pattern)" />
          </pattern>
        )}
      </defs>

      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  )
}

/**
 * Identical minimal playing-card front layout across all four cards.
 * Top-left white suit, clean center with existing card text as primary focus,
 * and rotated matching suit in bottom-right.
 */
export function CardFrontContent({ card }) {
  return (
    <div className="relative h-full w-full flex flex-col justify-between p-5 bg-[var(--surface-playing-card)] text-[var(--text-primary)] select-none transition-colors duration-300">
      {/* Top-Left Suit */}
      <div className="flex items-start justify-start">
        <SuitIcon
          suit={card.suit}
          className="w-11 h-11 sm:w-12 sm:h-12 xl:w-[54px] xl:h-[54px] shrink-0 text-[var(--text-primary)]"
        />
      </div>

      {/* Clean Uncluttered Center — Existing Text as Primary Visual Highlight */}
      <div className="my-auto px-2 text-center">
        <h3 className="font-sans font-semibold text-[clamp(1.15rem,1.4vw,1.35rem)] leading-[1.15] tracking-[-0.02em] text-[var(--text-primary)]">
          {card.title}
        </h3>
        {card.subtitle && (
          <p className="mt-3 font-sans text-xs sm:text-[13px] font-normal leading-relaxed text-[var(--text-secondary)]">
            {card.subtitle}
          </p>
        )}
      </div>

      {/* Bottom-Right Rotated Suit */}
      <div className="flex items-end justify-end">
        <SuitIcon
          suit={card.suit}
          className="w-11 h-11 sm:w-12 sm:h-12 xl:w-[54px] xl:h-[54px] shrink-0 text-[var(--text-primary)] rotate-180"
        />
      </div>
    </div>
  )
}

/**
 * Symmetrical playing-card back with delicate inner border, suit-specific
 * geometric lattice, medium-prominence corner suits, and legible central card text.
 */
export function CardBackContent({ card }) {
  return (
    <div className="relative h-full w-full flex flex-col justify-between p-5 bg-[var(--surface-playing-card)] text-[var(--text-primary)] select-none transition-colors duration-300">
      {/* Traditional symmetrical geometric pattern matching card suit */}
      <SuitBackPattern suit={card.suit} />

      {/* Delicate inner decorative border */}
      <div
        aria-hidden="true"
        style={{ borderColor: 'var(--playing-card-inner)' }}
        className="pointer-events-none absolute inset-2.5 rounded-[11px] border"
      />
      <div
        aria-hidden="true"
        style={{ borderColor: 'var(--playing-card-inner-soft)' }}
        className="pointer-events-none absolute inset-3.5 rounded-[8px] border"
      />

      {/* Top-Left Corner Suit */}
      <div className="relative z-10 flex items-start justify-start pl-0.5 pt-0.5">
        <SuitIcon
          suit={card.suit}
          style={{ color: 'var(--playing-card-suit-back)' }}
          className="w-7 h-7 sm:w-8 sm:h-8 shrink-0"
        />
      </div>

      {/* Central Readable Content Panel */}
      <div
        style={{
          backgroundColor: 'var(--playing-card-back-panel)',
          borderColor: 'var(--playing-card-inner)',
        }}
        className="relative z-10 my-auto mx-1.5 rounded-[10px] border px-3.5 py-3.5 text-center"
      >
        <h3 className="font-sans font-semibold text-[16px] sm:text-[17px] leading-[1.18] tracking-[-0.015em] text-[var(--text-primary)]">
          {card.title}
        </h3>
        <p className="mt-2 font-sans text-[12px] sm:text-[12.5px] font-normal leading-relaxed text-[var(--text-subtle)]">
          {card.description}
        </p>
        {card.subtitle && (
          <p
            style={{ borderColor: 'var(--playing-card-inner-soft)' }}
            className="mt-2.5 pt-2.5 border-t font-sans text-[11px] font-normal text-[var(--text-secondary)]"
          >
            {card.subtitle}
          </p>
        )}
      </div>

      {/* Bottom-Right Corner Suit (rotated) */}
      <div className="relative z-10 flex items-end justify-end pr-0.5 pb-0.5">
        <SuitIcon
          suit={card.suit}
          style={{ color: 'var(--playing-card-suit-back)' }}
          className="w-7 h-7 sm:w-8 sm:h-8 shrink-0 rotate-180"
        />
      </div>
    </div>
  )
}
