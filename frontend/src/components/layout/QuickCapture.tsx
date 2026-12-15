import React, { useEffect, useMemo, useState } from 'react';
import { Calendar, CheckCircle2, Hash, Sparkles, X, Zap } from 'lucide-react';
import { parseTaskInput, useMomentum } from '../../context/MomentumContext';

export const QuickCapture: React.FC = () => {
  const { quickCaptureOpen, setQuickCaptureOpen, parseAndAddTask } = useMomentum();
  const [inlineInput, setInlineInput] = useState('');
  const [modalInput, setModalInput] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const activePreview = useMemo(
    () => parseTaskInput(quickCaptureOpen ? modalInput : inlineInput),
    [quickCaptureOpen, modalInput, inlineInput]
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setQuickCaptureOpen(!quickCaptureOpen);
      } else if (e.key === 'Escape' && quickCaptureOpen) {
        setQuickCaptureOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [quickCaptureOpen, setQuickCaptureOpen]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const submitNaturalTask = async (raw: string, fromModal: boolean) => {
    const created = await parseAndAddTask(raw);
    if (!created) return;
    if (fromModal) {
      setModalInput('');
      setQuickCaptureOpen(false);
    } else {
      setInlineInput('');
    }
    setToastMessage(`Pinned "${created.title}" (${created.priority} • ${created.dueDate})`);
  };

  return (
    <>
      {/* Top Pill Bar */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void submitNaturalTask(inlineInput, false);
        }}
        className="flex flex-wrap items-center gap-2 rounded-full border-2 border-[var(--ink)] bg-[var(--bg-card)] px-3.5 py-1.5 shadow-[3px_3px_0px_var(--shadow-ink)]"
      >
        <Sparkles className="h-4 w-4 shrink-0 text-[var(--sticker-pink)]" />
        <input
          type="text"
          value={inlineInput}
          onChange={(e) => setInlineInput(e.target.value)}
          placeholder='Quick capture: "Ship FastAPI auth tomorrow !high #Momentum"'
          aria-label="Quick capture task input"
          className="min-w-[200px] flex-1 bg-transparent text-xs sm:text-sm font-medium focus:outline-none"
        />

        {inlineInput.trim().length > 0 && (
          <div className="hidden items-center gap-1.5 md:flex">
            <span className="rounded-full border border-[var(--ink)] bg-[var(--sticker-sky)] px-2 py-0.5 font-mono-num text-[10px] font-bold text-[#18181B]">
              {activePreview.dueDate}
            </span>
            <span className="rounded-full border border-[var(--ink)] bg-[var(--sticker-yellow)] px-2 py-0.5 text-[10px] font-bold uppercase text-[#18181B]">
              !{activePreview.priority}
            </span>
            {activePreview.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-[var(--ink)] bg-[var(--sticker-lavender)] px-2 py-0.5 text-[10px] font-bold text-[#18181B]"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}

        <button
          type="submit"
          className="rounded-full border-2 border-[var(--ink)] bg-[var(--sticker-mint)] px-3 py-0.5 text-xs font-bold text-[#18181B] transition-transform active:translate-y-[1px]"
        >
          Pin
        </button>
        <button
          type="button"
          onClick={() => setQuickCaptureOpen(true)}
          className="hidden rounded-full border border-[var(--ink)] bg-[var(--bg-muted)] px-2 py-0.5 font-mono-num text-[10px] font-bold sm:inline-flex"
          title="Open Quick Capture Modal (Ctrl+K)"
        >
          Ctrl+K
        </button>
      </form>

      {/* Cmd/Ctrl + K Modal */}
      {quickCaptureOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
          onClick={() => setQuickCaptureOpen(false)}
        >
          <div
            className="sticker-card w-full max-w-lg p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between">
              <div>
                <h2 className="font-display text-lg font-bold">Quick Capture</h2>
                <p className="font-hand text-base text-[var(--ink-muted)]">
                  Use !high / !med / !low, today / tomorrow, and #GoalTag
                </p>
              </div>
              <button
                type="button"
                onClick={() => setQuickCaptureOpen(false)}
                className="rounded-lg border-2 border-[var(--ink)] p-1 hover:bg-[var(--bg-muted)]"
                aria-label="Close quick capture"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                void submitNaturalTask(modalInput, true);
              }}
              className="space-y-4"
            >
              <input
                type="text"
                autoFocus
                value={modalInput}
                onChange={(e) => setModalInput(e.target.value)}
                placeholder="Ship FastAPI auth tomorrow !high #Momentum"
                className="w-full rounded-xl border-2 border-[var(--ink)] bg-[var(--bg-paper)] px-3.5 py-2.5 text-sm font-medium focus:outline-none"
              />

              {/* Live Parsed Preview */}
              <div className="flex flex-wrap items-center gap-2 rounded-xl border-2 border-dashed border-[var(--ink)] bg-[var(--bg-muted)] p-3 text-xs">
                <span className="font-bold">Parsed:</span>
                <span className="inline-flex items-center gap-1 rounded-full border border-[var(--ink)] bg-[var(--sticker-yellow)] px-2 py-0.5 font-bold uppercase text-[#18181B]">
                  <Zap className="h-3 w-3" /> {activePreview.priority}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-[var(--ink)] bg-[var(--sticker-sky)] px-2 py-0.5 font-mono-num font-bold text-[#18181B]">
                  <Calendar className="h-3 w-3" /> {activePreview.dueDate}
                </span>
                {activePreview.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1 rounded-full border border-[var(--ink)] bg-[var(--sticker-lavender)] px-2 py-0.5 font-bold text-[#18181B]"
                  >
                    <Hash className="h-3 w-3" /> {tag}
                  </span>
                ))}
              </div>

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setQuickCaptureOpen(false)}
                  className="sticker-btn bg-[var(--bg-muted)] px-4 py-2 text-sm font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="sticker-btn bg-[var(--sticker-mint)] px-4 py-2 text-sm font-bold text-[#18181B]"
                >
                  Pin Task
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Toast Confirmation */}
      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-6 left-6 z-50 flex items-center gap-2 rounded-xl border-2 border-[var(--ink)] bg-[var(--sticker-mint)] px-4 py-2.5 text-xs font-bold text-[#18181B] shadow-[4px_4px_0px_var(--shadow-ink)]"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}
    </>
  );
};
