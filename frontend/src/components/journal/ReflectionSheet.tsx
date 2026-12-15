import React, { useState } from 'react';
import { BookOpen, Sparkles } from 'lucide-react';
import { getTodayISO, useMomentum } from '../../context/MomentumContext';
import { MoodType } from '../../types/momentum';
import { StickerCard } from '../ui/StickerCard';
import { TagBadge } from '../ui/TagBadge';
import { WashiTape } from '../ui/WashiTape';

const MOOD_STICKERS: { id: MoodType; label: string; emoji: string; accent: 'yellow' | 'mint' | 'sky' | 'lavender' | 'coral' }[] = [
  { id: 'energized', label: 'Energized', emoji: '⚡', accent: 'yellow' },
  { id: 'focused', label: 'Focused', emoji: '🎯', accent: 'mint' },
  { id: 'calm', label: 'Calm', emoji: '🌿', accent: 'sky' },
  { id: 'tired', label: 'Tired', emoji: '🌙', accent: 'lavender' },
  { id: 'stressed', label: 'Stressed', emoji: '🔥', accent: 'coral' },
];

export const ReflectionSheet: React.FC = () => {
  const { journalEntries, addJournalEntry } = useMomentum();
  const [selectedEntryId, setSelectedEntryId] = useState<'new' | string>('new');

  const [mood, setMood] = useState<MoodType>('focused');
  const [todaysWin, setTodaysWin] = useState('');
  const [mainBlocker, setMainBlocker] = useState('');
  const [tomorrowPriority, setTomorrowPriority] = useState('');
  const [savedNotice, setSavedNotice] = useState(false);

  const selectedEntry =
    selectedEntryId === 'new'
      ? null
      : journalEntries.find((e) => e.id === selectedEntryId) ?? null;

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!todaysWin.trim() && !mainBlocker.trim() && !tomorrowPriority.trim()) return;

    const moodSticker = MOOD_STICKERS.find((m) => m.id === mood);
    const contentParts = [
      mainBlocker.trim() ? `Main Blocker: ${mainBlocker.trim()}` : '',
      tomorrowPriority.trim() ? `Tomorrow's #1 Priority: ${tomorrowPriority.trim()}` : '',
    ].filter(Boolean);

    await addJournalEntry({
      date: getTodayISO(),
      title: todaysWin.trim() || 'Daily Notebook Check-In',
      content:
        contentParts.join('\n\n') || 'Captured daily reflection in the Momentum scrapbook.',
      mood,
      energy: mood === 'energized' ? 5 : mood === 'focused' ? 4 : mood === 'calm' ? 4 : 3,
      wins: todaysWin.trim() ? [todaysWin.trim()] : [],
      tags: ['Daily Reflection'],
      accent: moodSticker?.accent ?? 'yellow',
    });

    setTodaysWin('');
    setMainBlocker('');
    setTomorrowPriority('');
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2500);
  };

  return (
    <div className="space-y-5">
      {/* Past Entry History Tabs */}
      <div className="flex flex-wrap items-end gap-1.5 border-b-2 border-[var(--ink)] pt-1">
        <button
          type="button"
          onClick={() => setSelectedEntryId('new')}
          className={`folder-tab text-xs font-bold ${
            selectedEntryId === 'new' ? 'folder-tab-active' : 'hover:bg-[var(--bg-card)]'
          }`}
        >
          <BookOpen className="h-3.5 w-3.5" />
          <span>Today&apos;s Sheet</span>
        </button>

        {journalEntries.slice(0, 4).map((entry) => (
          <button
            key={entry.id}
            type="button"
            onClick={() => setSelectedEntryId(entry.id)}
            className={`folder-tab font-mono-num text-xs font-bold ${
              selectedEntryId === entry.id ? 'folder-tab-active' : 'hover:bg-[var(--bg-card)]'
            }`}
          >
            {entry.date}
          </button>
        ))}
      </div>

      {/* Ruled-Paper Sheet */}
      {selectedEntry ? (
        <div className="relative mt-3">
          <WashiTape label={selectedEntry.date} accent={selectedEntry.accent} position="top-right" />
          <StickerCard className="pt-6">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-xl font-bold">{selectedEntry.title}</h3>
              <TagBadge label={selectedEntry.mood} accent={selectedEntry.accent} />
            </div>

            <p className="mb-4 whitespace-pre-line text-sm leading-7 text-[var(--ink)]">
              {selectedEntry.content}
            </p>

            {selectedEntry.wins.length > 0 && (
              <div className="mb-4 rounded-xl border-2 border-[var(--ink)] bg-[var(--bg-paper)] p-3.5">
                <div className="mb-1 flex items-center gap-1.5 font-hand text-lg font-bold">
                  <Sparkles className="h-4 w-4" />
                  <span>Today&apos;s Win</span>
                </div>
                <ul className="list-inside list-disc space-y-1 text-xs font-medium">
                  {selectedEntry.wins.map((w, i) => (
                    <li key={i}>{w}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="flex flex-wrap gap-2">
              {selectedEntry.tags.map((tag) => (
                <TagBadge key={tag} label={tag} accent="white" />
              ))}
            </div>
          </StickerCard>
        </div>
      ) : (
        <div className="relative mt-3">
          <WashiTape label="DAILY REFLECTION" accent="yellow" position="top-center" />
          <StickerCard className="pt-6">
            <form onSubmit={handleSave} className="space-y-5">
              {/* Mood Selector Stickers */}
              <div>
                <div className="mb-2 font-hand text-xl font-bold">How&apos;s your energy?</div>
                <div className="flex flex-wrap gap-2">
                  {MOOD_STICKERS.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setMood(m.id)}
                      className={`sticker-btn inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold ${
                        mood === m.id
                          ? 'bg-[var(--sticker-yellow)] text-[#18181B]'
                          : 'bg-[var(--bg-paper)]'
                      }`}
                    >
                      <span>{m.emoji}</span>
                      <span>{m.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Caveat Handwritten Prompts */}
              <div>
                <label className="mb-1 block font-hand text-2xl font-bold">
                  Today&apos;s Win
                </label>
                <input
                  type="text"
                  value={todaysWin}
                  onChange={(e) => setTodaysWin(e.target.value)}
                  placeholder="Shipped a feature, nailed a workout, stayed focused..."
                  className="w-full rounded-xl border-2 border-[var(--ink)] bg-[var(--bg-paper)] px-3.5 py-2.5 text-sm font-medium focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block font-hand text-2xl font-bold">
                  Main Blocker
                </label>
                <textarea
                  rows={2}
                  value={mainBlocker}
                  onChange={(e) => setMainBlocker(e.target.value)}
                  placeholder="What slowed you down or felt foggy?"
                  className="w-full rounded-xl border-2 border-[var(--ink)] bg-[var(--bg-paper)] px-3.5 py-2 text-sm focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block font-hand text-2xl font-bold">
                  Tomorrow&apos;s #1 Priority
                </label>
                <input
                  type="text"
                  value={tomorrowPriority}
                  onChange={(e) => setTomorrowPriority(e.target.value)}
                  placeholder="If you only finish one thing tomorrow, what is it?"
                  className="w-full rounded-xl border-2 border-[var(--ink)] bg-[var(--bg-paper)] px-3.5 py-2.5 text-sm font-medium focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-between gap-3">
                {savedNotice ? (
                  <span className="font-hand text-lg font-bold text-[#10B981]">
                    Saved to your scrapbook!
                  </span>
                ) : (
                  <span />
                )}
                <button
                  type="submit"
                  className="sticker-btn bg-[var(--sticker-mint)] px-5 py-2.5 text-sm font-bold text-[#18181B]"
                >
                  Pin Reflection
                </button>
              </div>
            </form>
          </StickerCard>
        </div>
      )}
    </div>
  );
};

