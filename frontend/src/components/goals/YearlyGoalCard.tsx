import React from 'react';
import { Calendar } from 'lucide-react';
import { CategorySticker } from '../../assets/illustrations/CategoryIllustrations';
import { CompletedStamp, PaperclipSticker } from '../../assets/stickers/StickerPack';
import { MonthlyGoal, YearlyGoal } from '../../types/momentum';
import { BatteryBar } from '../ui/BatteryBar';
import { StickerCard } from '../ui/StickerCard';
import { TagBadge } from '../ui/TagBadge';
import { WashiTape } from '../ui/WashiTape';

interface YearlyGoalCardProps {
  goal: YearlyGoal;
  childMonthlyGoals: MonthlyGoal[];
}

function getQuarterLabel(dateStr: string): string {
  const parts = dateStr.split('-');
  if (parts.length < 2) return 'Q4 2026';
  const month = Number(parts[1]);
  const quarter = Math.ceil(month / 3) || 4;
  return `Q${quarter} ${parts[0]}`;
}

export const YearlyGoalCard: React.FC<YearlyGoalCardProps> = ({ goal, childMonthlyGoals }) => {
  return (
    <div className="relative">
      <WashiTape label={goal.category} accent={goal.accent} position="top-left" />
      <PaperclipSticker className="pointer-events-none absolute -top-3.5 right-6 z-20 h-7 w-7 rotate-12" />
      {goal.progressPct === 100 && (
        <CompletedStamp className="absolute -top-2.5 right-14 z-20" />
      )}
      <StickerCard className="flex h-full flex-col justify-between pt-6">
        <div>
          <div className="mb-3 flex items-start gap-3.5">
            <CategorySticker category={goal.category} />
            <div className="min-w-0 flex-1">
              <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
                <TagBadge
                  label={getQuarterLabel(goal.targetDate)}
                  accent="white"
                  icon={<Calendar className="h-3 w-3" />}
                />
                <span className="font-mono-num text-xs font-bold text-[var(--ink-muted)]">
                  {goal.progressPct}% overall
                </span>
              </div>
              <h3 className="font-display text-lg font-bold leading-snug">{goal.title}</h3>
            </div>
          </div>

          <p className="mb-4 text-sm text-[var(--ink-muted)]">{goal.description}</p>

          <BatteryBar value={goal.progressPct} accent={goal.accent} className="mb-4" />
        </div>

        {/* Nested Child Monthly Goals */}
        {childMonthlyGoals.length > 0 && (
          <div className="rounded-xl border-2 border-[var(--ink)] bg-[var(--bg-paper)] p-3">
            <div className="mb-2 text-[11px] font-bold uppercase tracking-wider text-[var(--ink-muted)]">
              Linked Monthly Goals ({childMonthlyGoals.length})
            </div>
            <div className="space-y-2">
              {childMonthlyGoals.map((mg) => (
                <div key={mg.id} className="flex items-center justify-between gap-2 text-xs">
                  <span className="truncate font-semibold">{mg.title}</span>
                  <span className="shrink-0 rounded border border-[var(--ink)] bg-[var(--bg-card)] px-1.5 py-0.5 font-mono-num text-[11px] font-bold">
                    {mg.progressPct}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </StickerCard>
    </div>
  );
};
