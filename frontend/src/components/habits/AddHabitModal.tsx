import React, { useState } from 'react';
import { X } from 'lucide-react';
import { StickerAccent } from '../../types/momentum';

interface AddHabitModalProps {
  open: boolean;
  onClose: () => void;
  onAdd: (input: { name: string; targetDaysPerWeek: number; accent: StickerAccent }) => void;
}

export const AddHabitModal: React.FC<AddHabitModalProps> = ({ open, onClose, onAdd }) => {
  const [name, setName] = useState('');
  const [targetDaysPerWeek, setTargetDaysPerWeek] = useState(5);
  const [accent, setAccent] = useState<StickerAccent>('mint');

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onAdd({
      name: name.trim(),
      targetDaysPerWeek,
      accent,
    });
    setName('');
    setTargetDaysPerWeek(5);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="sticker-card w-full max-w-md p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-xl font-bold">+ Add Habit</h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border-2 border-[var(--ink)] p-1 hover:bg-[var(--bg-muted)]"
            aria-label="Close add habit modal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-xs font-bold uppercase tracking-wide">
              Habit Name
            </label>
            <input
              type="text"
              autoFocus
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Zero-sugar evenings"
              className="w-full rounded-xl border-2 border-[var(--ink)] bg-[var(--bg-paper)] px-3 py-2 text-sm focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs font-bold uppercase tracking-wide">
                Days / Week
              </label>
              <input
                type="number"
                min={1}
                max={7}
                value={targetDaysPerWeek}
                onChange={(e) => setTargetDaysPerWeek(Number(e.target.value) || 5)}
                className="w-full rounded-xl border-2 border-[var(--ink)] bg-[var(--bg-paper)] px-3 py-2 font-mono-num text-sm focus:outline-none"
              />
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
                <option value="mint">Mint</option>
                <option value="yellow">Yellow</option>
                <option value="sky">Sky</option>
                <option value="pink">Pink</option>
                <option value="lavender">Lavender</option>
              </select>
            </div>
          </div>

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
              Create Habit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

