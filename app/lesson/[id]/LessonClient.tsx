"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { Lesson } from "@/lib/curriculum/types";
import { getNextLessonInTrack } from "@/lib/curriculum";
import { calcLessonXp } from "@/lib/xp";
import { useProgress } from "@/lib/store/progress";
import { useSession } from "@/lib/store/session";
import { useReview } from "@/lib/store/review";
import { HeartsBar } from "@/components/lesson/HeartsBar";
import { XpBadge } from "@/components/lesson/XpBadge";
import { ProgressBar } from "@/components/lesson/ProgressBar";
import { TheoryCard } from "@/components/lesson/TheoryCard";
import { ExerciseHost } from "@/components/lesson/ExerciseHost";
import { LessonComplete } from "@/components/lesson/LessonComplete";

type Phase = "theory" | "exercise" | "complete" | "failed";

export function LessonClient({ lesson }: { lesson: Lesson }) {
  const router = useRouter();
  const [phase, setPhase] = useState<Phase>("theory");
  const [xpGained, setXpGained] = useState(0);
  const [achievements, setAchievements] = useState<string[]>([]);

  const session = useSession();
  const addXp = useProgress((s) => s.addXp);
  const completeLesson = useProgress((s) => s.completeLesson);
  const recordReview = useReview((s) => s.record);

  useEffect(() => {
    session.startLesson(lesson.id, { isBoss: lesson.isBoss ?? false });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lesson.id, lesson.isBoss]);

  const current = lesson.exercises[session.currentIndex];

  const onResult = (correct: boolean) => {
    session.answer(correct);
    if (current) {
      recordReview(current.id, correct);
    }
  };

  const onContinue = () => {
    const hearts = useSession.getState().hearts;
    if (hearts <= 0) {
      setPhase("failed");
      return;
    }
    const nextIndex = session.currentIndex + 1;
    session.advance();
    if (nextIndex >= lesson.exercises.length) {
      const s = useSession.getState();
      const xp = calcLessonXp({
        isBoss: lesson.isBoss ?? false,
        mistakes: s.mistakes,
        combo: s.combo,
      });
      addXp(xp);
      const newly = completeLesson(lesson.id, {
        isBoss: lesson.isBoss ?? false,
        perfect: s.mistakes === 0,
      });
      setXpGained(xp);
      setAchievements(newly);
      setPhase("complete");
    }
  };

  if (phase === "theory") {
    return (
      <div className="flex flex-col min-h-[100dvh]">
        <TheoryCard
          title={lesson.title}
          theory={lesson.theory}
          {...(lesson.gotcha ? { gotcha: lesson.gotcha } : {})}
          onStart={() => setPhase("exercise")}
        />
      </div>
    );
  }

  if (phase === "failed") {
    return (
      <div className="flex-1 p-6 flex flex-col items-center justify-center gap-4 text-center">
        <div className="text-5xl">💔</div>
        <h1 className="text-2xl font-bold">Skończyły się serca</h1>
        <p className="text-slate-400">Spróbuj jeszcze raz. Przerobisz to!</p>
        <button
          className="bg-[var(--color-accent)] text-slate-900 font-bold py-4 px-8 rounded-xl"
          onClick={() => router.push("/")}
        >
          Wróć na mapę
        </button>
      </div>
    );
  }

  if (phase === "complete") {
    const next = getNextLessonInTrack(lesson.id);
    const nextHref = next
      ? next.isBoss
        ? `/t/${next.track}/boss/${next.id}`
        : `/t/${next.track}/lesson/${next.id}`
      : `/t/${lesson.track}`;
    return <LessonComplete xpGained={xpGained} newAchievements={achievements} nextHref={nextHref} />;
  }

  if (!current) return null;

  return (
    <div className="flex flex-col min-h-[100dvh]">
      <header className="sticky top-0 z-10 bg-[var(--color-bg)]/95 backdrop-blur border-b border-slate-800 p-3 flex items-center gap-3">
        <button
          onClick={() => router.push("/")}
          aria-label="Zamknij"
          className="text-slate-400 px-2"
        >
          ✕
        </button>
        <div className="flex-1">
          <ProgressBar current={session.currentIndex} total={lesson.exercises.length} />
        </div>
        <HeartsBar hearts={session.hearts} maxHearts={session.maxHearts} />
        <XpBadge />
      </header>
      <ExerciseHost
        key={current.id}
        exercise={current}
        lesson={lesson}
        onResult={onResult}
        onContinue={onContinue}
      />
    </div>
  );
}
