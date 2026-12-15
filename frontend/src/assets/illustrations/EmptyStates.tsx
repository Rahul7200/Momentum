import React from 'react';

interface DoodleProps {
  title?: string;
  subtitle?: string;
  className?: string;
}

export const AllCaughtUpDoodle: React.FC<DoodleProps> = ({
  title = 'All caught up!',
  subtitle = 'Zero tasks left here. Grab a coffee or pin a new one.',
  className = '',
}) => (
  <div className={`flex flex-col items-center justify-center py-6 text-center ${className}`.trim()}>
    <svg
      viewBox="0 0 160 110"
      className="mb-3 h-28 w-40 drop-shadow-[3px_3px_0px_var(--shadow-ink)]"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="All caught up coffee cup and checkmark notepad"
    >
      {/* Checkmark Notepad */}
      <rect
        x="22"
        y="18"
        width="62"
        height="74"
        rx="8"
        fill="#FFFFFF"
        stroke="#18181B"
        strokeWidth="3"
      />
      <rect
        x="36"
        y="12"
        width="34"
        height="11"
        rx="4"
        fill="#FDE047"
        stroke="#18181B"
        strokeWidth="2.5"
      />
      <line x1="33" y1="40" x2="73" y2="40" stroke="#E6E2D8" strokeWidth="2.5" />
      <line x1="33" y1="56" x2="73" y2="56" stroke="#E6E2D8" strokeWidth="2.5" />
      <line x1="33" y1="72" x2="62" y2="72" stroke="#E6E2D8" strokeWidth="2.5" />
      {/* Big Mint Checkmark */}
      <circle cx="53" cy="56" r="15" fill="#34D399" stroke="#18181B" strokeWidth="2.5" />
      <path
        d="M46 56 L51 61 L61 50"
        stroke="#18181B"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Smiling Coffee Cup */}
      <path
        d="M95 52 H133 V76 C133 85 126 92 114 92 C102 92 95 85 95 76 V52 Z"
        fill="#7DD3FC"
        stroke="#18181B"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M133 58 C144 58 144 74 133 74"
        stroke="#18181B"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* Coffee cup face */}
      <circle cx="107" cy="67" r="2.2" fill="#18181B" />
      <circle cx="121" cy="67" r="2.2" fill="#18181B" />
      <path
        d="M109 74 Q114 78 119 74"
        stroke="#18181B"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {/* Steam */}
      <path
        d="M106 44 Q109 37 106 31 M116 44 Q119 37 116 31 M125 44 Q128 37 125 31"
        stroke="#18181B"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
    <h4 className="font-display text-lg font-bold">{title}</h4>
    <p className="mt-1 font-hand text-lg text-[var(--ink-muted)]">{subtitle}</p>
  </div>
);

export const BlankRoadmapDoodle: React.FC<DoodleProps> = ({
  title = 'Blank Roadmap',
  subtitle = 'No goals in this view yet. Pin a new North Star or Sprint!',
  className = '',
}) => (
  <div className={`flex flex-col items-center justify-center py-6 text-center ${className}`.trim()}>
    <svg
      viewBox="0 0 160 110"
      className="mb-3 h-28 w-40 drop-shadow-[3px_3px_0px_var(--shadow-ink)]"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Blank roadmap compass and folded map"
    >
      {/* Folded Map */}
      <polygon
        points="20,28 52,18 86,28 118,18 118,84 86,94 52,84 20,94"
        fill="#FFFFFF"
        stroke="#18181B"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <line x1="52" y1="18" x2="52" y2="84" stroke="#18181B" strokeWidth="2" />
      <line x1="86" y1="28" x2="86" y2="94" stroke="#18181B" strokeWidth="2" />
      {/* Dotted trail */}
      <path
        d="M32 72 Q52 46 72 60 T106 36"
        stroke="#F472B6"
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray="5 5"
      />
      {/* Compass */}
      <circle cx="122" cy="68" r="22" fill="#FDE047" stroke="#18181B" strokeWidth="3" />
      <circle cx="122" cy="68" r="15" fill="#FFFFFF" stroke="#18181B" strokeWidth="2" />
      <polygon
        points="122,56 127,68 122,80 117,68"
        fill="#34D399"
        stroke="#18181B"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="122" cy="68" r="2.5" fill="#18181B" />
    </svg>
    <h4 className="font-display text-lg font-bold">{title}</h4>
    <p className="mt-1 font-hand text-lg text-[var(--ink-muted)]">{subtitle}</p>
  </div>
);

