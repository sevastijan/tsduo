"use client";

interface Props {
  hearts: number;
  maxHearts: number;
}

export function HeartsBar({ hearts, maxHearts }: Props) {
  return (
    <div className="flex items-center gap-1" aria-label={`${hearts} z ${maxHearts} żyć`}>
      {Array.from({ length: maxHearts }).map((_, i) => (
        <span
          key={i}
          className={`text-lg ${i < hearts ? "text-[var(--color-heart)]" : "text-slate-600"}`}
        >
          ♥
        </span>
      ))}
    </div>
  );
}
