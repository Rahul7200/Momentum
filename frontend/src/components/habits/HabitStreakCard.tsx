import React from 'react';
import { Award, Check, Flame } from 'lucide-react';
import { FlameSticker } from '../../assets/stickers/StickerPack';
import { Habit } from '../../types/momentum';
import { BatteryBar } from '../ui/BatteryBar';
import { StickerCard } from '../ui/StickerCard';
import { TagBadge } from '../ui/TagBadge';

interface HabitStreakCardProps {
  habit: Habit;
  onToggleToday: (habitId: string) => void;
}

export const HabitStreakCard: React.FC<HabitStreakCardProps> = ({ habit, onToggleToday }) => {
  const last7Days = habit.history.slice(-7);

  return (
    <StickerCard className="space-y-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-display text-lg font-bold">{habit.name}</h3>
          <p className="font-mono-num text-xs text-[var(--ink-muted)]">
            Target: {habit.targetDaysPerWeek} days / week
          </p>
        </div>

        <button
          type="button"
          onClick={() => onToggleToday(habit.id)}
          className={`sticker-btn inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold ${
            habit.completedToday
              ? 'bg-[#34D399] text-[#18181B]'
              : 'bg-[var(--bg-muted)] text-[var(--ink)]'
          }`}
        >
          <Check className="h-3.5 w-3.5 stroke-[2.5]" />
          <span>{habit.completedToday ? 'Punched' : 'Punch Today'}</span>
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {habit.streak >= 3 && <FlameSticker className="h-6 w-6" />}
        <TagBadge
          label={`${habit.streak}D Streak`}
          accent="yellow"
          icon={<Flame className="h-3 w-3" />}
        />
        <TagBadge
          label={`Best ${habit.bestStreak}D`}
          accent="sky"
          icon={<Award className="h-3 w-3" />}
        />
      </div>

      <BatteryBar
        value={habit.consistencyPct}
        accent={habit.accent}
        label="Consistency"
        size="sm"
      />

      {/* 7-Day Mini Punch-Card Dots */}
      <div>
        <div className="mb-2 text-[11px] font-bold uppercase tracking-wider text-[var(--ink-muted)]">
          7-Day Mini Punch Card
        </div>
        <div className="flex items-center gap-2">
          {last7Days.map((day) => (
            <div
              key={day.date}
              title={`${day.date}: ${day.completed ? 'Completed' : 'Missed'}`}
              className={`flex h-7 w-7 items-center justify-center rounded-full border-2 border-[var(--ink)] text-[10px] font-bold ${
                day.completed
                  ? 'bg-[#34D399] text-[#18181B]'
                  : 'bg-[var(--bg-muted)] text-[var(--ink-muted)]'
              }`}
            >
              {day.completed ? <Check className="h-3.5 w-3.5 stroke-[3]" /> : '•'}
            </div>
          ))}
        </div>
      </div>
    </StickerCard>
  );
};

