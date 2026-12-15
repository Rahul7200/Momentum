import React from 'react';

interface StickerProps {
  className?: string;
}

export const FlameSticker: React.FC<StickerProps> = ({ className = 'h-6 w-6' }) => (
  <svg
    viewBox="0 0 40 40"
    className={`shrink-0 drop-shadow-[1px_2px_0px_rgba(24,24,27,0.45)] ${className}`.trim()}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    {/* White die-cut outer border */}
    <path
      d="M21 5 C21 5 31 13 31 23 C31 29.5 26 35 20 35 C14 35 9 29.5 9 23 C9 17.5 13 13 15 11 C15 15 17 16 17 16 C17 11 21 5 21 5 Z"
      fill="#FFFFFF"
      stroke="#FFFFFF"
      strokeWidth="5"
      strokeLinejoin="round"
    />
    {/* Inner flame */}
    <path
      d="M21 5 C21 5 31 13 31 23 C31 29.5 26 35 20 35 C14 35 9 29.5 9 23 C9 17.5 13 13 15 11 C15 15 17 16 17 16 C17 11 21 5 21 5 Z"
      fill="#FB7185"
      stroke="#18181B"
      strokeWidth="2.4"
      strokeLinejoin="round"
    />
    <path
      d="M20 19 C20 19 24.5 22.5 24.5 27 C24.5 30 22.5 32 20 32 C17.5 32 15.5 30 15.5 27 C15.5 23.5 20 19 20 19 Z"
      fill="#FDE047"
      stroke="#18181B"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
  </svg>
);

export const LightningSticker: React.FC<StickerProps> = ({ className = 'h-6 w-6' }) => (
  <svg
    viewBox="0 0 40 40"
    className={`shrink-0 drop-shadow-[1px_2px_0px_rgba(24,24,27,0.45)] ${className}`.trim()}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path
      d="M22 4 L9 22 H19 L17 36 L31 18 H21 L22 4 Z"
      fill="#FFFFFF"
      stroke="#FFFFFF"
      strokeWidth="5"
      strokeLinejoin="round"
    />
    <path
      d="M22 4 L9 22 H19 L17 36 L31 18 H21 L22 4 Z"
      fill="#FDE047"
      stroke="#18181B"
      strokeWidth="2.4"
      strokeLinejoin="round"
    />
  </svg>
);

export const StarBurstSticker: React.FC<StickerProps> = ({ className = 'h-6 w-6' }) => (
  <svg
    viewBox="0 0 40 40"
    className={`shrink-0 drop-shadow-[1px_2px_0px_rgba(24,24,27,0.45)] ${className}`.trim()}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path
      d="M20 4 L23.5 14 L34 11 L27 20 L35 28 L24 27 L20 36 L16 27 L5 28 L13 20 L6 11 L16.5 14 Z"
      fill="#FFFFFF"
      stroke="#FFFFFF"
      strokeWidth="5"
      strokeLinejoin="round"
    />
    <path
      d="M20 4 L23.5 14 L34 11 L27 20 L35 28 L24 27 L20 36 L16 27 L5 28 L13 20 L6 11 L16.5 14 Z"
      fill="#7DD3FC"
      stroke="#18181B"
      strokeWidth="2.3"
      strokeLinejoin="round"
    />
  </svg>
);

export const TrophySticker: React.FC<StickerProps> = ({ className = 'h-7 w-7' }) => (
  <svg
    viewBox="0 0 44 44"
    className={`shrink-0 drop-shadow-[1px_2px_0px_rgba(24,24,27,0.45)] ${className}`.trim()}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-label="100% Completed Trophy"
  >
    {/* White die-cut backing */}
    <path
      d="M13 8 H31 V19 C31 24 27 28 22 28 C17 28 13 24 13 19 V8 Z M13 11 H8 C8 17 10 20 13 20 M31 11 H36 C36 17 34 20 31 20 M22 28 V34 M15 34 H29"
      stroke="#FFFFFF"
      strokeWidth="6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M13 11 H8 C8 17 10 20 13 20 M31 11 H36 C36 17 34 20 31 20"
      stroke="#18181B"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
    <path
      d="M13 8 H31 V19 C31 24 27 28 22 28 C17 28 13 24 13 19 V8 Z"
      fill="#FDE047"
      stroke="#18181B"
      strokeWidth="2.4"
      strokeLinejoin="round"
    />
    <line x1="22" y1="28" x2="22" y2="34" stroke="#18181B" strokeWidth="2.6" />
    <rect
      x="14"
      y="33"
      width="16"
      height="5"
      rx="2"
      fill="#34D399"
      stroke="#18181B"
      strokeWidth="2.2"
    />
  </svg>
);

export const PaperclipSticker: React.FC<StickerProps> = ({ className = 'h-7 w-7' }) => (
  <svg
    viewBox="0 0 36 36"
    className={`shrink-0 drop-shadow-[1px_2px_0px_rgba(24,24,27,0.45)] ${className}`.trim()}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path
      d="M23 11 V24 C23 27.5 20.5 30 17 30 C13.5 30 11 27.5 11 24 V10 C11 7 13.2 5 16 5 C18.8 5 21 7 21 10 V22 C21 23.8 19.8 25 18 25 C16.2 25 15 23.8 15 22 V12"
      stroke="#FFFFFF"
      strokeWidth="6"
      strokeLinecap="round"
    />
    <path
      d="M23 11 V24 C23 27.5 20.5 30 17 30 C13.5 30 11 27.5 11 24 V10 C11 7 13.2 5 16 5 C18.8 5 21 7 21 10 V22 C21 23.8 19.8 25 18 25 C16.2 25 15 23.8 15 22 V12"
      stroke="#18181B"
      strokeWidth="2.6"
      strokeLinecap="round"
    />
  </svg>
);

export const DoodleArrow: React.FC<StickerProps> = ({ className = 'h-8 w-14' }) => (
  <svg
    viewBox="0 0 64 32"
    className={`shrink-0 ${className}`.trim()}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path
      d="M4 22 Q24 6 54 16"
      stroke="var(--ink)"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeDasharray="4 3"
    />
    <path
      d="M47 10 L56 16 L46 21"
      stroke="var(--ink)"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const CompletedStamp: React.FC<{ className?: string }> = ({ className = '' }) => (
  <span
    className={`inline-flex items-center rounded-md border-[2.5px] border-[#18181B] bg-[#34D399] px-2.5 py-0.5 font-display text-[11px] font-bold tracking-wider text-[#18181B] shadow-[2px_2px_0px_#18181B] -rotate-6 select-none ${className}`.trim()}
  >
    ★ COMPLETED ★
  </span>
);

