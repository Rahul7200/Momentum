import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import confetti from 'canvas-confetti';
import { momentumApi } from '../services/api';
import {
  DailyMetric,
  Habit,
  InsightAlert,
  JournalEntry,
  MonthlyGoal,
  Priority,
  Task,
  TaskStatus,
  ThemeMode,
  WeeklyMilestone,
  YearlyGoal,
} from '../types/momentum';

export const POMODORO_SECONDS = 25 * 60;

export interface ParsedTaskPreview {
  title: string;
  priority: Priority;
  dueDate: string;
  tags: string[];
}

export function getTodayISO(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getTomorrowISO(): string {
  const now = new Date();
  now.setDate(now.getDate() + 1);
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function parseTaskInput(rawInput: string): ParsedTaskPreview {
  let text = rawInput.trim();

  // Extract priority (!urgent, !high, !med, !medium, !low)
  let priority: Priority = 'medium';
  const priorityMatch = text.match(/(?:^|\s)!(urgent|high|med|medium|low)\b/i);
  if (priorityMatch) {
    const token = priorityMatch[1].toLowerCase();
    if (token === 'urgent') priority = 'urgent';
    else if (token === 'high') priority = 'high';
    else if (token === 'low') priority = 'low';
    else priority = 'medium';
    text = text.replace(priorityMatch[0], ' ');
  }

  // Extract date keywords (today / tomorrow)
  let dueDate = getTodayISO();
  const dateMatch = text.match(/(?:^|\s)(today|tomorrow)\b/i);
  if (dateMatch) {
    dueDate = dateMatch[1].toLowerCase() === 'tomorrow' ? getTomorrowISO() : getTodayISO();
    text = text.replace(dateMatch[0], ' ');
  }

  // Extract #GoalTag hashtags
  const tags: string[] = [];
  const tagRegex = /(?:^|\s)#([a-zA-Z0-9_-]+)/g;
  let match: RegExpExecArray | null;
  while ((match = tagRegex.exec(text)) !== null) {
    tags.push(match[1]);
  }
  text = text.replace(/(?:^|\s)#[a-zA-Z0-9_-]+/g, ' ');

  const cleanTitle = text.replace(/\s+/g, ' ').trim();

  return {
    title: cleanTitle,
    priority,
    dueDate,
    tags,
  };
}

interface MomentumContextValue {
  theme: ThemeMode;
  toggleTheme: () => void;
  loading: boolean;
  yearlyGoals: YearlyGoal[];
  monthlyGoals: MonthlyGoal[];
  weeklyMilestones: WeeklyMilestone[];
  tasks: Task[];
  habits: Habit[];
  dailyMetrics: DailyMetric[];
  insights: InsightAlert[];
  journalEntries: JournalEntry[];
  quickCaptureOpen: boolean;
  setQuickCaptureOpen: (open: boolean) => void;
  dailyMomentumScore: number;
  overdueTaskCount: number;
  activeFocusTask: Task | null;
  secondsLeft: number;
  isRunning: boolean;
  startFocus: (task: Task) => void;
  toggleFocus: () => void;
  resetFocus: () => void;
  toggleTaskStatus: (taskId: string) => void;
  setTaskStatus: (taskId: string, status: TaskStatus) => void;
  addTask: (task: Omit<Task, 'id'>) => Promise<Task>;
  updateTask: (task: Task) => void;
  deleteTask: (taskId: string) => Promise<void>;
  parseAndAddTask: (rawInput: string) => Promise<Task | null>;
  rolloverYesterdayTasks: () => number;
  toggleHabitToday: (habitId: string) => Promise<void>;
  addHabit: (input: { name: string; targetDaysPerWeek: number; accent: Habit['accent'] }) => void;
  toggleWeeklyMilestone: (milestoneId: string) => void;
  addYearlyGoal: (goal: Omit<YearlyGoal, 'id'>) => void;
  addMonthlyGoal: (goal: Omit<MonthlyGoal, 'id'>) => void;
  addWeeklyMilestone: (milestone: Omit<WeeklyMilestone, 'id'>) => void;
  addJournalEntry: (entry: Omit<JournalEntry, 'id'>) => Promise<void>;
  backupDatabase: () => Promise<string>;
}

const MomentumContext = createContext<MomentumContextValue | undefined>(undefined);

export const MomentumProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    const saved = localStorage.getItem('momentum-theme');
    return saved === 'dark' ? 'dark' : 'light';
  });

  const [loading, setLoading] = useState(true);
  const [yearlyGoals, setYearlyGoals] = useState<YearlyGoal[]>([]);
  const [monthlyGoals, setMonthlyGoals] = useState<MonthlyGoal[]>([]);
  const [weeklyMilestones, setWeeklyMilestones] = useState<WeeklyMilestone[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [habits, setHabits] = useState<Habit[]>([]);
  const [dailyMetrics, setDailyMetrics] = useState<DailyMetric[]>([]);
  const [insights, setInsights] = useState<InsightAlert[]>([]);
  const [journalEntries, setJournalEntries] = useState<JournalEntry[]>([]);
  const [backendScore, setBackendScore] = useState<number | null>(null);
  const [quickCaptureOpen, setQuickCaptureOpen] = useState(false);

  // 25-minute Pomodoro Focus Timer state
  const [activeFocusTaskId, setActiveFocusTaskId] = useState<string | null>(null);
  const [secondsLeft, setSecondsLeft] = useState<number>(POMODORO_SECONDS);
  const [isRunning, setIsRunning] = useState<boolean>(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('momentum-theme', theme);
  }, [theme]);

  const syncFromBackend = useCallback(async () => {
    const data = await momentumApi.fetchBootstrap();
    setYearlyGoals(data.yearlyGoals);
    setMonthlyGoals(data.monthlyGoals);
    setWeeklyMilestones(data.weeklyMilestones);
    setTasks(data.tasks);
    setHabits(data.habits);
    setDailyMetrics(data.dailyMetrics);
    setInsights(data.insights);
    setJournalEntries(data.journalEntries);
    if (typeof data.dailyMomentumScore === 'number') {
      setBackendScore(data.dailyMomentumScore);
    }
  }, []);

  useEffect(() => {
    let active = true;
    momentumApi
      .fetchBootstrap()
      .then((data) => {
        if (!active) return;
        setYearlyGoals(data.yearlyGoals);
        setMonthlyGoals(data.monthlyGoals);
        setWeeklyMilestones(data.weeklyMilestones);
        setTasks(data.tasks);
        setHabits(data.habits);
        setDailyMetrics(data.dailyMetrics);
        setInsights(data.insights);
        setJournalEntries(data.journalEntries);
        if (typeof data.dailyMomentumScore === 'number') {
          setBackendScore(data.dailyMomentumScore);
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const triggerConfetti = useCallback(() => {
    confetti({
      particleCount: 45,
      spread: 60,
      origin: { y: 0.72 },
      colors: ['#FDE047', '#34D399', '#7DD3FC', '#F472B6', '#DDD6FE'],
    });
  }, []);

  // Pomodoro tick effect: logs 1 minute to activeFocusTask every 60s elapsed & persists to backend
  useEffect(() => {
    if (!isRunning) return;

    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setIsRunning(false);
          triggerConfetti();
          return POMODORO_SECONDS;
        }
        const next = prev - 1;
        if ((POMODORO_SECONDS - next) % 60 === 0 && activeFocusTaskId) {
          setTasks((prevTasks) =>
            prevTasks.map((t) =>
              t.id === activeFocusTaskId
                ? { ...t, timeLoggedMin: t.timeLoggedMin + 1 }
                : t
            )
          );
          void momentumApi.logFocusSession(activeFocusTaskId, 1);
        }
        return next;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [isRunning, activeFocusTaskId, triggerConfetti]);

  const activeFocusTask = useMemo(
    () => tasks.find((t) => t.id === activeFocusTaskId) ?? null,
    [tasks, activeFocusTaskId]
  );

  const startFocus = useCallback((task: Task) => {
    setActiveFocusTaskId(task.id);
    setSecondsLeft(POMODORO_SECONDS);
    setIsRunning(true);
  }, []);

  const toggleFocus = useCallback(() => {
    setIsRunning((prev) => !prev);
  }, []);

  const resetFocus = useCallback(() => {
    setIsRunning(false);
    setSecondsLeft(POMODORO_SECONDS);
    setActiveFocusTaskId(null);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const toggleTaskStatus = (taskId: string) => {
    const existing = tasks.find((t) => t.id === taskId);
    if (!existing) return;
    const nextStatus: TaskStatus = existing.status === 'done' ? 'todo' : 'done';
    if (nextStatus === 'done') triggerConfetti();

    const optimistic = { ...existing, status: nextStatus };
    setTasks((prev) => prev.map((t) => (t.id === taskId ? optimistic : t)));

    void momentumApi.updateTask(optimistic).then(() => {
      void syncFromBackend();
    });
  };

  const setTaskStatus = (taskId: string, status: TaskStatus) => {
    const existing = tasks.find((t) => t.id === taskId);
    if (!existing) return;
    if (status === 'done' && existing.status !== 'done') triggerConfetti();

    const optimistic = { ...existing, status };
    setTasks((prev) => prev.map((t) => (t.id === taskId ? optimistic : t)));

    void momentumApi.updateTask(optimistic).then(() => {
      void syncFromBackend();
    });
  };

  const addTask = async (taskInput: Omit<Task, 'id'>): Promise<Task> => {
    const created = await momentumApi.createTask(taskInput);
    setTasks((prev) => [created, ...prev]);
    void syncFromBackend();
    return created;
  };

  const updateTask = useCallback(
    (updatedTask: Task) => {
      setTasks((prev) => prev.map((t) => (t.id === updatedTask.id ? updatedTask : t)));
      void momentumApi.updateTask(updatedTask).then(() => {
        void syncFromBackend();
      });
    },
    [syncFromBackend]
  );

  const deleteTask = useCallback(
    async (taskId: string) => {
      setTasks((prev) => prev.filter((t) => t.id !== taskId));
      await momentumApi.deleteTask(taskId);
      void syncFromBackend();
    },
    [syncFromBackend]
  );

  const parseAndAddTask = async (rawInput: string): Promise<Task | null> => {
    const trimmed = rawInput.trim();
    if (!trimmed) return null;

    // Try backend natural-language quick-capture first
    const backendCreated = await momentumApi.quickCaptureTask(trimmed);
    if (backendCreated) {
      setTasks((prev) => [backendCreated, ...prev]);
      void syncFromBackend();
      return backendCreated;
    }

    // Offline fallback parser
    const parsed = parseTaskInput(trimmed);
    if (!parsed.title) return null;

    const matchedGoal =
      monthlyGoals.find((mg) =>
        parsed.tags.some((tag) => mg.title.toLowerCase().includes(tag.toLowerCase()))
      ) ??
      yearlyGoals.find((yg) =>
        parsed.tags.some((tag) => yg.title.toLowerCase().includes(tag.toLowerCase()))
      );

    return addTask({
      title: parsed.title,
      priority: parsed.priority,
      status: 'todo',
      dueDate: parsed.dueDate,
      recurring: 'none',
      timeEstimateMin: 30,
      timeLoggedMin: 0,
      goalId: matchedGoal?.id,
      tags: parsed.tags.length > 0 ? parsed.tags : ['Quick'],
    });
  };

  const todayISO = getTodayISO();

  const overdueTaskCount = useMemo(
    () => tasks.filter((t) => t.status !== 'done' && t.dueDate < todayISO).length,
    [tasks, todayISO]
  );

  const rolloverYesterdayTasks = useCallback((): number => {
    let moved = 0;
    setTasks((prev) =>
      prev.map((t) => {
        if (t.status !== 'done' && t.dueDate < todayISO) {
          moved += 1;
          return { ...t, dueDate: todayISO };
        }
        return t;
      })
    );
    void momentumApi.rolloverTasks().then((rolled) => {
      if (rolled) {
        void syncFromBackend();
      }
    });
    return moved;
  }, [todayISO, syncFromBackend]);

  const toggleHabitToday = async (habitId: string) => {
    const existing = habits.find((h) => h.id === habitId);
    const willComplete = existing ? !existing.completedToday : true;
    if (willComplete) triggerConfetti();

    const updated = await momentumApi.toggleHabitToday(habitId);
    if (updated) {
      setHabits((prev) => prev.map((h) => (h.id === habitId ? updated : h)));
      void syncFromBackend();
      return;
    }

    // Offline fallback
    setHabits((prev) =>
      prev.map((habit) => {
        if (habit.id !== habitId) return habit;
        const nextCompleted = !habit.completedToday;
        const nextStreak = nextCompleted ? habit.streak + 1 : Math.max(0, habit.streak - 1);
        const nextBest = Math.max(habit.bestStreak, nextStreak);
        const updatedHistory = habit.history.map((entry, idx) =>
          idx === habit.history.length - 1 ? { ...entry, completed: nextCompleted } : entry
        );
        return {
          ...habit,
          completedToday: nextCompleted,
          streak: nextStreak,
          bestStreak: nextBest,
          history: updatedHistory,
        };
      })
    );
  };

  const addHabit = useCallback(
    (input: { name: string; targetDaysPerWeek: number; accent: Habit['accent'] }) => {
      void momentumApi.createHabit({ name: input.name, category: 'Focus' }).then((created) => {
        if (created) {
          setHabits((prev) => [...prev, { ...created, accent: input.accent, targetDaysPerWeek: input.targetDaysPerWeek }]);
          return;
        }
        const today = getTodayISO();
        const history = Array.from({ length: 14 }).map((_, idx) => {
          const d = new Date();
          d.setDate(d.getDate() - (13 - idx));
          const iso = d.toISOString().slice(0, 10);
          return { date: iso || today, completed: false };
        });
        const fallbackHabit: Habit = {
          id: `h-${Date.now()}`,
          name: input.name,
          icon: 'sparkles',
          accent: input.accent,
          targetDaysPerWeek: input.targetDaysPerWeek,
          streak: 0,
          bestStreak: 0,
          consistencyPct: 0,
          completedToday: false,
          history,
        };
        setHabits((prev) => [...prev, fallbackHabit]);
      });
    },
    []
  );

  const toggleWeeklyMilestone = (milestoneId: string) => {
    const target = weeklyMilestones.find((m) => m.id === milestoneId);
    if (target && !target.completed) triggerConfetti();

    setWeeklyMilestones((prev) =>
      prev.map((m) => (m.id === milestoneId ? { ...m, completed: !m.completed } : m))
    );

    void momentumApi.toggleWeeklyMilestone(milestoneId).then((res) => {
      if (res) {
        void syncFromBackend();
      }
    });
  };

  const addYearlyGoal = (goalInput: Omit<YearlyGoal, 'id'>) => {
    void momentumApi.createYearlyGoal(goalInput).then((created) => {
      setYearlyGoals((prev) => [created, ...prev]);
    });
  };

  const addMonthlyGoal = (goalInput: Omit<MonthlyGoal, 'id'>) => {
    void momentumApi.createMonthlyGoal(goalInput).then((created) => {
      setMonthlyGoals((prev) => [created, ...prev]);
    });
  };

  const addWeeklyMilestone = (milestoneInput: Omit<WeeklyMilestone, 'id'>) => {
    void momentumApi.createWeeklyMilestone(milestoneInput).then((created) => {
      setWeeklyMilestones((prev) => [...prev, created]);
      void syncFromBackend();
    });
  };

  // Dynamically recalculate MonthlyGoal progress from linked weekly milestones & tasks
  const computedMonthlyGoals = useMemo<MonthlyGoal[]>(() => {
    return monthlyGoals.map((mg) => {
      const linkedMilestones = weeklyMilestones.filter((wm) => wm.monthlyGoalId === mg.id);
      const linkedTasks = tasks.filter((t) => t.goalId === mg.id);
      const totalItems = linkedMilestones.length + linkedTasks.length;

      if (totalItems === 0) return mg;

      const completedItems =
        linkedMilestones.filter((wm) => wm.completed).length +
        linkedTasks.filter((t) => t.status === 'done').length;
      const progressPct = Math.round((completedItems / totalItems) * 100);
      const status: MonthlyGoal['status'] =
        progressPct === 100 ? 'completed' : progressPct < 40 ? 'at_risk' : 'on_track';

      return { ...mg, progressPct, status };
    });
  }, [monthlyGoals, weeklyMilestones, tasks]);

  // Dynamically recalculate YearlyGoal progress from child MonthlyGoals & direct tasks
  const computedYearlyGoals = useMemo<YearlyGoal[]>(() => {
    return yearlyGoals.map((yg) => {
      const childMonthly = computedMonthlyGoals.filter((mg) => mg.yearlyGoalId === yg.id);
      const directTasks = tasks.filter((t) => t.goalId === yg.id);

      const parts: number[] = [
        ...childMonthly.map((mg) => mg.progressPct),
        ...directTasks.map((t) => (t.status === 'done' ? 100 : 0)),
      ];

      if (parts.length === 0) return yg;

      const avg = Math.round(parts.reduce((sum, v) => sum + v, 0) / parts.length);
      return { ...yg, progressPct: avg };
    });
  }, [yearlyGoals, computedMonthlyGoals, tasks]);

  const addJournalEntry = async (entryInput: Omit<JournalEntry, 'id'>) => {
    const created = await momentumApi.createJournalEntry(entryInput);
    setJournalEntries((prev) => {
      const filtered = prev.filter((e) => e.id !== created.id && e.date !== created.date);
      return [created, ...filtered];
    });
  };

  const backupDatabase = useCallback(async (): Promise<string> => {
    const res = await momentumApi.backupDatabase();
    return res.backupFile;
  }, []);

  // Dynamic dailyMomentumScore (0-100) from today's tasks & habits, synced with backend
  const dailyMomentumScore = useMemo(() => {
    if (backendScore !== null && tasks.length === 0 && habits.length === 0) {
      return backendScore;
    }
    const todaysTasks = tasks.filter((t) => t.dueDate <= todayISO);
    const doneTasks = todaysTasks.filter((t) => t.status === 'done').length;
    const taskRatio = todaysTasks.length > 0 ? doneTasks / todaysTasks.length : 1;

    const doneHabits = habits.filter((h) => h.completedToday).length;
    const habitRatio = habits.length > 0 ? doneHabits / habits.length : 1;

    const weighted = Math.round((taskRatio * 0.6 + habitRatio * 0.4) * 100);
    return Math.max(0, Math.min(100, weighted));
  }, [backendScore, tasks, habits, todayISO]);

  return (
    <MomentumContext.Provider
      value={{
        theme,
        toggleTheme,
        loading,
        yearlyGoals: computedYearlyGoals,
        monthlyGoals: computedMonthlyGoals,
        weeklyMilestones,
        tasks,
        habits,
        dailyMetrics,
        insights,
        journalEntries,
        quickCaptureOpen,
        setQuickCaptureOpen,
        dailyMomentumScore,
        overdueTaskCount,
        activeFocusTask,
        secondsLeft,
        isRunning,
        startFocus,
        toggleFocus,
        resetFocus,
        toggleTaskStatus,
        setTaskStatus,
        addTask,
        updateTask,
        deleteTask,
        parseAndAddTask,
        rolloverYesterdayTasks,
        toggleHabitToday,
        addHabit,
        toggleWeeklyMilestone,
        addYearlyGoal,
        addMonthlyGoal,
        addWeeklyMilestone,
        addJournalEntry,
        backupDatabase,
      }}
    >
      {children}
    </MomentumContext.Provider>
  );
};

export const useMomentum = (): MomentumContextValue => {
  const ctx = useContext(MomentumContext);
  if (!ctx) {
    throw new Error('useMomentum must be used within a MomentumProvider');
  }
  return ctx;
};
