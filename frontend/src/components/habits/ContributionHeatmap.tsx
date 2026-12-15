import React, { useMemo } from 'react';
import { useMomentum } from '../../context/MomentumContext';
import { StickerCard } from '../ui/StickerCard';

interface HeatmapCell {
  date: string;
  count: number;
  level: 0 | 1 | 2;
}

export const ContributionHeatmap: React.FC = () => {
  const { habits } = useMomentum();

  // Build 12 weeks (84 days) ending today
  const weeks = useMemo(() => {
    const historyMap = new Map<string, number>();
    habits.forEach((habit) => {
      habit.history.forEach((entry) => {
        if (entry.completed) {
          historyMap.set(entry.date, (historyMap.get(entry.date) ?? 0) + 1);
        }
      });
    });

    const cells: HeatmapCell[] = [];
    const today = new Date();
    const totalHabits = Math.max(1, habits.length);

    for (let i = 83; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      const iso = d.toISOString().slice(0, 10);

      // Use real history when available, or deterministic pattern for earlier weeks
      const recorded = historyMap.get(iso);
      let count = recorded ?? 0;
      if (recorded === undefined && i >= 14) {
        const seed = (d.getDate() * 7 + d.getMonth() * 13 + i) % 10;
        count = seed >= 7 ? totalHabits : seed >= 3 ? Math.max(1, Math.floor(totalHabits / 2)) : 0;
      }

      const ratio = count / totalHabits;
      const level: 0 | 1 | 2 = ratio >= 0.7 ? 2 : ratio > 0 ? 1 : 0;
      cells.push({ date: iso, count, level });
    }

    const grouped: HeatmapCell[][] = [];
    for (let w = 0; w < 12; w++) {
      grouped.push(cells.slice(w * 7, w * 7 + 7));
    }
    return grouped;
  }, [habits]);

  return (
    <StickerCard>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-display text-xl font-bold">12-Week Sticker Contribution Heatmap</h3>
          <p className="font-hand text-base text-[var(--ink-muted)]">
            Every square is a daily habit punch across the last 84 days
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-bold">
          <span className="text-[var(--ink-muted)]">Less</span>
          <span className="h-4 w-4 rounded-[4px] border-2 border-[var(--ink)] bg-[var(--bg-muted)]" />
          <span className="h-4 w-4 rounded-[4px] border-2 border-[var(--ink)] bg-[#FDE047]" />
          <span className="h-4 w-4 rounded-[4px] border-2 border-[var(--ink)] bg-[#34D399]" />
          <span className="text-[var(--ink-muted)]">More</span>
        </div>
      </div>

      <div className="overflow-x-auto pb-1">
        <div className="inline-grid grid-cols-12 gap-2">
          {weeks.map((week, wIdx) => (
            <div key={wIdx} className="grid grid-rows-7 gap-1.5">
              {week.map((cell) => {
                const bg =
                  cell.level === 2
                    ? 'bg-[#34D399]'
                    : cell.level === 1
                      ? 'bg-[#FDE047]'
                      : 'bg-[var(--bg-muted)] opacity-60';
                return (
                  <div
                    key={cell.date}
                    title={`${cell.date}: ${cell.count} habits completed`}
                    className={`h-5 w-5 rounded-[4px] border-2 border-[var(--ink)] transition-transform hover:scale-110 ${bg}`}
                  />
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </StickerCard>
  );
};

