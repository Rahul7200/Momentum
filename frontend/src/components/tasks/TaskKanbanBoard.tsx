import React from 'react';
import { Task, TaskStatus } from '../../types/momentum';
import { TaskCard } from './TaskCard';

interface TaskKanbanBoardProps {
  tasks: Task[];
  resolveGoalLabel: (goalId?: string) => string | null;
  onToggleDone: (taskId: string) => void;
  onMoveStatus: (taskId: string, status: TaskStatus) => void;
  onSelect: (task: Task) => void;
  onStartFocus: (task: Task) => void;
}

const COLUMNS: { status: TaskStatus; title: string; headerBg: string }[] = [
  { status: 'todo', title: 'To Do', headerBg: 'bg-[var(--sticker-yellow)]' },
  { status: 'in_progress', title: 'In Progress', headerBg: 'bg-[var(--sticker-sky)]' },
  { status: 'done', title: 'Done', headerBg: 'bg-[var(--sticker-mint)]' },
];

export const TaskKanbanBoard: React.FC<TaskKanbanBoardProps> = ({
  tasks,
  resolveGoalLabel,
  onToggleDone,
  onMoveStatus,
  onSelect,
  onStartFocus,
}) => {
  return (
    <div className="grid gap-5 lg:grid-cols-3">
      {COLUMNS.map((col) => {
        const colTasks = tasks.filter((t) => t.status === col.status);
        return (
          <div
            key={col.status}
            className="flex flex-col rounded-2xl border-2 border-[var(--ink)] bg-[var(--bg-muted)] p-3.5 shadow-[4px_4px_0px_var(--shadow-ink)]"
          >
            <div className="mb-3 flex items-center justify-between">
              <span
                className={`rounded-lg border-2 border-[#18181B] px-3 py-1 font-display text-sm font-bold text-[#18181B] shadow-[2px_2px_0px_#18181B] ${col.headerBg}`}
              >
                {col.title}
              </span>
              <span className="font-mono-num text-xs font-bold">{colTasks.length}</span>
            </div>

            <div className="space-y-3">
              {colTasks.length === 0 ? (
                <div className="rounded-xl border-2 border-dashed border-[var(--ink)] p-4 text-center text-xs font-medium text-[var(--ink-muted)]">
                  No tasks in {col.title}
                </div>
              ) : (
                colTasks.map((task) => (
                  <div key={task.id} className="space-y-1.5">
                    <TaskCard
                      task={task}
                      compact
                      goalLabel={resolveGoalLabel(task.goalId)}
                      onToggleDone={onToggleDone}
                      onSelect={onSelect}
                      onStartFocus={onStartFocus}
                    />
                    <div className="flex justify-end gap-1.5 px-1">
                      {COLUMNS.filter((c) => c.status !== col.status).map((target) => (
                        <button
                          key={target.status}
                          type="button"
                          onClick={() => onMoveStatus(task.id, target.status)}
                          className="rounded border border-[var(--ink)] bg-[var(--bg-card)] px-2 py-0.5 text-[10px] font-bold hover:bg-[var(--sticker-yellow)] hover:text-[#18181B]"
                        >
                          Move → {target.title}
                        </button>
                      ))}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

