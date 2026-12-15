import React from 'react';
import { GoalCategory } from '../../types/momentum';

interface CategoryStickerProps {
  className?: string;
}

export const CareerSticker: React.FC<CategoryStickerProps> = ({
  className = 'h-[52px] w-[52px]',
}) => (
  <svg
    viewBox="0 0 56 56"
    className={`shrink-0 drop-shadow-[2px_2px_0px_rgba(24,24,27,0.45)] ${className}`.trim()}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    {/* White die-cut backing */}
    <rect
      x="8"
      y="10"
      width="40"
      height="30"
      rx="6"
      fill="#FFFFFF"
      stroke="#FFFFFF"
      strokeWidth="6"
    />
    <rect
      x="18"
      y="40"
      width="20"
      height="7"
      rx="2"
      fill="#FFFFFF"
      stroke="#FFFFFF"
      strokeWidth="5"
    />
    {/* Monitor frame */}
    <rect
      x="8"
      y="10"
      width="40"
      height="30"
      rx="6"
      fill="#7DD3FC"
      stroke="#18181B"
      strokeWidth="2.6"
    />
    {/* Screen */}
    <rect
      x="13"
      y="15"
      width="30"
      height="19"
      rx="3"
      fill="#FFFFFF"
      stroke="#18181B"
      strokeWidth="2.2"
    />
    {/* Smiling face */}
    <circle cx="22" cy="23" r="2" fill="#18181B" />
    <circle cx="34" cy="23" r="2" fill="#18181B" />
    <path
      d="M23 28 Q28 32 33 28"
      stroke="#18181B"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    {/* Stand */}
    <rect
      x="23"
      y="40"
      width="10"
      height="4"
      fill="#FDE047"
      stroke="#18181B"
      strokeWidth="2.2"
    />
    <rect
      x="17"
      y="44"
      width="22"
      height="4"
      rx="2"
      fill="#34D399"
      stroke="#18181B"
      strokeWidth="2.2"
    />
    {/* Spark stars */}
    <path
      d="M46 6 L47.5 9.5 L51 11 L47.5 12.5 L46 16 L44.5 12.5 L41 11 L44.5 9.5 Z"
      fill="#FDE047"
      stroke="#18181B"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <circle cx="9" cy="7" r="2.2" fill="#F472B6" stroke="#18181B" strokeWidth="1.5" />
  </svg>
);

export const HealthSticker: React.FC<CategoryStickerProps> = ({
  className = 'h-[52px] w-[52px]',
}) => (
  <svg
    viewBox="0 0 56 56"
    className={`shrink-0 drop-shadow-[2px_2px_0px_rgba(24,24,27,0.45)] ${className}`.trim()}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    {/* White die-cut backing */}
    <path
      d="M11 33 L16 20 L25 22 L33 15 L44 29 C46 31 46 35 44 37 H12 C10 37 10 35 11 33 Z"
      fill="#FFFFFF"
      stroke="#FFFFFF"
      strokeWidth="6"
      strokeLinejoin="round"
    />
    {/* Speed lines */}
    <line x1="4" y1="26" x2="11" y2="26" stroke="#18181B" strokeWidth="2.2" strokeLinecap="round" />
    <line x1="6" y1="32" x2="10" y2="32" stroke="#18181B" strokeWidth="2.2" strokeLinecap="round" />
    {/* Sneaker body */}
    <path
      d="M12 34 L16 20 L25 22 L33 16 L44 29 C46 31 46 35 44 37 H12 C10 37 10 35 12 34 Z"
      fill="#34D399"
      stroke="#18181B"
      strokeWidth="2.6"
      strokeLinejoin="round"
    />
    {/* Sole */}
    <rect
      x="11"
      y="35"
      width="34"
      height="5"
      rx="2.5"
      fill="#FFFFFF"
      stroke="#18181B"
      strokeWidth="2.2"
    />
    {/* Wing */}
    <path
      d="M22 22 C18 14 25 9 31 13 C28 16 27 19 27 22 Z"
      fill="#FDE047"
      stroke="#18181B"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    {/* Laces */}
    <line x1="29" y1="22" x2="33" y2="25" stroke="#18181B" strokeWidth="2" strokeLinecap="round" />
    <line x1="33" y1="25" x2="37" y2="28" stroke="#18181B" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const LearningSticker: React.FC<CategoryStickerProps> = ({
  className = 'h-[52px] w-[52px]',
}) => (
  <svg
    viewBox="0 0 56 56"
    className={`shrink-0 drop-shadow-[2px_2px_0px_rgba(24,24,27,0.45)] ${className}`.trim()}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    {/* White die-cut backing */}
    <rect x="9" y="25" width="38" height="22" rx="4" fill="#FFFFFF" stroke="#FFFFFF" strokeWidth="6" />
    <circle cx="28" cy="14" r="8" fill="#FFFFFF" stroke="#FFFFFF" strokeWidth="6" />
    {/* Bottom notebook */}
    <rect
      x="9"
      y="36"
      width="38"
      height="10"
      rx="3"
      fill="#7DD3FC"
      stroke="#18181B"
      strokeWidth="2.4"
    />
    {/* Middle notebook */}
    <rect
      x="11"
      y="27"
      width="34"
      height="9"
      rx="3"
      fill="#F472B6"
      stroke="#18181B"
      strokeWidth="2.4"
    />
    {/* Glowing lightbulb */}
    <path
      d="M28 6 C23 6 20 10 20 14 C20 17 22 19 24 21 V24 H32 V21 C34 19 36 17 36 14 C36 10 33 6 28 6 Z"
      fill="#FDE047"
      stroke="#18181B"
      strokeWidth="2.4"
      strokeLinejoin="round"
    />
    <rect x="24" y="24" width="8" height="3" rx="1" fill="#34D399" stroke="#18181B" strokeWidth="2" />
    {/* Light rays */}
    <line x1="14" y1="13" x2="17" y2="14" stroke="#18181B" strokeWidth="2" strokeLinecap="round" />
    <line x1="42" y1="13" x2="39" y2="14" stroke="#18181B" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const FinanceSticker: React.FC<CategoryStickerProps> = ({
  className = 'h-[52px] w-[52px]',
}) => (
  <svg
    viewBox="0 0 56 56"
    className={`shrink-0 drop-shadow-[2px_2px_0px_rgba(24,24,27,0.45)] ${className}`.trim()}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    {/* White die-cut backing */}
    <rect x="10" y="18" width="32" height="28" rx="6" fill="#FFFFFF" stroke="#FFFFFF" strokeWidth="6" />
    {/* Coin stack + flag on right */}
    <line x1="44" y1="10" x2="44" y2="27" stroke="#18181B" strokeWidth="2.4" strokeLinecap="round" />
    <polygon
      points="44,10 53,13.5 44,17"
      fill="#F472B6"
      stroke="#18181B"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <ellipse cx="43" cy="39" rx="7" ry="4" fill="#FDE047" stroke="#18181B" strokeWidth="2.2" />
    <ellipse cx="43" cy="33" rx="7" ry="4" fill="#FDE047" stroke="#18181B" strokeWidth="2.2" />
    <ellipse cx="43" cy="27" rx="7" ry="4" fill="#FDE047" stroke="#18181B" strokeWidth="2.2" />

    {/* Smiley Vault */}
    <rect
      x="9"
      y="18"
      width="30"
      height="28"
      rx="6"
      fill="#34D399"
      stroke="#18181B"
      strokeWidth="2.6"
    />
    <rect
      x="14"
      y="23"
      width="20"
      height="18"
      rx="3"
      fill="#FFFFFF"
      stroke="#18181B"
      strokeWidth="2"
    />
    {/* Vault dial + smile */}
    <circle cx="20" cy="30" r="1.8" fill="#18181B" />
    <circle cx="28" cy="30" r="1.8" fill="#18181B" />
    <path
      d="M20 35 Q24 38 28 35"
      stroke="#18181B"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

export const CategorySticker: React.FC<{
  category: GoalCategory;
  className?: string;
}> = ({ category, className }) => {
  switch (category) {
    case 'Career':
      return <CareerSticker className={className} />;
    case 'Health':
      return <HealthSticker className={className} />;
    case 'Finance':
      return <FinanceSticker className={className} />;
    case 'Learning':
    case 'Creative':
    default:
      return <LearningSticker className={className} />;
  }
};

