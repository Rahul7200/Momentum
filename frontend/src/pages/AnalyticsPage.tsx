import React from 'react';
import { useMomentum } from '../context/MomentumContext';
import { InsightsFeed } from '../components/analytics/InsightsFeed';
import { MomentumCharts } from '../components/analytics/MomentumCharts';
import { StickerCard } from '../components/ui/StickerCard';

export const AnalyticsPage: React.FC = () => {
  const { dailyMetrics, dailyMomentumScore } = useMomentum();

  const totalFocus = dailyMetrics.reduce((acc, d) => acc + d.focusMinutes, 0);
  const totalTasks = dailyMetrics.reduce((acc, d) => acc + d.tasksCompleted, 0);
  const avgEnergy =
    dailyMetrics.length > 0
      ? (dailyMetrics.reduce((acc, d) => acc + d.energyScore, 0) / dailyMetrics.length).toFixed(1)
      : '0.0';

  return (
    <div className="space-y-8">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <StickerCard accent="yellow">
          <div className="text-xs font-bold uppercase tracking-wide">Today&apos;s Momentum</div>
          <div className="mt-1 font-mono-num text-3xl font-bold">{dailyMomentumScore}%</div>
        </StickerCard>
        <StickerCard accent="mint">
          <div className="text-xs font-bold uppercase tracking-wide">7-Day Focus</div>
          <div className="mt-1 font-mono-num text-3xl font-bold">{totalFocus}m</div>
        </StickerCard>
        <StickerCard accent="sky">
          <div className="text-xs font-bold uppercase tracking-wide">Tasks Completed</div>
          <div className="mt-1 font-mono-num text-3xl font-bold">{totalTasks}</div>
        </StickerCard>
        <StickerCard accent="lavender">
          <div className="text-xs font-bold uppercase tracking-wide">Avg Energy</div>
          <div className="mt-1 font-mono-num text-3xl font-bold">{avgEnergy}/10</div>
        </StickerCard>
      </div>

      <MomentumCharts />

      <InsightsFeed />
    </div>
  );
};
