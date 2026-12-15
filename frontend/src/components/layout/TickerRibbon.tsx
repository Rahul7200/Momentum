import React from 'react';
import { Pause, Play, RotateCcw, Timer } from 'lucide-react';
import { getTodayISO, POMODORO_SECONDS, useMomentum } from '../../context/MomentumContext';

function formatTimer(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export const TickerRibbon: React.FC = () => {
  const {
    tasks,
    habits,
    dailyMomentumScore,
    activeFocusTask,
    secondsLeft,
    isRunning,
    toggleFocus,
    resetFocus,
  } = useMomentum();

  const todayISO = getTodayISO();
  const tasksLeftToday = tasks.filter((t) => t.status !== 'done' && t.dueDate <= todayISO).length;
  const topStreak = habits.reduce((max, h) => Math.max(max, h.streak), 0);

  const tickerText = `★ ${tasksLeftToday} TASKS LEFT TODAY • ${topStreak}-DAY TOP STREAK • ${dailyMomentumScore}% DAILY MOMENTUM ★`;
  const showTimerPill = activeFocusTask !== null || isRunning || secondsLeft < POMODORO_SECONDS;

  return (
    <div className="relative z-30 -mx-1 overflow-hidden border-y-2 border-[var(--ink)] bg-[var(--sticker-yellow)] text-[#18181B] shadow-[0_3px_0px_var(--shadow-ink)] -rotate-[0.35deg]">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-1.5">
        {/* Scrolling Marquee */}
        <div className="min-w-0 flex-1 overflow-hidden">
          <div className="animate-ticker-marquee font-display text-xs font-bold tracking-wider uppercase">
            <span className="pr-10">{tickerText}</span>
            <span className="pr-10" aria-hidden="true">
              {tickerText}
            </span>
            <span className="pr-10" aria-hidden="true">
              {tickerText}
            </span>
            <span className="pr-10" aria-hidden="true">
              {tickerText}
            </span>
          </div>
        </div>

        {/* Live Pomodoro Countdown Pill */}
        {showTimerPill && (
          <div className="flex shrink-0 items-center gap-2 rounded-full border-2 border-[#18181B] bg-[var(--sticker-mint)] px-3 py-0.5 text-xs font-bold text-[#18181B] shadow-[2px_2px_0px_#18181B]">
            <Timer className="h-3.5 w-3.5 shrink-0" />
            <span className="hidden max-w-[140px] truncate sm:inline">
              {activeFocusTask ? activeFocusTask.title : 'Focus Session'}
            </span>
            <span className="font-mono-num text-xs font-bold">{formatTimer(secondsLeft)}</span>
            <button
              type="button"
              onClick={toggleFocus}
              className="rounded-full border border-[#18181B] bg-white p-0.5 hover:bg-black/10"
              aria-label={isRunning ? 'Pause focus timer' : 'Resume focus timer'}
            >
              {isRunning ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
            </button>
            <button
              type="button"
              onClick={resetFocus}
              className="rounded-full border border-[#18181B] bg-white p-0.5 hover:bg-black/10"
              aria-label="Reset focus timer"
            >
              <RotateCcw className="h-3 w-3" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
