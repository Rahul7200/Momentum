import React from 'react';
import { Lightbulb } from 'lucide-react';
import { LightningSticker, StarBurstSticker } from '../../assets/stickers/StickerPack';
import { useMomentum } from '../../context/MomentumContext';
import { StickerCard } from '../ui/StickerCard';
import { BatteryBar } from '../ui/BatteryBar';

export const MomentumScoreCard: React.FC = () => {
  const { dailyMomentumScore, tasks, habits, overdueTaskCount, insights } = useMomentum();

  const doneToday = tasks.filter((t) => t.status === 'done').length;
  const habitsDone = habits.filter((h) => h.completedToday).length;

  // Rule-based productivity insight
  let ruleInsightTitle = 'Steady Cadence';
  let ruleInsightText =
    insights[0]?.message ?? 'Lock in one 25-minute Pomodoro block to boost your score.';

  if (dailyMomentumScore >= 80) {
    ruleInsightTitle = 'Peak Flow Unlocked!';
    ruleInsightText = `You crushed ${doneToday} tasks and ${habitsDone}/${habits.length} habits today. Protect your recovery tonight.`;
  } else if (overdueTaskCount > 0) {
    ruleInsightTitle = 'Clear Yesterday First';
    ruleInsightText = `Rolling over ${overdueTaskCount} overdue ${
      overdueTaskCount === 1 ? 'task' : 'tasks'
    } keeps your focus stack honest and friction-free.`;
  } else if (habitsDone < habits.length) {
    ruleInsightTitle = 'Quick Habit Win';
    ruleInsightText = `Punch ${habits.length - habitsDone} more habit card${
      habits.length - habitsDone === 1 ? '' : 's'
    } to push your Momentum Score past ${Math.min(100, dailyMomentumScore + 15)}%.`;
  }

  const gaugeAccent =
    dailyMomentumScore >= 80 ? 'mint' : dailyMomentumScore >= 40 ? 'yellow' : 'coral';

  return (
    <div className="space-y-4">
      {/* Bold 0-100 Gauge Card */}
      <StickerCard accent={gaugeAccent}>
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {dailyMomentumScore >= 80 ? (
              <StarBurstSticker className="h-6 w-6" />
            ) : (
              <LightningSticker className="h-6 w-6" />
            )}
            <h3 className="font-display text-lg font-bold">Daily Momentum</h3>
          </div>
          <span className="rounded-full border-2 border-[#18181B] bg-white px-2.5 py-0.5 font-mono-num text-xs font-bold text-[#18181B]">
            0–100
          </span>
        </div>

        <div className="mb-3 flex items-baseline gap-2">
          <span className="font-mono-num text-5xl font-bold tracking-tight">
            {dailyMomentumScore}
          </span>
          <span className="font-display text-lg font-bold opacity-80">/ 100</span>
        </div>

        <BatteryBar value={dailyMomentumScore} accent="white" showPercent={false} size="md" />

        <div className="mt-3 flex justify-between font-mono-num text-xs font-bold">
          <span>Tasks: {doneToday}/{tasks.length}</span>
          <span>Habits: {habitsDone}/{habits.length}</span>
        </div>
      </StickerCard>

      {/* Speech-Bubble Rule-Based Insight Card */}
      <div className="relative rounded-2xl border-2 border-[var(--ink)] bg-[var(--bg-card)] p-4 shadow-[4px_4px_0px_var(--shadow-ink)]">
        <div className="mb-1.5 flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg border-2 border-[var(--ink)] bg-[var(--sticker-lavender)] text-[#18181B]">
            <Lightbulb className="h-4 w-4" />
          </span>
          <h4 className="font-display text-sm font-bold">{ruleInsightTitle}</h4>
        </div>
        <p className="font-hand text-lg leading-snug text-[var(--ink)]">{ruleInsightText}</p>
      </div>
    </div>
  );
};

