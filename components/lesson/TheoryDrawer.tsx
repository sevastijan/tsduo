"use client";

import { useEffect } from "react";

interface Props {
  open: boolean;
  title: string;
  theory: string;
  gotcha?: string;
  onClose: () => void;
}

export function TheoryDrawer({ open, title, theory, gotcha, onClose }: Props) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-40 flex items-end sm:items-center sm:justify-end bg-black/60"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-md bg-[var(--color-surface)] border-t sm:border-l sm:border-t-0 border-slate-700 rounded-t-2xl sm:rounded-none sm:h-[100dvh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex items-center justify-between border-b border-slate-700 p-4">
          <h2 className="text-lg font-semibold text-[var(--color-accent)]">📚 {title}</h2>
          <button
            onClick={onClose}
            aria-label="Zamknij"
            className="text-slate-400 px-2 min-h-[44px] min-w-[44px]"
          >
            ✕
          </button>
        </header>
        <div
          className="flex-1 overflow-y-auto p-4 space-y-4 text-slate-200"
          style={{ paddingBottom: "calc(1rem + env(safe-area-inset-bottom))" }}
        >
          <div className="leading-relaxed whitespace-pre-wrap">{theory}</div>
          {gotcha && (
            <div className="bg-amber-500/10 border border-amber-500/40 rounded-lg p-3 text-sm">
              <strong className="text-amber-300">Gotcha:</strong>{" "}
              <span>{gotcha}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
