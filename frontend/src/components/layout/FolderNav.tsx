import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
  BarChart3,
  BookOpen,
  CheckSquare,
  DatabaseBackup,
  Flame,
  LayoutDashboard,
  Moon,
  Sun,
  Target,
} from 'lucide-react';
import { useMomentum } from '../../context/MomentumContext';

interface NavItem {
  to: string;
  label: string;
  icon: React.ReactNode;
}

const NAV_ITEMS: NavItem[] = [
  { to: '/', label: 'Command Center', icon: <LayoutDashboard className="h-4 w-4" /> },
  { to: '/goals', label: 'Goals', icon: <Target className="h-4 w-4" /> },
  { to: '/tasks', label: 'Tasks', icon: <CheckSquare className="h-4 w-4" /> },
  { to: '/habits', label: 'Habits', icon: <Flame className="h-4 w-4" /> },
  { to: '/analytics', label: 'Analytics', icon: <BarChart3 className="h-4 w-4" /> },
  { to: '/journal', label: 'Journal', icon: <BookOpen className="h-4 w-4" /> },
];

export const FolderNav: React.FC = () => {
  const { theme, toggleTheme, backupDatabase } = useMomentum();
  const [backupStatus, setBackupStatus] = useState<string | null>(null);
  const [backingUp, setBackingUp] = useState(false);

  const handleBackup = async () => {
    setBackingUp(true);
    try {
      const file = await backupDatabase();
      setBackupStatus(`Saved ${file}`);
    } catch {
      setBackupStatus('Offline mode');
    } finally {
      setBackingUp(false);
      window.setTimeout(() => setBackupStatus(null), 3500);
    }
  };

  return (
    <div className="flex flex-wrap items-end justify-between gap-3 border-b-2 border-[var(--ink)] pt-2">
      <nav aria-label="Primary notebook tabs" className="flex flex-wrap items-end gap-1.5">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) =>
              `folder-tab text-xs sm:text-sm font-semibold ${
                isActive ? 'folder-tab-active' : 'hover:bg-[var(--bg-card)]'
              }`
            }
          >
            {item.icon}
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="mb-2 flex items-center gap-2">
        {backupStatus && (
          <span className="rounded-lg border-2 border-[var(--ink)] bg-[var(--sticker-mint)] px-2.5 py-1 text-xs font-bold text-[#18181B]">
            {backupStatus}
          </span>
        )}
        <button
          type="button"
          onClick={() => void handleBackup()}
          disabled={backingUp}
          className="sticker-btn inline-flex items-center gap-1.5 bg-[var(--sticker-mint)] px-3 py-1.5 text-xs font-bold text-[#18181B]"
          aria-label="Backup SQLite database"
        >
          <DatabaseBackup className="h-3.5 w-3.5" />
          <span>{backingUp ? 'Backing up...' : 'Backup DB'}</span>
        </button>

        <button
          type="button"
          onClick={toggleTheme}
          className="sticker-btn inline-flex items-center gap-1.5 bg-[var(--bg-card)] px-3 py-1.5 text-xs font-bold"
          aria-label="Toggle Paper Light or Midnight Sketchbook Dark theme"
        >
          {theme === 'light' ? (
            <>
              <Moon className="h-3.5 w-3.5" />
              <span>Midnight Sketchbook</span>
            </>
          ) : (
            <>
              <Sun className="h-3.5 w-3.5 text-[var(--sticker-yellow)]" />
              <span>Paper Light</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};
