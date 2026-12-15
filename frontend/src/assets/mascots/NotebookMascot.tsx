import React from 'react';

export type MascotMood = 'sleepy' | 'focused' | 'hyped';

interface NotebookMascotProps {
  mood: MascotMood;
  className?: string;
}

export const NotebookMascot: React.FC<NotebookMascotProps> = ({ mood, className = '' }) => {
  return (
    <svg
      viewBox="0 0 96 96"
      className={`h-20 w-20 drop-shadow-[3px_3px_0px_#18181B] ${className}`.trim()}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={`Momentum mascot feeling ${mood}`}
    >
      {/* Hyped floating sparkles & lightning bolts */}
      {mood === 'hyped' && (
        <g>
          <path
            d="M12 22 L15 14 L18 22 L26 25 L18 28 L15 36 L12 28 L4 25 Z"
            fill="#FDE047"
            stroke="#18181B"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M78 14 L73 24 H80 L76 34 L87 21 H79 Z"
            fill="#34D399"
            stroke="#18181B"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          {/* Arms up */}
          <path
            d="M22 52 Q12 40 16 32"
            stroke="#18181B"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <path
            d="M74 52 Q84 40 80 32"
            stroke="#18181B"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        </g>
      )}

      {/* Sleepy floating Zzz */}
      {mood === 'sleepy' && (
        <g>
          <text
            x="66"
            y="22"
            fill="#7DD3FC"
            stroke="#18181B"
            strokeWidth="1"
            fontFamily="Space Grotesk, sans-serif"
            fontWeight="700"
            fontSize="12"
          >
            Z
          </text>
          <text
            x="76"
            y="14"
            fill="#FDE047"
            stroke="#18181B"
            strokeWidth="0.9"
            fontFamily="Space Grotesk, sans-serif"
            fontWeight="700"
            fontSize="10"
          >
            zz
          </text>
        </g>
      )}

      {/* Focused pencil tucked behind ear */}
      {mood === 'focused' && (
        <g transform="rotate(-18 74 30)">
          <rect
            x="68"
            y="14"
            width="7"
            height="28"
            rx="2"
            fill="#FDE047"
            stroke="#18181B"
            strokeWidth="2.5"
          />
          <polygon
            points="68,42 75,42 71.5,48"
            fill="#FAF8F5"
            stroke="#18181B"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <rect
            x="68"
            y="12"
            width="7"
            height="5"
            rx="1.5"
            fill="#F472B6"
            stroke="#18181B"
            strokeWidth="2"
          />
        </g>
      )}

      {/* Mini-Computer / Retro Notebook Body */}
      <rect
        x="22"
        y="22"
        width="52"
        height="58"
        rx="10"
        fill={mood === 'hyped' ? '#FDE047' : mood === 'focused' ? '#7DD3FC' : '#DDD6FE'}
        stroke="#18181B"
        strokeWidth="3.2"
      />

      {/* Spiral notebook binding rings on top */}
      <circle cx="32" cy="22" r="3.2" fill="#FFFFFF" stroke="#18181B" strokeWidth="2.2" />
      <circle cx="48" cy="22" r="3.2" fill="#FFFFFF" stroke="#18181B" strokeWidth="2.2" />
      <circle cx="64" cy="22" r="3.2" fill="#FFFFFF" stroke="#18181B" strokeWidth="2.2" />

      {/* Screen / Faceplate */}
      <rect
        x="29"
        y="31"
        width="38"
        height="32"
        rx="6"
        fill="#FFFFFF"
        stroke="#18181B"
        strokeWidth="2.6"
      />

      {/* Ruled screen lines */}
      <line x1="32" y1="40" x2="64" y2="40" stroke="#E6E2D8" strokeWidth="1.5" />
      <line x1="32" y1="53" x2="64" y2="53" stroke="#E6E2D8" strokeWidth="1.5" />

      {/* Mood Expressions */}
      {mood === 'sleepy' && (
        <g>
          {/* Half-closed sleepy eyes */}
          <path
            d="M36 44 Q40 48 44 44"
            stroke="#18181B"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <path
            d="M52 44 Q56 48 60 44"
            stroke="#18181B"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          {/* Small yawn */}
          <circle cx="48" cy="54" r="2.8" fill="#F472B6" stroke="#18181B" strokeWidth="2" />
          {/* Tiny coffee mug */}
          <rect
            x="66"
            y="62"
            width="14"
            height="14"
            rx="3"
            fill="#34D399"
            stroke="#18181B"
            strokeWidth="2.4"
          />
          <path
            d="M80 65 C85 65 85 73 80 73"
            stroke="#18181B"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M71 58 Q73 54 71 51 M75 58 Q77 54 75 51"
            stroke="#18181B"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </g>
      )}

      {mood === 'focused' && (
        <g>
          {/* Round glasses */}
          <circle
            cx="40"
            cy="44"
            r="6"
            fill="#FAF8F5"
            fillOpacity="0.6"
            stroke="#18181B"
            strokeWidth="2.4"
          />
          <circle
            cx="56"
            cy="44"
            r="6"
            fill="#FAF8F5"
            fillOpacity="0.6"
            stroke="#18181B"
            strokeWidth="2.4"
          />
          <line x1="46" y1="44" x2="50" y2="44" stroke="#18181B" strokeWidth="2.4" />
          {/* Pupils */}
          <circle cx="40.5" cy="44" r="2.1" fill="#18181B" />
          <circle cx="56.5" cy="44" r="2.1" fill="#18181B" />
          {/* Confident smirk */}
          <path
            d="M42 55 Q49 58 55 53"
            stroke="#18181B"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </g>
      )}

      {mood === 'hyped' && (
        <g>
          {/* Star eyes */}
          <path
            d="M40 38 L41.5 41.5 L45 42 L42.3 44.3 L43.2 47.8 L40 46 L36.8 47.8 L37.7 44.3 L35 42 L38.5 41.5 Z"
            fill="#FDE047"
            stroke="#18181B"
            strokeWidth="1.5"
          />
          <path
            d="M56 38 L57.5 41.5 L61 42 L58.3 44.3 L59.2 47.8 L56 46 L52.8 47.8 L53.7 44.3 L51 42 L54.5 41.5 Z"
            fill="#FDE047"
            stroke="#18181B"
            strokeWidth="1.5"
          />
          {/* Big happy grin */}
          <path
            d="M41 52 Q48 60 55 52 Z"
            fill="#34D399"
            stroke="#18181B"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
        </g>
      )}

      {/* Bottom keyboard/badge bar */}
      <rect
        x="32"
        y="68"
        width="32"
        height="6"
        rx="3"
        fill="#34D399"
        stroke="#18181B"
        strokeWidth="2"
      />
    </svg>
  );
};

