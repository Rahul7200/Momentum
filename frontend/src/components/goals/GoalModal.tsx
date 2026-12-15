import React, { useState } from 'react';
import { X } from 'lucide-react';
import { useMomentum } from '../../context/MomentumContext';
import { GoalCategory, StickerAccent } from '../../types/momentum';

interface GoalModalProps {
  open: boolean;
  onClose: () => void;
}

type ItemKind = 'yearly' | 'monthly' | 'weekly';

export const GoalModal: React.FC<GoalModalProps> = ({ open, onClose }) => {
  const {
    yearlyGoals,
    monthlyGoals,
    addYearlyGoal,
    addMonthlyGoal,
    addWeeklyMilestone,
  } = useMomentum();

  const [kind, setKind] = useState<ItemKind>('weekly');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<GoalCategory>('Career');
  const [accent, setAccent] = useState<StickerAccent>('yellow');
  const [parentYearlyId, setParentYearlyId] = useState<string>(yearlyGoals[0]?.id ?? '');
  const [parentMonthlyId, setParentMonthlyId] = useState<string>(monthlyGoals[0]?.id ?? '');
  const [targetDate, setTargetDate] = useState('2026-12-31');

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    if (kind === 'yearly') {
      addYearlyGoal({
        title: title.trim(),
        description: description.trim() || '2026 North Star objective.',
        category,
        year: 2026,
        progressPct: 0,
        accent,
        targetDate,
      });
    } else if (kind === 'monthly') {
      addMonthlyGoal({
        yearlyGoalId: parentYearlyId || (yearlyGoals[0]?.id ?? 'yg-1'),
        title: title.trim(),
        month: '2026-12',
        progressPct: 0,
        status: 'on_track',
        accent,
      });
    } else {
      addWeeklyMilestone({
        monthlyGoalId: parentMonthlyId || (monthlyGoals[0]?.id ?? 'mg-1'),
        title: title.trim(),
        weekLabel: 'Week 50',
        completed: false,
        dueDate: targetDate,
      });
    }

    setTitle('');
    setDescription('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="sticker-card w-full max-w-lg p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-xl font-bold">+ New Goal / Milestone</h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border-2 border-[var(--ink)] p-1 hover:bg-[var(--bg-muted)]"
            aria-label="Close modal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Kind Selector */}
        <div className="mb-4 grid grid-cols-3 gap-2">
          {(
            [
              { id: 'yearly', label: 'Yearly Goal' },
              { id: 'monthly', label: 'Monthly Goal' },
              { id: 'weekly', label: 'Weekly Sprint' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setKind(item.id)}
              className={`sticker-btn py-2 text-xs font-bold ${
                kind === item.id
                  ? 'bg-[var(--sticker-yellow)] text-[#18181B]'
                  : 'bg-[var(--bg-muted)]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-xs font-bold uppercase tracking-wide">
              Title
            </label>
            <input
              type="text"
              autoFocus
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Ship v1.0 Analytics Dashboard"
              className="w-full rounded-xl border-2 border-[var(--ink)] bg-[var(--bg-paper)] px-3 py-2 text-sm focus:outline-none"
            />
          </div>

          {kind === 'yearly' && (
            <>
              <div>
                <label className="mb-1 block text-xs font-bold uppercase tracking-wide">
                  Description
                </label>
                <textarea
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Why this North Star matters..."
                  className="w-full rounded-xl border-2 border-[var(--ink)] bg-[var(--bg-paper)] px-3 py-2 text-sm focus:outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase tracking-wide">
                    Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as GoalCategory)}
                    className="w-full rounded-xl border-2 border-[var(--ink)] bg-[var(--bg-paper)] px-3 py-2 text-sm focus:outline-none"
                  >
                    <option value="Career">Career</option>
                    <option value="Health">Health</option>
                    <option value="Learning">Learning</option>
                    <option value="Finance">Finance</option>
                    <option value="Creative">Creative</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase tracking-wide">
                    Sticker Color
                  </label>
                  <select
                    value={accent}
                    onChange={(e) => setAccent(e.target.value as StickerAccent)}
                    className="w-full rounded-xl border-2 border-[var(--ink)] bg-[var(--bg-paper)] px-3 py-2 text-sm focus:outline-none"
                  >
                    <option value="yellow">Yellow</option>
                    <option value="mint">Mint</option>
                    <option value="sky">Sky</option>
                    <option value="pink">Pink</option>
                    <option value="lavender">Lavender</option>
                  </select>
                </div>
              </div>
            </>
          )}

          {kind === 'monthly' && (
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs font-bold uppercase tracking-wide">
                  Parent Yearly Goal
                </label>
                <select
                  value={parentYearlyId}
                  onChange={(e) => setParentYearlyId(e.target.value)}
                  className="w-full rounded-xl border-2 border-[var(--ink)] bg-[var(--bg-paper)] px-3 py-2 text-sm focus:outline-none"
                >
                  {yearlyGoals.map((yg) => (
                    <option key={yg.id} value={yg.id}>
                      {yg.title}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold uppercase tracking-wide">
                  Sticker Color
                </label>
                <select
                  value={accent}
                  onChange={(e) => setAccent(e.target.value as StickerAccent)}
                  className="w-full rounded-xl border-2 border-[var(--ink)] bg-[var(--bg-paper)] px-3 py-2 text-sm focus:outline-none"
                >
                  <option value="yellow">Yellow</option>
                  <option value="mint">Mint</option>
                  <option value="sky">Sky</option>
                  <option value="pink">Pink</option>
                  <option value="lavender">Lavender</option>
                </select>
              </div>
            </div>
          )}

          {kind === 'weekly' && (
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs font-bold uppercase tracking-wide">
                  Parent Monthly Goal
                </label>
                <select
                  value={parentMonthlyId}
                  onChange={(e) => setParentMonthlyId(e.target.value)}
                  className="w-full rounded-xl border-2 border-[var(--ink)] bg-[var(--bg-paper)] px-3 py-2 text-sm focus:outline-none"
                >
                  {monthlyGoals.map((mg) => (
                    <option key={mg.id} value={mg.id}>
                      {mg.title}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold uppercase tracking-wide">
                  Due Date
                </label>
                <input
                  type="date"
                  value={targetDate}
                  onChange={(e) => setTargetDate(e.target.value)}
                  className="w-full rounded-xl border-2 border-[var(--ink)] bg-[var(--bg-paper)] px-3 py-2 font-mono-num text-sm focus:outline-none"
                />
              </div>
            </div>
          )}

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="sticker-btn bg-[var(--bg-muted)] px-4 py-2 text-sm font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="sticker-btn bg-[var(--sticker-mint)] px-4 py-2 text-sm font-bold text-[#18181B]"
            >
              Pin to Roadmap
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

