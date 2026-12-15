import React from 'react';
import { StickerAccent } from '../../types/momentum';

interface BatteryBarProps {
  value: number;
  segments?: number;
  accent?: StickerAccent;
  label?: string;
  showPercent?: boolean;
  size?: 'sm' | 'md';
  className?: string;
}

const CELL_COLORS: Record<StickerAccent, string> = {
  white: 'bg-[var(--ink)]',
  yellow: 'bg-[var(--sticker-yellow)]',
  mint: 'bg-[var(--sticker-mint)]',
  sky: 'bg-[var(--sticker-sky)]',
  pink: 'bg-[var(--sticker-pink)]',
  lavender: 'bg-[var(--sticker-lavender)]',
  coral: 'bg-[var(--sticker-coral)]',
};

export const BatteryBar: React.FC<BatteryBarProps> = ({
  value,
  segments = 10,
  accent = 'mint',
  label,
  showPercent = true,
  size = 'md',
  className = '',
}) => {
  const clamped = Math.max(0, Math.min(100, Math.round(value)));
  const filledCount = Math.round((clamped / 100) * segments);
  const heightClass = size === 'sm' ? 'h-4' : 'h-6';

  return (
    <div className={`w-full ${className}`.trim()}>
      {(label || showPercent) && (
        <div className="mb-1.5 flex items-center justify-between text-xs font-semibold">
          {label ? <span className="truncate">{label}</span> : <span />}
          {showPercent && <span className="font-mono-num font-bold">{clamped}%</span>}
        </div>
      )}

      <div className="flex items-center">
        <div
          className={`flex flex-1 items-center gap-1 rounded-lg border-2 border-[var(--ink)] bg-[var(--bg-card)] p-1 ${heightClass}`}
          role="progressbar"
          aria-valuenow={clamped}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          {Array.from({ length: segments }).map((_, index) => {
            const isFilled = index < filledCount;
            return (
              <div
                key={index}
                className={`h-full flex-1 rounded-[3px] transition-colors duration-200 ${
                  isFilled
                    ? `${CELL_COLORS[accent]} border border-[var(--ink)]`
                    : 'bg-[var(--bg-muted)] opacity-60'
                }`}
              />
            );
          })}
        </div>
        {/* Battery terminal nub */}
        <div className="h-3 w-1.5 rounded-r-sm border-2 border-l-0 border-[var(--ink)] bg-[var(--ink)]" />
      </div>
    </div>
  );
};

