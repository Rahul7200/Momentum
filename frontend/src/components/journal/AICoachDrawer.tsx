import React, { useState } from 'react';
import { CheckCircle2, ListPlus, Sparkles, Wand2 } from 'lucide-react';
import { getTodayISO, useMomentum } from '../../context/MomentumContext';
import { momentumApi } from '../../services/api';
import { Priority } from '../../types/momentum';
import { TagBadge } from '../ui/TagBadge';

interface GeneratedSubtask {
  title: string;
  priority: Priority;
  estimateMin: number;
}

export const AICoachDrawer: React.FC = () => {
  const {
    yearlyGoals,
    monthlyGoals,
    tasks,
    habits,
    dailyMomentumScore,
    addTask,
  } = useMomentum();

  const allGoals = [
    ...monthlyGoals.map((mg) => ({ id: mg.id, title: mg.title })),
    ...yearlyGoals.map((yg) => ({ id: yg.id, title: yg.title })),
  ];

  const [selectedGoalId, setSelectedGoalId] = useState<string>(allGoals[0]?.id ?? '');
  const [generatedTasks, setGeneratedTasks] = useState<GeneratedSubtask[]>([]);
  const [addedToTasks, setAddedToTasks] = useState(false);
  const [weeklySummary, setWeeklySummary] = useState<string | null>(null);

  const handleBreakDownGoal = async () => {
    const goal = allGoals.find((g) => g.id === selectedGoalId) ?? allGoals[0];
    const goalName = goal?.title ?? 'your active goal';

    const remote = await momentumApi.aiGoalBreakdown(goalName);
    if (remote && remote.tasks.length > 0) {
      setGeneratedTasks(
        remote.tasks.map((t) => ({
          title: t.title,
          priority: (t.priority === 'high' ? 'high' : t.priority === 'low' ? 'low' : 'medium') as Priority,
          estimateMin: t.time_estimate_min || 30,
        }))
      );
      setAddedToTasks(false);
      return;
    }

    setGeneratedTasks([
      {
        title: `Define acceptance criteria for "${goalName.slice(0, 32)}"`,
        priority: 'high',
        estimateMin: 25,
      },
      {
        title: `Block 90m deep work sprint on core deliverable`,
        priority: 'high',
        estimateMin: 90,
      },
      {
        title: `Audit blockers & dependencies with a quick checklist`,
        priority: 'medium',
        estimateMin: 20,
      },
      {
        title: `Ship milestone v1 & log review notes`,
        priority: 'medium',
        estimateMin: 45,
      },
    ]);
    setAddedToTasks(false);
  };

  const handleAddAllTasks = async () => {
    const today = getTodayISO();
    for (const item of generatedTasks) {
      await addTask({
        title: item.title,
        priority: item.priority,
        status: 'todo',
        dueDate: today,
        recurring: 'none',
        timeEstimateMin: item.estimateMin,
        timeLoggedMin: 0,
        goalId: selectedGoalId || undefined,
        tags: ['AI-Coach'],
      });
    }
    setAddedToTasks(true);
  };

  const handleGenerateReview = async () => {
    const remote = await momentumApi.aiWeeklyReview();
    if (remote) {
      setWeeklySummary(`${remote.summary} Next week's focus: ${remote.next_week_focus}`);
      return;
    }

    const completedTasks = tasks.filter((t) => t.status === 'done').length;
    const topHabit = habits.reduce(
      (best, h) => (h.streak > best.streak ? h : best),
      habits[0] ?? { name: 'Deep Work', streak: 0 }
    );

    setWeeklySummary(
      `Weekly Snapshot: Your Momentum Score sits at ${dailyMomentumScore}%. You've closed ${completedTasks} tasks so far and maintained a ${topHabit.streak}-day streak on "${topHabit.name}". Next week's leverage point: protect your 9–11 AM focus block and break down any at-risk monthly goals into 25-minute sprints.`
    );
  };

  return (
    <aside
      className="sticker-card bg-[var(--sticker-lavender)] p-5 text-[#18181B]"
      aria-label="AI Coach Drawer"
    >
      <div className="mb-4 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border-2 border-[#18181B] bg-white">
            <Sparkles className="h-4 w-4" />
          </span>
          <div>
            <h2 className="font-display text-lg font-bold">AI Coach Drawer</h2>
            <p className="font-hand text-base leading-none text-[#18181B]/80">
              Phase 2 Gemini-ready assistant
            </p>
          </div>
        </div>
        <TagBadge label="Beta" accent="yellow" />
      </div>

      <div className="space-y-5">
        {/* Card 1: Break Down a Goal into Tasks */}
        <div className="rounded-xl border-2 border-[#18181B] bg-white p-4 shadow-[3px_3px_0px_#18181B]">
          <div className="mb-2 flex items-center gap-2">
            <Wand2 className="h-4 w-4 shrink-0" />
            <h3 className="font-display text-sm font-bold">Break Down a Goal into Tasks</h3>
          </div>

          <select
            value={selectedGoalId}
            onChange={(e) => setSelectedGoalId(e.target.value)}
            aria-label="Select a goal to break down"
            className="mb-3 w-full rounded-lg border-2 border-[#18181B] bg-[#FAF8F5] px-2.5 py-2 text-xs font-bold text-[#18181B] focus:outline-none"
          >
            {allGoals.map((g) => (
              <option key={g.id} value={g.id}>
                {g.title}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={handleBreakDownGoal}
            className="sticker-btn w-full bg-[var(--sticker-yellow)] py-2 text-xs font-bold text-[#18181B]"
          >
            Generate 4 Actionable Tasks
          </button>

          {generatedTasks.length > 0 && (
            <div className="mt-3 space-y-2 border-t-2 border-[#18181B]/15 pt-3">
              {generatedTasks.map((gt, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between gap-2 rounded-lg border border-[#18181B] bg-[#FAF8F5] px-2.5 py-1.5 text-xs"
                >
                  <span className="font-semibold">{gt.title}</span>
                  <span className="shrink-0 font-mono-num text-[10px] font-bold">
                    {gt.estimateMin}m
                  </span>
                </div>
              ))}

              <button
                type="button"
                disabled={addedToTasks}
                onClick={handleAddAllTasks}
                className={`sticker-btn mt-2 flex w-full items-center justify-center gap-1.5 py-2 text-xs font-bold text-[#18181B] ${
                  addedToTasks ? 'bg-[#34D399]' : 'bg-[#7DD3FC]'
                }`}
              >
                {addedToTasks ? (
                  <>
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>Added 4 Tasks to /tasks!</span>
                  </>
                ) : (
                  <>
                    <ListPlus className="h-3.5 w-3.5" />
                    <span>Add All 4 to /tasks in 1 Click</span>
                  </>
                )}
              </button>
            </div>
          )}
        </div>

        {/* Card 2: Generate Weekly Review Summary */}
        <div className="rounded-xl border-2 border-[#18181B] bg-white p-4 shadow-[3px_3px_0px_#18181B]">
          <h3 className="mb-2 font-display text-sm font-bold">Generate Weekly Review Summary</h3>
          <button
            type="button"
            onClick={handleGenerateReview}
            className="sticker-btn w-full bg-[#34D399] py-2 text-xs font-bold text-[#18181B]"
          >
            Generate Weekly Review
          </button>

          {weeklySummary && (
            <div className="mt-3 rounded-lg border-2 border-dashed border-[#18181B] bg-[#FAF8F5] p-3 text-xs leading-relaxed font-medium text-[#18181B]">
              {weeklySummary}
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};

