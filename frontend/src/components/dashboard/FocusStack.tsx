import React from 'react';
import { ArrowRight, Check, Play, Target } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useMomentum } from '../../context/MomentumContext';
import { StickerCard } from '../ui/StickerCard';
import { TagBadge } from '../ui/TagBadge';
import { Priority } from '../../types/momentum';

const PRIORITY_RANK: Record<Priority, number> = {
  urgent: 0,
  high: 1,
  medium: 2,
  low: 3,
};

export const FocusStack: React.FC = () => {
  const {
    tasks,
    monthlyGoals,
    yearlyGoals,
    activeFocusTask,
    toggleTaskStatus,
    startFocus,
  } = useMomentum();

  const sortedTasks = [...tasks]
    .sort((a, b) => {
      if (a.status === 'done' && b.status !== 'done') return 1;
      if (a.status !== 'done' && b.status === 'done') return -1;
      return PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority];
    })
    .slice(0, 5);

  const resolveGoalLabel = (goalId?: string) => {
    if (!goalId) return null;
    const mg = monthlyGoals.find((g) => g.id === goalId);
    if (mg) return mg.title;
    const yg = yearlyGoals.find((g) => g.id === goalId);
    return yg ? yg.title : null;
  };

  return (
    <StickerCard className="flex flex-col justify-between">
      <div>
        <div className="mb-4 flex items-center justify-between gap-2">
          <div>
            <h3 className="font-display text-xl font-bold">Today&apos;s Focus Stack</h3>
            <p className="font-hand text-base text-[var(--ink-muted)]">
              Priority index cards — check off or press Play
            </p>
          </div>
          <Link
            to="/tasks"
            className="inline-flex items-center gap-1 text-xs font-bold underline underline-offset-4"
          >
            All Tasks <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="space-y-3">
          {sortedTasks.map((task) => {
            const isDone = task.status === 'done';
            const isFocusing = activeFocusTask?.id === task.id;
            const goalLabel = resolveGoalLabel(task.goalId);

            return (
              <div
                key={task.id}
                className={`flex flex-wrap items-center justify-between gap-3 rounded-xl border-2 border-[var(--ink)] p-3 transition-all ${
                  isFocusing
                    ? 'bg-[var(--sticker-yellow)]/25 shadow-[3px_3px_0px_var(--shadow-ink)]'
                    : 'bg-[var(--bg-paper)]'
                }`}
              >
                <div className="flex min-w-0 flex-1 items-start gap-3">
                  {/* Chunky Custom Checkbox */}
                  <button
                    type="button"
                    onClick={() => toggleTaskStatus(task.id)}
                    aria-label={`Mark "${task.title}" as ${isDone ? 'incomplete' : 'done'}`}
                    className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 border-[var(--ink)] shadow-[2px_2px_0px_var(--shadow-ink)] transition-colors ${
                      isDone
                        ? 'bg-[var(--sticker-mint)] text-[#18181B]'
                        : 'bg-[var(--bg-card)] hover:bg-[var(--bg-muted)]'
                    }`}
                  >
                    {isDone && <Check className="h-4 w-4 stroke-[3]" />}
                  </button>

                  <div className="min-w-0 flex-1">
                    <div
                      className={`text-sm font-bold ${
                        isDone ? 'line-through opacity-55' : ''
                      }`}
                    >
                      {task.title}
                    </div>
                    <div className="mt-1 flex flex-wrap items-center gap-2 font-mono-num text-[11px] text-[var(--ink-muted)]">
                      <span>
                        {task.timeLoggedMin}/{task.timeEstimateMin}m
                      </span>
                      <span>• Due {task.dueDate}</span>
                      {goalLabel && (
                        <span className="inline-flex items-center gap-1 rounded border border-[var(--ink)] bg-[var(--bg-card)] px-1.5 py-0.5 font-sans text-[10px] font-bold text-[var(--ink)]">
                          <Target className="h-2.5 w-2.5" />
                          <span className="max-w-[140px] truncate">{goalLabel}</span>
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <TagBadge
                    label={task.priority}
                    accent={
                      task.priority === 'urgent'
                        ? 'coral'
                        : task.priority === 'high'
                          ? 'yellow'
                          : task.priority === 'medium'
                            ? 'sky'
                            : 'lavender'
                    }
                  />
                  {!isDone && (
                    <button
                      type="button"
                      onClick={() => startFocus(task)}
                      aria-label={`Start 25-minute focus timer for ${task.title}`}
                      className={`sticker-btn flex h-8 w-8 items-center justify-center ${
                        isFocusing
                          ? 'bg-[var(--sticker-mint)] text-[#18181B]'
                          : 'bg-[var(--sticker-yellow)] text-[#18181B]'
                      }`}
                      title="Start 25m Focus Timer"
                    >
                      <Play className="h-3.5 w-3.5 fill-current" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </StickerCard>
  );
};

