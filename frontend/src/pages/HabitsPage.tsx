import React, { useState } from 'react';
import { Flame, Plus } from 'lucide-react';
import { useMomentum } from '../context/MomentumContext';
import { AddHabitModal } from '../components/habits/AddHabitModal';
import { ContributionHeatmap } from '../components/habits/ContributionHeatmap';
import { HabitStreakCard } from '../components/habits/HabitStreakCard';

export const HabitsPage: React.FC = () => {
  const { habits, toggleHabitToday, addHabit } = useMomentum();
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="space-y-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <Flame className="h-6 w-6 text-[var(--sticker-yellow)]" />
          <div>
            <h2 className="font-display text-2xl font-bold">Habit &amp; Streak Studio</h2>
            <p className="font-hand text-base text-[var(--ink-muted)]">
              Daily punches compound into unbreakable streaks
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="sticker-btn inline-flex items-center gap-1.5 bg-[var(--sticker-yellow)] px-4 py-2 text-xs font-bold text-[#18181B]"
        >
          <Plus className="h-4 w-4 stroke-[2.5]" />
          <span>Add Habit</span>
        </button>
      </div>

      <ContributionHeatmap />

      <div className="grid gap-6 md:grid-cols-2">
        {habits.map((habit) => (
          <HabitStreakCard
            key={habit.id}
            habit={habit}
            onToggleToday={toggleHabitToday}
          />
        ))}
      </div>

      <AddHabitModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onAdd={addHabit}
      />
    </div>
  );
};
