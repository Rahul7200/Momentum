import React, { useMemo, useState } from 'react';
import { CalendarClock, Columns3, List, Plus } from 'lucide-react';
import { AllCaughtUpDoodle } from '../assets/illustrations/EmptyStates';
import { getTodayISO, useMomentum } from '../context/MomentumContext';
import { TaskCard } from '../components/tasks/TaskCard';
import { TaskDetailDrawer } from '../components/tasks/TaskDetailDrawer';
import { TaskKanbanBoard } from '../components/tasks/TaskKanbanBoard';
import { Task } from '../types/momentum';

type TaskFilter = 'all' | 'today' | 'upcoming' | 'high_priority';
type TaskView = 'list' | 'kanban';

export const TasksPage: React.FC = () => {
  const {
    tasks,
    monthlyGoals,
    yearlyGoals,
    overdueTaskCount,
    rolloverYesterdayTasks,
    startFocus,
    toggleTaskStatus,
    setTaskStatus,
    updateTask,
    setQuickCaptureOpen,
  } = useMomentum();

  const [filter, setFilter] = useState<TaskFilter>('all');
  const [view, setView] = useState<TaskView>('list');
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);

  const todayISO = getTodayISO();

  const filteredTasks = useMemo(() => {
    switch (filter) {
      case 'today':
        return tasks.filter((t) => t.dueDate <= todayISO);
      case 'upcoming':
        return tasks.filter((t) => t.dueDate > todayISO);
      case 'high_priority':
        return tasks.filter((t) => t.priority === 'high' || t.priority === 'urgent');
      default:
        return tasks;
    }
  }, [tasks, filter, todayISO]);

  const resolveGoalLabel = (goalId?: string): string | null => {
    if (!goalId) return null;
    const mg = monthlyGoals.find((g) => g.id === goalId);
    if (mg) return mg.title;
    const yg = yearlyGoals.find((g) => g.id === goalId);
    return yg ? yg.title : null;
  };

  return (
    <div className="space-y-6">
      {/* Header Filter Bar & View Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: 'all', label: 'All' },
              { id: 'today', label: 'Today' },
              { id: 'upcoming', label: 'Upcoming' },
              { id: 'high_priority', label: 'High Priority' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setFilter(item.id)}
              className={`sticker-btn px-3.5 py-1.5 text-xs font-bold ${
                filter === item.id
                  ? 'bg-[var(--sticker-yellow)] text-[#18181B]'
                  : 'bg-[var(--bg-card)]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* List / Kanban Switcher */}
          <div className="inline-flex rounded-xl border-2 border-[var(--ink)] bg-[var(--bg-card)] p-0.5 shadow-[2px_2px_0px_var(--shadow-ink)]">
            <button
              type="button"
              onClick={() => setView('list')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-bold ${
                view === 'list' ? 'bg-[var(--sticker-sky)] text-[#18181B]' : ''
              }`}
            >
              <List className="h-3.5 w-3.5" />
              <span>Notebook List</span>
            </button>
            <button
              type="button"
              onClick={() => setView('kanban')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-bold ${
                view === 'kanban' ? 'bg-[var(--sticker-sky)] text-[#18181B]' : ''
              }`}
            >
              <Columns3 className="h-3.5 w-3.5" />
              <span>Kanban Board</span>
            </button>
          </div>

          {overdueTaskCount > 0 && (
            <button
              type="button"
              onClick={rolloverYesterdayTasks}
              className="sticker-btn inline-flex items-center gap-1.5 bg-[var(--sticker-coral)] px-3 py-1.5 text-xs font-bold text-[#18181B]"
            >
              <CalendarClock className="h-3.5 w-3.5" />
              <span>Rollover {overdueTaskCount}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setQuickCaptureOpen(true)}
            className="sticker-btn inline-flex items-center gap-1 bg-[var(--sticker-mint)] px-3.5 py-1.5 text-xs font-bold text-[#18181B]"
          >
            <Plus className="h-3.5 w-3.5 stroke-[2.5]" />
            <span>New Task</span>
          </button>
        </div>
      </div>

      {/* Workspace Body */}
      {view === 'list' ? (
        <div className="space-y-3">
          {filteredTasks.length === 0 ? (
            <div className="sticker-card">
              <AllCaughtUpDoodle />
            </div>
          ) : (
            filteredTasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                goalLabel={resolveGoalLabel(task.goalId)}
                onToggleDone={toggleTaskStatus}
                onSelect={setSelectedTask}
                onStartFocus={startFocus}
              />
            ))
          )}
        </div>
      ) : (
        <TaskKanbanBoard
          tasks={filteredTasks}
          resolveGoalLabel={resolveGoalLabel}
          onToggleDone={toggleTaskStatus}
          onMoveStatus={setTaskStatus}
          onSelect={setSelectedTask}
          onStartFocus={startFocus}
        />
      )}

      {/* Slide-Over Task Detail Drawer */}
      <TaskDetailDrawer
        task={selectedTask}
        onClose={() => setSelectedTask(null)}
        onSave={updateTask}
        onStartFocus={startFocus}
      />
    </div>
  );
};
