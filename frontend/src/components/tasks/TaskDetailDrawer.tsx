import React, { useEffect, useState } from 'react';
import { Check, Play, Plus, Trash2, X } from 'lucide-react';
import { Priority, Subtask, Task, TaskStatus } from '../../types/momentum';

interface TaskDetailDrawerProps {
  task: Task | null;
  onClose: () => void;
  onSave: (updated: Task) => void;
  onStartFocus: (task: Task) => void;
}

export const TaskDetailDrawer: React.FC<TaskDetailDrawerProps> = ({
  task,
  onClose,
  onSave,
  onStartFocus,
}) => {
  const [title, setTitle] = useState('');
  const [notes, setNotes] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [status, setStatus] = useState<TaskStatus>('todo');
  const [dueDate, setDueDate] = useState('');
  const [subtasks, setSubtasks] = useState<Subtask[]>([]);
  const [newSubtask, setNewSubtask] = useState('');

  useEffect(() => {
    if (!task) return;
    setTitle(task.title);
    setNotes(task.notes ?? '');
    setPriority(task.priority);
    setStatus(task.status);
    setDueDate(task.dueDate);
    setSubtasks(task.subtasks ?? []);
    setNewSubtask('');
  }, [task]);

  if (!task) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onSave({
      ...task,
      title: title.trim(),
      notes: notes.trim() || undefined,
      priority,
      status,
      dueDate,
      subtasks,
    });
    onClose();
  };

  const addSubtask = () => {
    if (!newSubtask.trim()) return;
    setSubtasks((prev) => [
      ...prev,
      { id: `sub-${Date.now()}`, title: newSubtask.trim(), done: false },
    ]);
    setNewSubtask('');
  };

  const toggleSubtask = (id: string) => {
    setSubtasks((prev) => prev.map((s) => (s.id === id ? { ...s, done: !s.done } : s)));
  };

  const removeSubtask = (id: string) => {
    setSubtasks((prev) => prev.filter((s) => s.id !== id));
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-xs" onClick={onClose}>
      <aside
        className="flex h-full w-full max-w-md flex-col justify-between overflow-y-auto border-l-2 border-[var(--ink)] bg-[var(--bg-card)] p-6 shadow-[-6px_0px_0px_var(--shadow-ink)]"
        onClick={(e) => e.stopPropagation()}
        aria-label="Task Detail Drawer"
      >
        <form onSubmit={handleSave} className="space-y-5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display text-xl font-bold">Task Detail</h2>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border-2 border-[var(--ink)] p-1.5 hover:bg-[var(--bg-muted)]"
              aria-label="Close task detail drawer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold uppercase tracking-wide">Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded-xl border-2 border-[var(--ink)] bg-[var(--bg-paper)] px-3 py-2 text-sm font-bold focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            <div>
              <label className="mb-1 block text-xs font-bold uppercase tracking-wide">Priority</label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as Priority)}
                className="w-full rounded-xl border-2 border-[var(--ink)] bg-[var(--bg-paper)] px-2.5 py-2 text-xs font-bold focus:outline-none"
              >
                <option value="low">LOW</option>
                <option value="medium">MED</option>
                <option value="high">HIGH</option>
                <option value="urgent">URGENT</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold uppercase tracking-wide">Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as TaskStatus)}
                className="w-full rounded-xl border-2 border-[var(--ink)] bg-[var(--bg-paper)] px-2.5 py-2 text-xs font-bold focus:outline-none"
              >
                <option value="todo">To Do</option>
                <option value="in_progress">In Progress</option>
                <option value="done">Done</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold uppercase tracking-wide">Due</label>
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="w-full rounded-xl border-2 border-[var(--ink)] bg-[var(--bg-paper)] px-2 py-2 font-mono-num text-xs focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold uppercase tracking-wide">Notes</label>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Add context, links, or scratchpad notes..."
              className="w-full rounded-xl border-2 border-[var(--ink)] bg-[var(--bg-paper)] px-3 py-2 text-sm focus:outline-none"
            />
          </div>

          {/* Subtasks */}
          <div className="space-y-2.5">
            <label className="block text-xs font-bold uppercase tracking-wide">
              Subtasks ({subtasks.filter((s) => s.done).length}/{subtasks.length})
            </label>

            <div className="space-y-2">
              {subtasks.map((sub) => (
                <div
                  key={sub.id}
                  className="flex items-center justify-between gap-2 rounded-lg border-2 border-[var(--ink)] bg-[var(--bg-paper)] px-2.5 py-1.5"
                >
                  <button
                    type="button"
                    onClick={() => toggleSubtask(sub.id)}
                    className="flex flex-1 items-center gap-2 text-left text-xs font-semibold"
                  >
                    <span
                      className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border border-[var(--ink)] ${
                        sub.done ? 'bg-[var(--sticker-mint)] text-[#18181B]' : 'bg-white'
                      }`}
                    >
                      {sub.done && <Check className="h-3 w-3 stroke-[3]" />}
                    </span>
                    <span className={sub.done ? 'line-through opacity-60' : ''}>{sub.title}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => removeSubtask(sub.id)}
                    className="text-[var(--ink-muted)] hover:text-[var(--sticker-coral)]"
                    aria-label="Delete subtask"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                value={newSubtask}
                onChange={(e) => setNewSubtask(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    addSubtask();
                  }
                }}
                placeholder="Add a subtask..."
                className="flex-1 rounded-lg border-2 border-[var(--ink)] bg-[var(--bg-paper)] px-2.5 py-1.5 text-xs focus:outline-none"
              />
              <button
                type="button"
                onClick={addSubtask}
                className="sticker-btn bg-[var(--sticker-sky)] px-2.5 py-1.5 text-xs font-bold text-[#18181B]"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t-2 border-[var(--ink)] pt-4">
            <button
              type="button"
              onClick={() => {
                onStartFocus(task);
                onClose();
              }}
              className="sticker-btn inline-flex items-center gap-1.5 bg-[var(--sticker-yellow)] px-3.5 py-2 text-xs font-bold text-[#18181B]"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              <span>Start 25m Focus</span>
            </button>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={onClose}
                className="sticker-btn bg-[var(--bg-muted)] px-3.5 py-2 text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="sticker-btn bg-[var(--sticker-mint)] px-4 py-2 text-xs font-bold text-[#18181B]"
              >
                Save Changes
              </button>
            </div>
          </div>
        </form>
      </aside>
    </div>
  );
};

