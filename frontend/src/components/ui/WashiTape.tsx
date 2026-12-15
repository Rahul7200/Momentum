import React from 'react';
import { StickerAccent } from '../../types/momentum';

export type WashiPattern = 'stripes' | 'dots' | 'grid';

interface WashiTapeProps {
  label?: string;
  accent?: StickerAccent;
  pattern?: WashiPattern;
  tiltDeg?: number;
  position?: 'top-center' | 'top-left' | 'top-right' | 'inline';
  className?: string;
}

const TAPE_COLORS: Record<StickerAccent, string> = {
  white: 'bg-[#F3EFE6]',
  yellow: 'bg-[var(--sticker-yellow)]',
  mint: 'bg-[var(--sticker-mint)]',
  sky: 'bg-[var(--sticker-sky)]',
  pink: 'bg-[var(--sticker-pink)]',
  lavender: 'bg-[var(--sticker-lavender)]',
  coral: 'bg-[var(--sticker-coral)]',
};

const POSITION_CLASSES: Record<NonNullable<WashiTapeProps['position']>, string> = {
  'top-center': 'absolute -top-3 left-1/2 -translate-x-1/2 z-10',
  'top-left': 'absolute -top-3 left-5 z-10',
  'top-right': 'absolute -top-3 right-5 z-10',
  inline: 'inline-flex',
};

const PATTERN_BACKGROUNDS: Record<WashiPattern, string> = {
  stripes:
    'repeating-linear-gradient(45deg, rgba(24,24,27,0.08) 0px, rgba(24,24,27,0.08) 4px, transparent 4px, transparent 8px)',
  dots: 'radial-gradient(rgba(24,24,27,0.16) 1.5px, transparent 1.5px)',
  grid: 'linear-gradient(to right, rgba(24,24,27,0.09) 1px, transparent 1px), linear-gradient(to bottom, rgba(24,24,27,0.09) 1px, transparent 1px)',
};

function getDeterministicTilt(seed: string): number {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) % 41;
  }
  // Maps to -2.0deg .. +2.0deg
  return Number(((hash - 20) / 10).toFixed(1));
}

function getDeterministicPattern(seed: string): WashiPattern {
  const patterns: WashiPattern[] = ['stripes', 'dots', 'grid'];
  let sum = 0;
  for (let i = 0; i < seed.length; i++) {
    sum += seed.charCodeAt(i);
  }
  return patterns[sum % patterns.length];
}

export const WashiTape: React.FC<WashiTapeProps> = ({
  label,
  accent = 'yellow',
  pattern,
  tiltDeg,
  position = 'inline',
  className = '',
}) => {
  const seed = `${label ?? 'tape'}-${accent}-${position}`;
  const resolvedPattern = pattern ?? getDeterministicPattern(seed);
  const resolvedTilt = tiltDeg ?? getDeterministicTilt(seed);

  return (
    <div
      style={{
        backgroundImage: PATTERN_BACKGROUNDS[resolvedPattern],
        backgroundSize: resolvedPattern === 'dots' ? '8px 8px' : resolvedPattern === 'grid' ? '8px 8px' : undefined,
        transform: `rotate(${resolvedTilt}deg)`,
      }}
      className={`washi-tape flex items-center justify-center text-[#18181B] font-hand text-sm font-bold tracking-wide select-none ${TAPE_COLORS[accent]} ${POSITION_CLASSES[position]} ${className}`.trim()}
    >
      {label}
    </div>
  );
};
