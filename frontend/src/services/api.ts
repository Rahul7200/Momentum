import {
  mockDailyMetrics,
  mockHabits,
  mockInsightAlerts,
  mockJournalEntries,
  mockMonthlyGoals,
  mockTasks,
  mockWeeklyMilestones,
  mockYearlyGoals,
} from '../data/mockData';
import {
  DailyMetric,
  GoalCategory,
  Habit,
  HabitHistoryEntry,
  InsightAlert,
  JournalEntry,
  MonthlyGoal,
  MoodType,
  Priority,
  RecurringFrequency,
  StickerAccent,
  Task,
  TaskStatus,
  WeeklyMilestone,
  YearlyGoal,
} from '../types/momentum';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8000/api/v1';

export interface MomentumBootstrapPayload {
  yearlyGoals: YearlyGoal[];
  monthlyGoals: MonthlyGoal[];
  weeklyMilestones: WeeklyMilestone[];
  tasks: Task[];
  habits: Habit[];
  dailyMetrics: DailyMetric[];
  insights: InsightAlert[];
  journalEntries: JournalEntry[];
  dailyMomentumScore?: number;
  rolloverCount?: number;
  offlineFallback?: boolean;
}

export interface AnalyticsSummaryPayload {
  windowDays: number;
  averageMomentumScore: number;
  totalFocusMinutes: number;
  dailyTrend: Array<{
    date: string;
    momentumScore: number;
    tasksCompleted: number;
    habitsCompleted: number;
    focusMinutes: number;
  }>;
  focusByCategory: Array<{ category: string; minutes: number }>;
  goalVelocity: Array<{
    id: string;
    title: string;
    category: string;
    progress: number;
    status: string;
  }>;
}

export interface AIBreakdownResponse {
  goal_title: string;
  source: string;
  tasks: Array<{ title: string; priority: string; time_estimate_min: number }>;
}

export interface AIWeeklyReviewResponse {
  source: string;
  summary: string;
  wins: string[];
  next_week_focus: string;
}

export interface BackupResponse {
  status: string;
  backupFile: string;
  totalBackups: number;
}

const CATEGORY_ACCENT: Record<string, StickerAccent> = {
  Career: 'yellow',
  Health: 'mint',
  Learning: 'sky',
  Finance: 'lavender',
  Creative: 'pink',
};

function accentForCategory(category?: string): StickerAccent {
  return (category && CATEGORY_ACCENT[category]) || 'yellow';
}

function todayISO(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function mapPriorityFromBackend(p?: string): Priority {
  if (p === 'high' || p === 'urgent' || p === 'low') return p;
  return 'medium';
}

function mapPriorityToBackend(p?: Priority): string {
  if (p === 'medium') return 'med';
  if (p === 'urgent') return 'high';
  return p ?? 'med';
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapYearlyGoal(raw: any): YearlyGoal {
  const category = (raw.category || 'Career') as GoalCategory;
  const year = Number(raw.year ?? 2026);
  return {
    id: raw.id,
    title: raw.title,
    description: raw.description ?? '',
    category,
    year,
    progressPct: Number(raw.progress ?? raw.progressPct ?? 0),
    accent: accentForCategory(category),
    targetDate: `${year}-12-31`,
  };
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapMonthlyGoal(raw: any): MonthlyGoal {
  return {
    id: raw.id,
    yearlyGoalId: raw.yearlyGoalId ?? '',
    title: raw.title,
    month: raw.month ?? 'December',
    progressPct: Number(raw.progress ?? raw.progressPct ?? 0),
    status: (raw.status ?? 'on_track') as MonthlyGoal['status'],
    accent: accentForCategory(raw.category),
  };
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapWeeklyMilestone(raw: any): WeeklyMilestone {
  return {
    id: raw.id,
    monthlyGoalId: raw.monthlyGoalId ?? '',
    title: raw.title,
    weekLabel: raw.weekLabel ?? 'Week 50',
    completed: Boolean(raw.completed),
    dueDate: todayISO(),
  };
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapTask(raw: any): Task {
  return {
    id: raw.id,
    title: raw.title,
    notes: raw.notes ?? '',
    priority: mapPriorityFromBackend(raw.priority),
    status: (raw.status ?? 'todo') as TaskStatus,
    dueDate: raw.dueDate ?? todayISO(),
    recurring: (raw.recurring || 'none') as RecurringFrequency,
    timeEstimateMin: Number(raw.timeEstimateMin ?? 30),
    timeLoggedMin: Number(raw.timeLoggedMin ?? 0),
    goalId: raw.goalId ?? undefined,
    tags: raw.tag ? [raw.tag] : ['General'],
    subtasks: Array.isArray(raw.subtasks)
      ? raw.subtasks.map((s: { id: string; title: string; completed?: boolean; done?: boolean }) => ({
          id: s.id,
          title: s.title,
          done: Boolean(s.completed ?? s.done),
        }))
      : [],
  };
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapHabit(raw: any): Habit {
  const logs: Array<{ logDate: string; status: string }> = Array.isArray(raw.logs) ? raw.logs : [];
  const completedSet = new Set(logs.filter((l) => l.status === 'completed').map((l) => l.logDate));
  const history: HabitHistoryEntry[] = Array.from({ length: 14 }).map((_, idx) => {
    const d = new Date();
    d.setDate(d.getDate() - (13 - idx));
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    const iso = `${y}-${m}-${day}`;
    return { date: iso, completed: completedSet.has(iso) };
  });

  return {
    id: raw.id,
    name: raw.name,
    icon: raw.category === 'Health' ? 'footprints' : 'sparkles',
    accent: accentForCategory(raw.category),
    targetDaysPerWeek: 5,
    streak: Number(raw.streak ?? 0),
    bestStreak: Number(raw.bestStreak ?? 0),
    consistencyPct: Number(raw.consistencyPct ?? 0),
    completedToday: Boolean(raw.completedToday),
    history,
  };
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapInsight(raw: any): InsightAlert {
  const typeMap: Record<string, InsightAlert['type']> = {
    warning: 'warning',
    celebration: 'streak',
    tip: 'tip',
  };
  const accentMap: Record<string, StickerAccent> = {
    warning: 'coral',
    celebration: 'mint',
    tip: 'lavender',
  };
  return {
    id: raw.id,
    type: typeMap[raw.type] ?? 'tip',
    title: raw.title,
    message: raw.message,
    accent: accentMap[raw.type] ?? 'yellow',
    createdAt: todayISO(),
  };
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapJournalEntry(raw: any): JournalEntry {
  const mood = (raw.mood || 'focused') as MoodType;
  return {
    id: raw.id,
    date: raw.entryDate ?? todayISO(),
    title: raw.tomorrowPriority ? `Focus: ${raw.tomorrowPriority.slice(0, 40)}` : 'Daily Reflection',
    content: raw.notes || raw.blocker || raw.win || '',
    mood,
    energy: mood === 'energized' ? 5 : mood === 'focused' ? 4 : mood === 'calm' ? 4 : 3,
    wins: raw.win ? [raw.win] : [],
    tags: raw.blocker ? ['Reflection', 'Blocker'] : ['Reflection'],
    accent: mood === 'energized' ? 'yellow' : mood === 'calm' ? 'mint' : 'lavender',
  };
}

function mapDailyTrend(trend: AnalyticsSummaryPayload['dailyTrend']): DailyMetric[] {
  if (!trend || trend.length === 0) return structuredClone(mockDailyMetrics);
  return trend.map((item) => {
    const dt = new Date(`${item.date}T00:00:00`);
    const label = Number.isNaN(dt.getTime())
      ? item.date.slice(5)
      : dt.toLocaleDateString('en-US', { weekday: 'short' });
    return {
      date: item.date,
      label,
      tasksCompleted: item.tasksCompleted,
      focusMinutes: item.focusMinutes,
      habitsCompleted: item.habitsCompleted,
      energyScore: Math.max(1, Math.min(10, Math.round(item.momentumScore / 10))),
      moodScore: Math.max(1, Math.min(5, Math.round(item.momentumScore / 20))),
    };
  });
}

async function requestJson<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json', ...(init?.headers ?? {}) },
    ...init,
  });
  if (!res.ok) {
    throw new Error(`API ${res.status}: ${res.statusText}`);
  }
  return (await res.json()) as T;
}

export const momentumApi = {
  async fetchBootstrap(): Promise<MomentumBootstrapPayload> {
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const [dashboard, allTasks, summary, insights, journal] = await Promise.all([
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        requestJson<any>('/dashboard'),
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        requestJson<any[]>('/tasks'),
        requestJson<AnalyticsSummaryPayload>('/analytics/summary?days=14'),
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        requestJson<any[]>('/analytics/insights'),
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        requestJson<any[]>('/journal'),
      ]);

      return {
        yearlyGoals: (dashboard.yearlyGoals ?? []).map(mapYearlyGoal),
        monthlyGoals: (dashboard.monthlyGoals ?? []).map(mapMonthlyGoal),
        weeklyMilestones: (dashboard.weeklyMilestones ?? []).map(mapWeeklyMilestone),
        tasks: allTasks.map(mapTask),
        habits: (dashboard.habits ?? []).map(mapHabit),
        dailyMetrics: mapDailyTrend(summary.dailyTrend),
        insights: insights.map(mapInsight),
        journalEntries: journal.map(mapJournalEntry),
        dailyMomentumScore: dashboard.dailyMomentumScore,
        rolloverCount: dashboard.rolloverCount,
        offlineFallback: false,
      };
    } catch (err) {
      console.warn('Backend unreachable, falling back to mockData.ts:', err);
      return {
        yearlyGoals: structuredClone(mockYearlyGoals),
        monthlyGoals: structuredClone(mockMonthlyGoals),
        weeklyMilestones: structuredClone(mockWeeklyMilestones),
        tasks: structuredClone(mockTasks),
        habits: structuredClone(mockHabits),
        dailyMetrics: structuredClone(mockDailyMetrics),
        insights: structuredClone(mockInsightAlerts),
        journalEntries: structuredClone(mockJournalEntries),
        offlineFallback: true,
      };
    }
  },

  async fetchYearlyGoals(): Promise<YearlyGoal[]> {
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const data = await requestJson<any[]>('/goals/yearly');
      return data.map(mapYearlyGoal);
    } catch {
      return structuredClone(mockYearlyGoals);
    }
  },

  async createYearlyGoal(goal: Omit<YearlyGoal, 'id'>): Promise<YearlyGoal> {
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const data = await requestJson<any>('/goals/yearly', {
        method: 'POST',
        body: JSON.stringify({
          title: goal.title,
          description: goal.description,
          category: goal.category,
          quarter: 'Q4 2026',
          year: goal.year,
        }),
      });
      return mapYearlyGoal(data);
    } catch {
      return { ...goal, id: `yg-${Date.now()}` };
    }
  },

  async fetchMonthlyGoals(): Promise<MonthlyGoal[]> {
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const data = await requestJson<any[]>('/goals/monthly');
      return data.map(mapMonthlyGoal);
    } catch {
      return structuredClone(mockMonthlyGoals);
    }
  },

  async createMonthlyGoal(goal: Omit<MonthlyGoal, 'id'>): Promise<MonthlyGoal> {
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const data = await requestJson<any>('/goals/monthly', {
        method: 'POST',
        body: JSON.stringify({
          title: goal.title,
          month: goal.month,
          category: 'Career',
          status: goal.status,
          yearlyGoalId: goal.yearlyGoalId || null,
        }),
      });
      return mapMonthlyGoal(data);
    } catch {
      return { ...goal, id: `mg-${Date.now()}` };
    }
  },

  async createWeeklyMilestone(milestone: Omit<WeeklyMilestone, 'id'>): Promise<WeeklyMilestone> {
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const data = await requestJson<any>('/goals/milestones', {
        method: 'POST',
        body: JSON.stringify({
          title: milestone.title,
          weekLabel: milestone.weekLabel,
          completed: milestone.completed,
          monthlyGoalId: milestone.monthlyGoalId || null,
        }),
      });
      return mapWeeklyMilestone(data);
    } catch {
      return { ...milestone, id: `wm-${Date.now()}` };
    }
  },

  async toggleWeeklyMilestone(milestoneId: string): Promise<WeeklyMilestone | null> {
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const data = await requestJson<any>(`/goals/milestones/${milestoneId}/toggle`, {
        method: 'PATCH',
      });
      return mapWeeklyMilestone(data);
    } catch {
      return null;
    }
  },

  async fetchTasks(): Promise<Task[]> {
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const data = await requestJson<any[]>('/tasks');
      return data.map(mapTask);
    } catch {
      return structuredClone(mockTasks);
    }
  },

  async createTask(task: Omit<Task, 'id'>): Promise<Task> {
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const data = await requestJson<any>('/tasks', {
        method: 'POST',
        body: JSON.stringify({
          title: task.title,
          notes: task.notes ?? '',
          priority: mapPriorityToBackend(task.priority),
          status: task.status,
          dueDate: task.dueDate,
          recurring: task.recurring === 'none' ? null : task.recurring,
          tag: task.tags?.[0] ?? 'General',
          goalId: task.goalId ?? null,
          timeEstimateMin: task.timeEstimateMin ?? 30,
        }),
      });
      return mapTask(data);
    } catch {
      return { ...task, id: `t-${Date.now()}` };
    }
  },

  async quickCaptureTask(rawInput: string): Promise<Task | null> {
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const data = await requestJson<any>('/tasks/quick-capture', {
        method: 'POST',
        body: JSON.stringify({ rawInput }),
      });
      return mapTask(data);
    } catch {
      return null;
    }
  },

  async rolloverTasks(): Promise<Task[] | null> {
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const data = await requestJson<any[]>('/tasks/rollover', {
        method: 'POST',
      });
      return data.map(mapTask);
    } catch {
      return null;
    }
  },

  async updateTask(task: Task): Promise<Task> {
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const data = await requestJson<any>(`/tasks/${task.id}`, {
        method: 'PATCH',
        body: JSON.stringify({
          title: task.title,
          notes: task.notes ?? '',
          priority: mapPriorityToBackend(task.priority),
          status: task.status,
          dueDate: task.dueDate,
          recurring: task.recurring === 'none' ? null : task.recurring,
          tag: task.tags?.[0] ?? 'General',
          goalId: task.goalId ?? null,
          timeEstimateMin: task.timeEstimateMin,
        }),
      });
      return mapTask(data);
    } catch {
      return structuredClone(task);
    }
  },

  async logFocusSession(taskId: string, durationMin = 1, category?: string): Promise<Task | null> {
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const data = await requestJson<any>(`/tasks/${taskId}/focus`, {
        method: 'POST',
        body: JSON.stringify({ durationMin, category: category ?? null }),
      });
      return mapTask(data);
    } catch {
      return null;
    }
  },

  async deleteTask(taskId: string): Promise<boolean> {
    try {
      await requestJson(`/tasks/${taskId}`, { method: 'DELETE' });
      return true;
    } catch {
      return false;
    }
  },

  async fetchHabits(): Promise<Habit[]> {
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const data = await requestJson<any[]>('/habits');
      return data.map(mapHabit);
    } catch {
      return structuredClone(mockHabits);
    }
  },

  async createHabit(input: { name: string; category?: string }): Promise<Habit | null> {
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const data = await requestJson<any>('/habits', {
        method: 'POST',
        body: JSON.stringify({ name: input.name, category: input.category ?? 'Focus' }),
      });
      return mapHabit(data);
    } catch {
      return null;
    }
  },

  async toggleHabitToday(habitId: string): Promise<Habit | null> {
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const data = await requestJson<any>(`/habits/${habitId}/toggle`, {
        method: 'POST',
        body: JSON.stringify({}),
      });
      return mapHabit(data);
    } catch {
      return null;
    }
  },

  async fetchAnalyticsSummary(days = 14): Promise<AnalyticsSummaryPayload | null> {
    try {
      return await requestJson<AnalyticsSummaryPayload>(`/analytics/summary?days=${days}`);
    } catch {
      return null;
    }
  },

  async fetchInsights(): Promise<InsightAlert[]> {
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const data = await requestJson<any[]>('/analytics/insights');
      return data.map(mapInsight);
    } catch {
      return structuredClone(mockInsightAlerts);
    }
  },

  async fetchJournalEntries(): Promise<JournalEntry[]> {
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const data = await requestJson<any[]>('/journal');
      return data.map(mapJournalEntry);
    } catch {
      return structuredClone(mockJournalEntries);
    }
  },

  async createJournalEntry(entry: Omit<JournalEntry, 'id'>): Promise<JournalEntry> {
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const data = await requestJson<any>('/journal', {
        method: 'POST',
        body: JSON.stringify({
          entryDate: entry.date,
          mood: entry.mood,
          win: entry.wins?.[0] ?? '',
          blocker: '',
          tomorrowPriority: entry.title,
          notes: entry.content,
        }),
      });
      return mapJournalEntry(data);
    } catch {
      return { ...entry, id: `j-${Date.now()}` };
    }
  },

  async aiGoalBreakdown(goalTitle: string, category = 'Career'): Promise<AIBreakdownResponse | null> {
    try {
      return await requestJson<AIBreakdownResponse>('/ai/breakdown', {
        method: 'POST',
        body: JSON.stringify({ goal_title: goalTitle, category }),
      });
    } catch {
      return null;
    }
  },

  async aiWeeklyReview(): Promise<AIWeeklyReviewResponse | null> {
    try {
      return await requestJson<AIWeeklyReviewResponse>('/ai/weekly-review', {
        method: 'POST',
      });
    } catch {
      return null;
    }
  },

  async backupDatabase(): Promise<BackupResponse> {
    return await requestJson<BackupResponse>('/system/backup', {
      method: 'POST',
    });
  },
};
