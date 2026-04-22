"use client";

interface Props {
  title: string;
  theory: string;
  gotcha?: string;
  onStart: () => void;
}

export function TheoryCard({ title, theory, gotcha, onStart }: Props) {
  return (
    <div className="flex-1 flex flex-col">
      <div className="flex-1 p-6 space-y-4 overflow-y-auto">
        <h1 className="text-2xl font-bold">{title}</h1>
        <div className="text-slate-300 leading-relaxed whitespace-pre-wrap">{theory}</div>
        {gotcha && (
          <div className="bg-amber-500/10 border border-amber-500/40 rounded-lg p-3 text-sm">
            <strong className="text-amber-300">Gotcha:</strong>{" "}
            <span className="text-slate-200">{gotcha}</span>
          </div>
        )}
      </div>
      <footer
        className="sticky bottom-0 p-4 bg-[var(--color-surface)] border-t border-slate-700"
        style={{ paddingBottom: "calc(1rem + env(safe-area-inset-bottom))" }}
      >
        <button
          onClick={onStart}
          className="w-full bg-[var(--color-accent)] text-slate-900 font-bold py-4 rounded-xl min-h-[48px]"
        >
          Zaczynamy
        </button>
      </footer>
    </div>
  );
}
