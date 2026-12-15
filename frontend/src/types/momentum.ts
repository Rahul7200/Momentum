export type ThemeMode = 'light' | 'dark';

export type StickerAccent = 'yellow' | 'mint' | 'sky' | 'pink' | 'lavender' | 'coral' | 'white';

export type Priority = 'low' | 'medium' | 'high' | 'urgent';

export type TaskStatus = 'todo' | 'in_progress' | 'done';

export type RecurringFrequency = 'none' | 'daily' | 'weekly' | 'monthly';

export type GoalCategory = 'Career' | 'Health' | 'Learning' | 'Finance' | 'Creative';

export type MoodType = 'energized' | 'focused' | 'calm' | 'tired' | 'stressed';

export interface YearlyGoal {
  id: string;
  title: string;
  description: string;
  category: GoalCategory;
  year: number;
  progressPct: number;
  accent: StickerAccent;
  targetDate: string;
}

export interface MonthlyGoal {
  id: string;
  yearlyGoalId: string;
  title: string;
  month: string; // e.g. '2026-12'
  progressPct: number;
  status: 'on_track' | 'at_risk' | 'completed';
  accent: StickerAccent;
}

export interface WeeklyMilestone {
  id: string;
  monthlyGoalId: string;
  title: string;
  weekLabel: string; // e.g. 'Week 50'
  completed: boolean;
  dueDate: string;
}

export interface Subtask {
  id: string;
  title: string;
  done: boolean;
}

export interface Task {
  id: string;
  title: string;
  notes?: string;
  priority: Priority;
  status: TaskStatus;
  dueDate: string; // YYYY-MM-DD
  recurring: RecurringFrequency;
  timeEstimateMin: number;
  timeLoggedMin: number;
  goalId?: string;
  tags: string[];
  subtasks?: Subtask[];
}

export interface HabitHistoryEntry {
  date: string; // YYYY-MM-DD
  completed: boolean;
}

export interface Habit {
  id: string;
  name: string;
  icon: string;
  accent: StickerAccent;
  targetDaysPerWeek: number;
  streak: number;
  bestStreak: number;
  consistencyPct: number;
  completedToday: boolean;
  history: HabitHistoryEntry[];
}

export interface DailyMetric {
  date: string; // YYYY-MM-DD
  label: string; // e.g. 'Mon'
  tasksCompleted: number;
  focusMinutes: number;
  habitsCompleted: number;
  energyScore: number; // 1-10
  moodScore: number; // 1-5
}

export interface InsightAlert {
  id: string;
  type: 'streak' | 'warning' | 'milestone' | 'tip';
  title: string;
  message: string;
  accent: StickerAccent;
  createdAt: string;
}

export interface JournalEntry {
  id: string;
  date: string; // YYYY-MM-DD
  title: string;
  content: string;
  mood: MoodType;
  energy: number; // 1-5
  wins: string[];
  tags: string[];
  accent: StickerAccent;
}

