import React from 'react';
import { X } from 'lucide-react';
import { StickerAccent } from '../../types/momentum';

interface TagBadgeProps {
  label: string;
  accent?: StickerAccent;
  icon?: React.ReactNode;
  onRemove?: () => void;
  className?: string;
}

const BADGE_COLORS: Record<StickerAccent, string> = {
  white: 'bg-[var(--bg-card)] text-[var(--ink)]',
  yellow: 'bg-[var(--sticker-yellow)] text-[#18181B]',
  mint: 'bg-[var(--sticker-mint)] text-[#18181B]',
  sky: 'bg-[var(--sticker-sky)] text-[#18181B]',
  pink: 'bg-[var(--sticker-pink)] text-[#18181B]',
  lavender: 'bg-[var(--sticker-lavender)] text-[#18181B]',
  coral: 'bg-[var(--sticker-coral)] text-[#18181B]',
};

export const TagBadge: React.FC<TagBadgeProps> = ({
  label,
  accent = 'lavender',
  icon,
  onRemove,
  className = '',
}) => {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border-2 border-[var(--ink)] px-2.5 py-0.5 text-xs font-bold shadow-[2px_2px_0px_var(--shadow-ink)] ${BADGE_COLORS[accent]} ${className}`.trim()}
    >
      {icon && <span className="flex items-center">{icon}</span>}
      <span>{label}</span>
      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          className="ml-0.5 rounded-full p-0.5 hover:bg-black/10 focus:outline-none"
          aria-label={`Remove ${label}`}
        >
          <X className="h-3 w-3" />
        </button>
      )}
    </span>
  );
};

