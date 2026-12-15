import React from 'react';
import { AlertTriangle, Clock, Flame, Sparkles, TrendingDown } from 'lucide-react';
import { useMomentum } from '../../context/MomentumContext';
import { StickerCard } from '../ui/StickerCard';
import { TagBadge } from '../ui/TagBadge';
import { WashiTape } from '../ui/WashiTape';

export const InsightsFeed: React.FC = () => {
  const { insights, habits, dailyMetrics } = useMomentum();

  const topHabit = habits.reduce(
    (best, h) => (h.streak > best.streak ? h : best),
    habits[0] ?? { name: 'Deep Work', streak: 0 }
  );

  const weekendAvg =
    dailyMetrics
      .filter((d) => d.label === 'Sat' || d.label === 'Sun')
      .reduce((acc, d) => acc + d.focusMinutes, 0) / 2;

  const weekdayAvg =
    dailyMetrics
      .filter((d) => d.label !== 'Sat' && d.label !== 'Sun')
      .reduce((acc, d) => acc + d.focusMinutes, 0) /
    Math.max(1, dailyMetrics.filter((d) => d.label !== 'Sat' && d.label !== 'Sun').length);

  const ruleAlerts = [
    {
      id: 'rule-peak',
      badge: 'PEAK FOCUS HOURS',
      accent: 'yellow' as const,
      icon: <Clock className="h-4 w-4" />,
      title: '9:00 AM – 11:30 AM is your Golden Window',
      message:
        '72% of your high-priority tasks are completed before noon. Protect this block from meetings.',
    },
    {
      id: 'rule-weekend',
      badge: 'WEEKEND PATTERN',
      accent: 'sky' as const,
      icon: <TrendingDown className="h-4 w-4" />,
      title: `Weekend Focus Dip (${Math.round(weekendAvg)}m vs ${Math.round(weekdayAvg)}m)`,
      message:
        'Weekend output drops by ~40%—great for recovery, or schedule 1 light review sprint on Sunday.',
    },
    {
      id: 'rule-streak',
      badge: 'STREAK MILESTONE',
      accent: 'mint' as const,
      icon: <Flame className="h-4 w-4" />,
      title: `${topHabit.name}: ${topHabit.streak}-Day Active Streak`,
      message:
        'Consistency above 85% correlates with +22% higher daily energy scores in your notebook.',
    },
    ...insights.map((ins) => ({
      id: ins.id,
      badge: ins.type.toUpperCase(),
      accent: ins.accent,
      icon:
        ins.type === 'warning' ? (
          <AlertTriangle className="h-4 w-4" />
        ) : (
          <Sparkles className="h-4 w-4" />
        ),
      title: ins.title,
      message: ins.message,
    })),
  ];

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h3 className="font-display text-xl font-bold">Rule-Based Intelligence Feed</h3>
          <p className="font-hand text-base text-[var(--ink-muted)]">
            Structured pattern alerts ready for FastAPI analytics engine
          </p>
        </div>
        <TagBadge label="Engine v1" accent="lavender" />
      </div>

      <div className="grid gap-x-5 gap-y-10 pt-2 md:grid-cols-2 lg:grid-cols-3">
        {ruleAlerts.map((alert) => (
          <div key={alert.id} className="relative">
            <WashiTape label={alert.badge} accent={alert.accent} position="top-left" />
            <StickerCard className="h-full pt-6">
              <div className="mb-2 flex items-center gap-2">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border-2 border-[var(--ink)] bg-[var(--bg-paper)]">
                  {alert.icon}
                </span>
                <h4 className="font-display text-sm font-bold leading-snug">{alert.title}</h4>
              </div>
              <p className="text-xs leading-relaxed text-[var(--ink-muted)]">{alert.message}</p>
            </StickerCard>
          </div>
        ))}
      </div>
    </section>
  );
};

