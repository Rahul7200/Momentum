import React, { useMemo } from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useMomentum } from '../../context/MomentumContext';
import { StickerCard } from '../ui/StickerCard';

const TOOLTIP_STYLE = {
  backgroundColor: 'var(--bg-card)',
  color: 'var(--ink)',
  border: '2px solid var(--ink)',
  borderRadius: '10px',
  boxShadow: '3px 3px 0px var(--shadow-ink)',
  fontSize: '12px',
  fontWeight: 700,
};

export const MomentumCharts: React.FC = () => {
  const { dailyMetrics, tasks, yearlyGoals } = useMomentum();

  // 1) 14-Day Momentum Score Area Chart
  const fourteenDayMomentum = useMemo(() => {
    const earlier = [
      { day: 'Nov 28', score: 62 },
      { day: 'Nov 29', score: 54 },
      { day: 'Nov 30', score: 71 },
      { day: 'Dec 1', score: 78 },
      { day: 'Dec 2', score: 84 },
      { day: 'Dec 3', score: 76 },
      { day: 'Dec 4', score: 80 },
    ];
    const recent = dailyMetrics.map((m) => ({
      day: m.label,
      score: Math.min(100, Math.round((m.tasksCompleted * 9 + m.habitsCompleted * 10))),
    }));
    return [...earlier, ...recent];
  }, [dailyMetrics]);

  // 2) Focus Time by Category Bar Chart
  const focusByCategory = useMemo(() => {
    const totals: Record<string, number> = {
      Career: 185,
      Health: 95,
      Learning: 140,
      Finance: 45,
      Admin: 35,
    };

    tasks.forEach((t) => {
      const tag = t.tags[0];
      if (tag && totals[tag] !== undefined) {
        totals[tag] += t.timeLoggedMin;
      } else if (t.timeLoggedMin > 0) {
        totals.Career += t.timeLoggedMin;
      }
    });

    return Object.entries(totals).map(([category, minutes]) => ({
      category,
      minutes,
    }));
  }, [tasks]);

  // 3) Goal Completion Velocity Chart
  const velocityData = useMemo(() => {
    const avgProgress =
      yearlyGoals.length > 0
        ? Math.round(yearlyGoals.reduce((s, g) => s + g.progressPct, 0) / yearlyGoals.length)
        : 75;

    return [
      { week: 'W45', completed: 42, target: 45 },
      { week: 'W46', completed: 51, target: 54 },
      { week: 'W47', completed: 58, target: 62 },
      { week: 'W48', completed: 66, target: 70 },
      { week: 'W49', completed: 73, target: 76 },
      { week: 'W50', completed: avgProgress, target: 82 },
    ];
  }, [yearlyGoals]);

  return (
    <div className="space-y-6">
      {/* 1) 14-Day Momentum Score Area Chart */}
      <StickerCard>
        <div className="mb-4">
          <h3 className="font-display text-xl font-bold">14-Day Momentum Score</h3>
          <p className="font-hand text-base text-[var(--ink-muted)]">
            Rolling daily consistency across tasks and habits
          </p>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={fourteenDayMomentum}>
              <CartesianGrid strokeDasharray="4 4" stroke="var(--bg-ruled-line)" />
              <XAxis dataKey="day" stroke="var(--ink)" fontSize={12} />
              <YAxis domain={[0, 100]} stroke="var(--ink)" fontSize={12} />
              <Tooltip contentStyle={TOOLTIP_STYLE} />
              <Area
                type="monotone"
                dataKey="score"
                name="Momentum %"
                stroke="#18181B"
                strokeWidth={2.5}
                fill="#FDE047"
                fillOpacity={0.85}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </StickerCard>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* 2) Focus Time by Category Bar Chart */}
        <StickerCard>
          <div className="mb-4">
            <h3 className="font-display text-xl font-bold">Focus Time by Category</h3>
            <p className="font-hand text-base text-[var(--ink-muted)]">
              Logged deep work minutes per life pillar
            </p>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={focusByCategory}>
                <CartesianGrid strokeDasharray="4 4" stroke="var(--bg-ruled-line)" />
                <XAxis dataKey="category" stroke="var(--ink)" fontSize={12} />
                <YAxis stroke="var(--ink)" fontSize={12} />
                <Tooltip contentStyle={TOOLTIP_STYLE} />
                <Bar
                  dataKey="minutes"
                  name="Minutes"
                  fill="#34D399"
                  stroke="#18181B"
                  strokeWidth={2}
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </StickerCard>

        {/* 3) Goal Completion Velocity Chart */}
        <StickerCard>
          <div className="mb-4">
            <h3 className="font-display text-xl font-bold">Goal Completion Velocity</h3>
            <p className="font-hand text-base text-[var(--ink-muted)]">
              Weekly actual progress vs. target trajectory (%)
            </p>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={velocityData}>
                <CartesianGrid strokeDasharray="4 4" stroke="var(--bg-ruled-line)" />
                <XAxis dataKey="week" stroke="var(--ink)" fontSize={12} />
                <YAxis domain={[0, 100]} stroke="var(--ink)" fontSize={12} />
                <Tooltip contentStyle={TOOLTIP_STYLE} />
                <Line
                  type="monotone"
                  dataKey="completed"
                  name="Actual %"
                  stroke="#7DD3FC"
                  strokeWidth={3.5}
                  dot={{ r: 5, fill: '#7DD3FC', stroke: '#18181B', strokeWidth: 2 }}
                />
                <Line
                  type="monotone"
                  dataKey="target"
                  name="Target %"
                  stroke="#18181B"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  dot={{ r: 3, fill: '#FDE047', stroke: '#18181B', strokeWidth: 1.5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </StickerCard>
      </div>
    </div>
  );
};

