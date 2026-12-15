import React from 'react';
import { Link2 } from 'lucide-react';
import { CategorySticker } from '../../assets/illustrations/CategoryIllustrations';
import { CompletedStamp } from '../../assets/stickers/StickerPack';
import { MonthlyGoal, YearlyGoal } from '../../types/momentum';
import { BatteryBar } from '../ui/BatteryBar';
import { StickerCard } from '../ui/StickerCard';
import { TagBadge } from '../ui/TagBadge';

interface MonthlyGoalCardProps {
  goal: MonthlyGoal;
  parentYearlyGoal?: YearlyGoal;
  linkedMilestoneCount: number;
  linkedTaskCount: number;
}

export const MonthlyGoalCard: React.FC<MonthlyGoalCardProps> = ({
  goal,
  parentYearlyGoal,
  linkedMilestoneCount,
  linkedTaskCount,
}) => {
  return (
    <div className="relative">
      {goal.progressPct === 100 && (
        <CompletedStamp className="absolute -top-3 right-4 z-20" />
      )}
      <StickerCard className="flex h-full flex-col justify-between space-y-3">
        <div>
          <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
            {parentYearlyGoal ? (
              <span className="inline-flex items-center gap-1 rounded-full border border-[var(--ink)] bg-[var(--bg-paper)] px-2.5 py-0.5 text-[11px] font-bold">
                <Link2 className="h-3 w-3 shrink-0" />
                <span className="max-w-[160px] truncate">{parentYearlyGoal.title}</span>
              </span>
            ) : (
              <span />
            )}

            <TagBadge
              label={goal.status.replace('_', ' ')}
              accent={
                goal.status === 'completed'
                  ? 'mint'
                  : goal.status === 'at_risk'
                    ? 'coral'
                    : goal.accent
              }
            />
          </div>

          <div className="flex items-start gap-3">
            <CategorySticker category={parentYearlyGoal?.category ?? 'Career'} />
            <h4 className="font-display text-base font-bold leading-snug">{goal.title}</h4>
          </div>
        </div>

        <div>
          <BatteryBar value={goal.progressPct} accent={goal.accent} size="sm" />
          <div className="mt-2 flex items-center justify-between font-mono-num text-[11px] text-[var(--ink-muted)]">
            <span>{linkedMilestoneCount} milestones</span>
            <span>{linkedTaskCount} linked tasks</span>
          </div>
        </div>
      </StickerCard>
    </div>
  );
};
