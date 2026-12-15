import React from 'react';
import { NotebookPen } from 'lucide-react';
import { DoodleArrow } from '../../assets/stickers/StickerPack';
import { FolderNav } from './FolderNav';
import { MoodMascot } from './MoodMascot';
import { QuickCapture } from './QuickCapture';
import { TickerRibbon } from './TickerRibbon';

export const AppShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen overflow-x-hidden pb-28">
      <TickerRibbon />

      <header className="mx-auto max-w-7xl px-4 pt-5 sm:px-6">
        <div className="mb-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-2 border-[var(--ink)] bg-[var(--sticker-lavender)] text-[#18181B] shadow-[3px_3px_0px_var(--shadow-ink)]">
              <NotebookPen className="h-6 w-6" />
            </div>
            <div>
              <h1 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
                Momentum
              </h1>
              <p className="font-hand text-base font-semibold text-[var(--ink-muted)]">
                Notebook &amp; Stickers Productivity OS
              </p>
            </div>
          </div>

          <div className="flex w-full items-center gap-2 lg:max-w-2xl">
            <div className="hidden items-center gap-1 xl:flex">
              <span className="font-hand text-base font-bold whitespace-nowrap text-[var(--ink-muted)]">
                Pin fast!
              </span>
              <DoodleArrow className="h-6 w-11" />
            </div>
            <div className="w-full">
              <QuickCapture />
            </div>
          </div>
        </div>

        <FolderNav />
      </header>

      <main className="mx-auto max-w-7xl px-4 pt-6 sm:px-6">{children}</main>

      <MoodMascot />
    </div>
  );
};
