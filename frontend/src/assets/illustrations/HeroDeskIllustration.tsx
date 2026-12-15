import React from 'react';

interface HeroDeskIllustrationProps {
  className?: string;
}

export const HeroDeskIllustration: React.FC<HeroDeskIllustrationProps> = ({
  className = 'h-[110px] w-[150px]',
}) => (
  <svg
    viewBox="0 0 150 110"
    className={`shrink-0 drop-shadow-[3px_3px_0px_var(--shadow-ink)] ${className}`.trim()}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="Retro desk illustration with smiling monitor, coffee mug, and pencil holder"
  >
    {/* Desk surface */}
    <line
      x1="8"
      y1="96"
      x2="142"
      y2="96"
      stroke="var(--ink)"
      strokeWidth="3"
      strokeLinecap="round"
    />

    {/* Floating sparkles */}
    <path
      d="M22 22 L24 16 L26 22 L32 24 L26 26 L24 32 L22 26 L16 24 Z"
      fill="#FDE047"
      stroke="#18181B"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <path
      d="M126 16 L128 11 L130 16 L135 18 L130 20 L128 25 L126 20 L121 18 Z"
      fill="#F472B6"
      stroke="#18181B"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />

    {/* Pencil Holder (Left) */}
    <g>
      {/* Pencils sticking out */}
      <rect
        x="17"
        y="46"
        width="6"
        height="24"
        rx="1.5"
        transform="rotate(-10 17 46)"
        fill="#FDE047"
        stroke="#18181B"
        strokeWidth="2.2"
      />
      <rect
        x="26"
        y="44"
        width="6"
        height="26"
        rx="1.5"
        transform="rotate(8 26 44)"
        fill="#F472B6"
        stroke="#18181B"
        strokeWidth="2.2"
      />
      {/* Cup */}
      <rect
        x="14"
        y="64"
        width="22"
        height="32"
        rx="4"
        fill="#7DD3FC"
        stroke="#18181B"
        strokeWidth="2.6"
      />
      <line x1="14" y1="73" x2="36" y2="73" stroke="#18181B" strokeWidth="2" />
    </g>

    {/* Smiling Retro Monitor (Center) */}
    <g>
      <rect
        x="43"
        y="24"
        width="64"
        height="50"
        rx="8"
        fill="#FDE047"
        stroke="#18181B"
        strokeWidth="3"
      />
      <rect
        x="50"
        y="31"
        width="50"
        height="34"
        rx="4"
        fill="#FFFFFF"
        stroke="#18181B"
        strokeWidth="2.4"
      />
      {/* Monitor smile */}
      <circle cx="65" cy="45" r="2.6" fill="#18181B" />
      <circle cx="85" cy="45" r="2.6" fill="#18181B" />
      <path
        d="M68 53 Q75 59 82 53"
        stroke="#18181B"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {/* Monitor stand */}
      <rect
        x="67"
        y="74"
        width="16"
        height="12"
        fill="#34D399"
        stroke="#18181B"
        strokeWidth="2.6"
      />
      <rect
        x="57"
        y="86"
        width="36"
        height="10"
        rx="3"
        fill="#FFFFFF"
        stroke="#18181B"
        strokeWidth="2.6"
      />
    </g>

    {/* Steaming Coffee Mug (Right) */}
    <g>
      <path
        d="M114 66 H134 V86 C134 91.5 130 96 124 96 C118 96 114 91.5 114 86 V66 Z"
        fill="#34D399"
        stroke="#18181B"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <path
        d="M134 71 C141 71 141 83 134 83"
        stroke="#18181B"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      {/* Steam */}
      <path
        d="M120 58 Q123 52 120 47 M128 58 Q131 52 128 47"
        stroke="var(--ink)"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </g>
  </svg>
);

