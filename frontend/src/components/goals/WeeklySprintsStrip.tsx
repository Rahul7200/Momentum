import React from 'react';
import { Check } from 'lucide-react';
import { useMomentum } from '../../context/MomentumContext';
import { StickerCard } from '../ui/StickerCard';
import { TagBadge } from '../ui/TagBadge';

export const WeeklySprintsStrip: React.FC = () => {
  const { weeklyMilestones, monthlyGoals, toggleWeeklyMilestone } = useMomentum();

  return (
    <StickerCard>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="font-display text-xl font-bold">Weekly Sprints Checklist</h3>
          <p className="font-hand text-base text-[var(--ink-muted)]">
            Checking off a milestone automatically updates its Monthly &amp; Yearly BatteryBars
          </p>
        </div>
        <TagBadge
          label={`${weeklyMilestones.filter((w) => w.completed).length}/${weeklyMilestones.length} done`}
          accent="mint"
        />
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        {weeklyMilestones.map((wm) => {
          const parentMonthly = monthlyGoals.find((mg) => mg.id === wm.monthlyGoalId);
          return (
            <button
              key={wm.id}
              type="button"
              onClick={() => toggleWeeklyMilestone(wm.id)}
              className={`sticker-btn flex items-start gap-3 p-3.5 text-left transition-all ${
                wm.completed
                  ? 'bg-[var(--sticker-mint)] text-[#18181B]'
                  : 'bg-[var(--bg-paper)] text-[var(--ink)]'
              }`}
            >
              <span
                className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 border-[#18181B] ${
                  wm.completed ? 'bg-white text-[#18181B]' : 'bg-[var(--bg-card)]'
                }`}
              >
                {wm.completed && <Check className="h-3.5 w-3.5 stroke-[3]" />}
              </span>

              <div className="min-w-0 flex-1">
                <div
                  className={`text-sm font-bold ${wm.completed ? 'line-through opacity-75' : ''}`}
                >
                  {wm.title}
                </div>
                <div className="mt-1 flex flex-wrap items-center gap-2 font-mono-num text-[11px] opacity-80">
                  <span>{wm.weekLabel}</span>
                  <span>• Due {wm.dueDate}</span>
                  {parentMonthly && (
                    <span className="truncate font-sans font-semibold">
                      • {parentMonthly.title}
                    </span>
                  )}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </StickerCard>
  );
};

