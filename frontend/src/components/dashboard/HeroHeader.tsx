import React, { useState } from 'react';
import { Calendar, CalendarClock, Sparkles, X } from 'lucide-react';
import { HeroDeskIllustration } from '../../assets/illustrations/HeroDeskIllustration';
import { useMomentum } from '../../context/MomentumContext';

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning, Maker!';
  if (hour < 18) return 'Good afternoon, Maker!';
  return 'Good evening, Maker!';
}

function getFormattedToday(): string {
  return new Date().toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export const HeroHeader: React.FC = () => {
  const { overdueTaskCount, rolloverYesterdayTasks, dailyMomentumScore } = useMomentum();
  const [bannerDismissed, setBannerDismissed] = useState(false);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
              {getGreeting()}
            </h2>
            <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[var(--ink)] bg-[var(--sticker-lavender)] px-3 py-1 font-mono-num text-xs font-bold text-[#18181B] shadow-[2px_2px_0px_var(--shadow-ink)]">
              <Calendar className="h-3.5 w-3.5" />
              {getFormattedToday()}
            </span>
          </div>
          <p className="mt-1 font-hand text-lg text-[var(--ink-muted)]">
            {dailyMomentumScore >= 80
              ? 'Peak flow state — your notebook is glowing today.'
              : 'Pick your top priority sticker and hit Play to lock in 25m of focus.'}
          </p>
        </div>

        <HeroDeskIllustration className="hidden h-[110px] w-[150px] sm:block" />
      </div>

      {/* Dismissible 1-Click Rollover Yesterday Banner */}
      {overdueTaskCount > 0 && !bannerDismissed && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border-2 border-[var(--ink)] bg-[var(--sticker-yellow)] px-4 py-3 text-[#18181B] shadow-[4px_4px_0px_var(--shadow-ink)]">
          <div className="flex items-center gap-2.5">
            <CalendarClock className="h-5 w-5 shrink-0" />
            <span className="text-sm font-bold">
              You have{' '}
              <span className="font-mono-num underline decoration-2 underline-offset-2">
                {overdueTaskCount}
              </span>{' '}
              unfinished {overdueTaskCount === 1 ? 'task' : 'tasks'} from yesterday.
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={rolloverYesterdayTasks}
              className="sticker-btn inline-flex items-center gap-1.5 bg-white px-3.5 py-1.5 text-xs font-bold text-[#18181B]"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Rollover Yesterday</span>
            </button>
            <button
              type="button"
              onClick={() => setBannerDismissed(true)}
              className="rounded-lg border-2 border-[#18181B] bg-white/60 p-1 hover:bg-white"
              aria-label="Dismiss rollover banner"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

