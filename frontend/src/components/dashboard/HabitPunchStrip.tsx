import React from 'react';
import { ArrowRight, Check, Flame } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FlameSticker } from '../../assets/stickers/StickerPack';
import { useMomentum } from '../../context/MomentumContext';
import { StickerCard } from '../ui/StickerCard';
import { TagBadge } from '../ui/TagBadge';

export const HabitPunchStrip: React.FC = () => {
  const { habits, toggleHabitToday } = useMomentum();

  return (
    <StickerCard>
      <div className="mb-3 flex items-center justify-between gap-2">
        <div>
          <h3 className="font-display text-lg font-bold">Habit Punch-Card Strip</h3>
          <p className="font-hand text-base text-[var(--ink-muted)]">
            Tap any card to punch today&apos;s streak
          </p>
        </div>
        <Link
          to="/habits"
          className="inline-flex items-center gap-1 text-xs font-bold underline underline-offset-4"
        >
          14-Day Grid <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {habits.map((habit) => (
          <button
            key={habit.id}
            type="button"
            onClick={() => toggleHabitToday(habit.id)}
            className={`sticker-btn flex flex-col justify-between gap-3 p-3.5 text-left transition-all ${
              habit.completedToday
                ? 'bg-[var(--sticker-mint)] text-[#18181B]'
                : 'bg-[var(--bg-paper)] text-[var(--ink)]'
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <span className="text-sm font-bold leading-snug">{habit.name}</span>
              <span
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 border-[#18181B] ${
                  habit.completedToday ? 'bg-white text-[#18181B]' : 'bg-[var(--bg-card)]'
                }`}
              >
                {habit.completedToday && <Check className="h-3.5 w-3.5 stroke-[3]" />}
              </span>
            </div>

            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                {habit.streak >= 3 && <FlameSticker className="h-6 w-6" />}
                <TagBadge
                  label={`${habit.streak}D`}
                  accent="yellow"
                  icon={<Flame className="h-3 w-3" />}
                />
              </div>
              <span className="font-mono-num text-xs font-bold">
                {habit.consistencyPct}%
              </span>
            </div>
          </button>
        ))}
      </div>
    </StickerCard>
  );
};

