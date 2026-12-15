import React from 'react';
import { StickerAccent } from '../../types/momentum';

interface StickerCardProps {
  children: React.ReactNode;
  accent?: StickerAccent;
  interactive?: boolean;
  tilt?: 'none' | 'left' | 'right';
  className?: string;
  onClick?: () => void;
}

const ACCENT_STYLES: Record<StickerAccent, string> = {
  white: '',
  yellow: 'bg-[var(--sticker-yellow)] text-[#18181B]',
  mint: 'bg-[var(--sticker-mint)] text-[#18181B]',
  sky: 'bg-[var(--sticker-sky)] text-[#18181B]',
  pink: 'bg-[var(--sticker-pink)] text-[#18181B]',
  lavender: 'bg-[var(--sticker-lavender)] text-[#18181B]',
  coral: 'bg-[var(--sticker-coral)] text-[#18181B]',
};

const TILT_STYLES: Record<'none' | 'left' | 'right', string> = {
  none: '',
  left: '-rotate-[0.6deg]',
  right: 'rotate-[0.6deg]',
};

export const StickerCard: React.FC<StickerCardProps> = ({
  children,
  accent = 'white',
  interactive = false,
  tilt = 'none',
  className = '',
  onClick,
}) => {
  const accentClass = ACCENT_STYLES[accent];
  const tiltClass = TILT_STYLES[tilt];
  const interactiveClass = interactive || onClick ? 'sticker-card-interactive cursor-pointer' : '';

  return (
    <div
      onClick={onClick}
      className={`sticker-card p-5 ${accentClass} ${tiltClass} ${interactiveClass} ${className}`.trim()}
    >
      {children}
    </div>
  );
};

