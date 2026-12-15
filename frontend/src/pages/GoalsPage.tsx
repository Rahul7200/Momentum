import React, { useState } from 'react';
import { Calendar, Flame, Plus, Target } from 'lucide-react';
import { BlankRoadmapDoodle } from '../assets/illustrations/EmptyStates';
import { useMomentum } from '../context/MomentumContext';
import { GoalModal } from '../components/goals/GoalModal';
import { MonthlyGoalCard } from '../components/goals/MonthlyGoalCard';
import { WeeklySprintsStrip } from '../components/goals/WeeklySprintsStrip';
import { YearlyGoalCard } from '../components/goals/YearlyGoalCard';

type GoalsViewTab = 'all' | 'yearly' | 'monthly' | 'weekly';

export const GoalsPage: React.FC = () => {
  const { yearlyGoals, monthlyGoals, weeklyMilestones, tasks } = useMomentum();
  const [activeTab, setActiveTab] = useState<GoalsViewTab>('all');
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="space-y-7">
      {/* Folder-Tab Switcher + New Goal / Milestone CTA */}
      <div className="flex flex-wrap items-end justify-between gap-3 border-b-2 border-[var(--ink)] pt-1">
        <div className="flex flex-wrap items-end gap-1.5" role="tablist" aria-label="Goals view filter">
          {(
            [
              { id: 'all', label: 'All Layers', icon: <Target className="h-3.5 w-3.5" /> },
              { id: 'yearly', label: 'Yearly Vision (2026)', icon: <Target className="h-3.5 w-3.5" /> },
              { id: 'monthly', label: 'Monthly Roadmap', icon: <Calendar className="h-3.5 w-3.5" /> },
              { id: 'weekly', label: 'Weekly Sprints', icon: <Flame className="h-3.5 w-3.5" /> },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`folder-tab text-xs font-bold sm:text-sm ${
                activeTab === tab.id ? 'folder-tab-active' : 'hover:bg-[var(--bg-card)]'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="sticker-btn mb-2 inline-flex items-center gap-1.5 bg-[var(--sticker-mint)] px-3.5 py-2 text-xs font-bold text-[#18181B]"
        >
          <Plus className="h-4 w-4 stroke-[2.5]" />
          <span>New Goal / Milestone</span>
        </button>
      </div>

      {/* Weekly Sprints Strip */}
      {(activeTab === 'all' || activeTab === 'weekly') && <WeeklySprintsStrip />}

      {/* Monthly Roadmap */}
      {(activeTab === 'all' || activeTab === 'monthly') && (
        <section className="space-y-4">
          <h2 className="font-display text-2xl font-bold">Monthly Roadmap (December 2026)</h2>
          {monthlyGoals.length === 0 ? (
            <div className="sticker-card">
              <BlankRoadmapDoodle />
            </div>
          ) : (
            <div className="grid gap-x-5 gap-y-10 pt-2 md:grid-cols-2 lg:grid-cols-3">
              {monthlyGoals.map((mg) => {
                const parentYearly = yearlyGoals.find((yg) => yg.id === mg.yearlyGoalId);
                const linkedMilestoneCount = weeklyMilestones.filter(
                  (wm) => wm.monthlyGoalId === mg.id
                ).length;
                const linkedTaskCount = tasks.filter((t) => t.goalId === mg.id).length;

                return (
                  <MonthlyGoalCard
                    key={mg.id}
                    goal={mg}
                    parentYearlyGoal={parentYearly}
                    linkedMilestoneCount={linkedMilestoneCount}
                    linkedTaskCount={linkedTaskCount}
                  />
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* Yearly Vision (2026) */}
      {(activeTab === 'all' || activeTab === 'yearly') && (
        <section className="space-y-4">
          <h2 className="font-display text-2xl font-bold">Yearly Vision (2026)</h2>
          {yearlyGoals.length === 0 ? (
            <div className="sticker-card">
              <BlankRoadmapDoodle />
            </div>
          ) : (
            <div className="grid gap-x-6 gap-y-10 pt-2 md:grid-cols-2">
              {yearlyGoals.map((yg) => (
                <YearlyGoalCard
                  key={yg.id}
                  goal={yg}
                  childMonthlyGoals={monthlyGoals.filter((mg) => mg.yearlyGoalId === yg.id)}
                />
              ))}
            </div>
          )}
        </section>
      )}

      <GoalModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
};
