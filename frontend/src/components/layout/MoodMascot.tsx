import React from 'react';
import { MascotMood, NotebookMascot } from '../../assets/mascots/NotebookMascot';
import { useMomentum } from '../../context/MomentumContext';

export const MoodMascot: React.FC = () => {
  const { dailyMomentumScore } = useMomentum();

  let moodState: MascotMood = 'focused';
  let bubbleText = 'In the groove! Keep going';

  if (dailyMomentumScore < 30) {
    moodState = 'sleepy';
    bubbleText = 'Slow start? Pin 1 tiny win!';
  } else if (dailyMomentumScore >= 80) {
    moodState = 'hyped';
    bubbleText = 'Unstoppable momentum!';
  }

  return (
    <div className="fixed right-5 bottom-5 z-40 flex flex-col items-end gap-1.5 select-none">
      {/* Handwritten Caveat Speech Bubble */}
      <div className="relative rounded-xl border-2 border-[var(--ink)] bg-[var(--bg-card)] px-3 py-1.5 shadow-[3px_3px_0px_var(--shadow-ink)]">
        <span className="font-hand text-base font-bold leading-none">{bubbleText}</span>
        <span className="ml-2 font-mono-num text-[11px] font-bold text-[var(--ink-muted)]">
          {dailyMomentumScore}%
        </span>
      </div>

      {/* Expressive Retro-Notebook Mascot with gentle idle float */}
      <div
        className="animate-mascot-float cursor-pointer transition-transform hover:scale-105"
        title={`Daily Momentum: ${dailyMomentumScore}%`}
      >
        <NotebookMascot mood={moodState} />
      </div>
    </div>
  );
};
