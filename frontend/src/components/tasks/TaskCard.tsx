import React from 'react';
import { Check, Clock, Play, Repeat, Target } from 'lucide-react';
import { Priority, Task } from '../../types/momentum';
import { TagBadge } from '../ui/TagBadge';

interface TaskCardProps {
  task: Task;
  goalLabel?: string | null;
  compact?: boolean;
  onToggleDone: (taskId: string) => void;
  onSelect: (task: Task) => void;
  onStartFocus: (task: Task) => void;
}

const PRIORITY_STICKER: Record<Priority, { label: string; accent: 'coral' | 'yellow' | 'sky' | 'lavender' }> = {
  urgent: { label: 'URGENT', accent: 'coral' },
  high: { label: 'HIGH', accent: 'yellow' },
  medium: { label: 'MED', accent: 'sky' },
  low: { label: 'LOW', accent: 'lavender' },
};

export const TaskCard: React.FC<TaskCardProps> = ({
  task,
  goalLabel,
  compact = false,
  onToggleDone,
  onSelect,
  onStartFocus,
}) => {
  const isDone = task.status === 'done';
  const priorityInfo = PRIORITY_STICKER[task.priority];
  const subtaskTotal = task.subtasks?.length ?? 0;
  const subtaskDone = task.subtasks?.filter((s) => s.done).length ?? 0;

  return (
    <div className="sticker-card sticker-card-interactive p-3.5">
      <div className="flex items-start gap-3">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleDone(task.id);
          }}
          aria-label={`Toggle ${task.title}`}
          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 border-[var(--ink)] shadow-[2px_2px_0px_var(--shadow-ink)] ${
            isDone ? 'bg-[var(--sticker-mint)] text-[#18181B]' : 'bg-[var(--bg-paper)]'
          }`}
        >
          {isDone && <Check className="h-3.5 w-3.5 stroke-[3]" />}
        </button>

        <div
          onClick={() => onSelect(task)}
          className="min-w-0 flex-1 cursor-pointer"
        >
          <div className="flex flex-wrap items-start justify-between gap-2">
            <h4
              className={`font-display text-sm font-bold leading-snug ${
                isDone ? 'line-through opacity-60' : ''
              }`}
            >
              {task.title}
            </h4>
            <TagBadge label={priorityInfo.label} accent={priorityInfo.accent} />
          </div>

          {!compact && task.notes && (
            <p className="mt-1 line-clamp-2 text-xs text-[var(--ink-muted)]">{task.notes}</p>
          )}

          <div className="mt-2.5 flex flex-wrap items-center gap-2 font-mono-num text-[11px] text-[var(--ink-muted)]">
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {task.timeLoggedMin}/{task.timeEstimateMin}m
            </span>
            <span>Due {task.dueDate}</span>
            {task.recurring !== 'none' && (
              <span className="inline-flex items-center gap-1 rounded border border-[var(--ink)] bg-[var(--bg-muted)] px-1.5 py-0.5 font-sans text-[10px] font-bold uppercase text-[var(--ink)]">
                <Repeat className="h-2.5 w-2.5" />
                {task.recurring}
              </span>
            )}
            {subtaskTotal > 0 && (
              <span className="rounded border border-[var(--ink)] bg-[var(--bg-paper)] px-1.5 py-0.5 text-[10px] font-bold text-[var(--ink)]">
                {subtaskDone}/{subtaskTotal} subtasks
              </span>
            )}
          </div>

          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              {goalLabel && (
                <TagBadge
                  label={goalLabel}
                  accent="mint"
                  icon={<Target className="h-3 w-3" />}
                  className="max-w-[180px] truncate"
                />
              )}
              {task.tags.slice(0, compact ? 1 : 3).map((tag) => (
                <TagBadge key={tag} label={`#${tag}`} accent="white" />
              ))}
            </div>

            {!isDone && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onStartFocus(task);
                }}
                className="sticker-btn inline-flex items-center gap-1 bg-[var(--sticker-yellow)] px-2 py-0.5 text-[11px] font-bold text-[#18181B]"
              >
                <Play className="h-3 w-3 fill-current" />
                <span>Focus</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

