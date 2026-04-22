"use client";

interface Props {
  onInsert: (text: string) => void;
}

const CHARS = ["<", ">", "{", "}", "|", "&", ":", ";", "(", ")", "[", "]", "=>", "tab"] as const;

export function MobileToolbar({ onInsert }: Props) {
  return (
    <div className="sm:hidden flex gap-1 overflow-x-auto p-1 bg-slate-800 border-t border-slate-700">
      {CHARS.map((c) => (
        <button
          key={c}
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => onInsert(c === "tab" ? "  " : c)}
          className="min-w-[44px] h-10 px-2 rounded bg-slate-700 text-white font-mono text-sm active:bg-slate-600"
        >
          {c === "tab" ? "⇥" : c}
        </button>
      ))}
    </div>
  );
}
