"use client";

interface Props {
  state: "idle" | "correct" | "incorrect";
  disabled: boolean;
  onCheck: () => void;
  onContinue: () => void;
}

export function LessonFooter({ state, disabled, onCheck, onContinue }: Props) {
  const colors =
    state === "correct"
      ? "bg-[var(--color-success)] text-slate-900"
      : state === "incorrect"
        ? "bg-[var(--color-danger)] text-white"
        : "bg-[var(--color-accent)] text-slate-900";

  return (
    <footer
      className="sticky bottom-0 inset-x-0 bg-[var(--color-surface)] border-t border-slate-700 p-4 flex flex-col gap-2"
      style={{ paddingBottom: "calc(1rem + env(safe-area-inset-bottom))" }}
    >
      {state !== "idle" && (
        <div className={`text-sm font-semibold ${state === "correct" ? "text-[var(--color-success)]" : "text-[var(--color-danger)]"}`}>
          {state === "correct" ? "Dobrze!" : "Niepoprawnie"}
        </div>
      )}
      <button
        className={`${colors} font-bold py-4 rounded-xl disabled:opacity-40 disabled:cursor-not-allowed min-h-[48px]`}
        disabled={disabled}
        onClick={state === "idle" ? onCheck : onContinue}
      >
        {state === "idle" ? "Sprawdź" : "Dalej"}
      </button>
    </footer>
  );
}
