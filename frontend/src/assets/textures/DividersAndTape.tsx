import React from 'react';

interface WavyDividerProps {
  className?: string;
}

export const WavyDivider: React.FC<WavyDividerProps> = ({ className = '' }) => (
  <div className={`my-2 w-full overflow-hidden ${className}`.trim()} aria-hidden="true">
    <svg
      viewBox="0 0 600 18"
      preserveAspectRatio="none"
      className="h-3.5 w-full"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M0 9 Q 15 2, 30 9 T 60 9 T 90 9 T 120 9 T 150 9 T 180 9 T 210 9 T 240 9 T 270 9 T 300 9 T 330 9 T 360 9 T 390 9 T 420 9 T 450 9 T 480 9 T 510 9 T 540 9 T 570 9 T 600 9"
        stroke="var(--ink)"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.35"
      />
    </svg>
  </div>
);

