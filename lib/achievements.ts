export interface ProgressSnapshot {
  totalXp: number;
  currentStreak: number;
  lessonsCompleted: Set<string>;
  perfectBoss: boolean;
  typeChallengesSolved: number;
  unlocked: Set<string>;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  check: (s: ProgressSnapshot) => boolean;
}

function juniorIds(prefix: string): string[] {
  return Array.from({ length: 15 }, (_, i) => `${prefix}-junior-L${String(i + 1).padStart(2, "0")}`);
}

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: "xp-100",
    title: "Pierwsze 100 XP",
    description: "Zdobądź 100 punktów doświadczenia",
    check: (s) => s.totalXp >= 100,
  },
  {
    id: "xp-1000",
    title: "1000 XP",
    description: "Zdobądź 1000 punktów doświadczenia",
    check: (s) => s.totalXp >= 1000,
  },
  {
    id: "xp-10000",
    title: "10 000 XP",
    description: "Zdobądź 10 000 punktów doświadczenia",
    check: (s) => s.totalXp >= 10000,
  },
  {
    id: "streak-7",
    title: "7 dni z rzędu",
    description: "Ucz się codziennie przez tydzień",
    check: (s) => s.currentStreak >= 7,
  },
  {
    id: "streak-30",
    title: "30-day streak",
    description: "Ucz się codziennie przez miesiąc",
    check: (s) => s.currentStreak >= 30,
  },
  {
    id: "ts-junior-complete",
    title: "Junior Complete",
    description: "Ukończ wszystkie lekcje Junior TypeScript",
    check: (s) => juniorIds("ts").every((id) => s.lessonsCompleted.has(id)),
  },
  {
    id: "sql-junior-complete",
    title: "SQL Junior Complete",
    description: "Ukończ wszystkie lekcje Junior SQL",
    check: (s) => juniorIds("sql").every((id) => s.lessonsCompleted.has(id)),
  },
  {
    id: "python-junior-complete",
    title: "Python Junior Complete",
    description: "Ukończ wszystkie lekcje Junior Python",
    check: (s) => juniorIds("python").every((id) => s.lessonsCompleted.has(id)),
  },
  {
    id: "dsa-junior-complete",
    title: "DSA Junior Complete",
    description: "Ukończ wszystkie lekcje Junior DSA",
    check: (s) => juniorIds("dsa").every((id) => s.lessonsCompleted.has(id)),
  },
  {
    id: "perfect-boss",
    title: "Idealny boss",
    description: "Ukończ boss bez żadnego błędu",
    check: (s) => s.perfectBoss,
  },
  {
    id: "type-challenge-solver",
    title: "Type Challenge solver",
    description: "Rozwiąż pierwsze Type Challenge",
    check: (s) => s.typeChallengesSolved >= 1,
  },
];

export function checkAchievements(snapshot: ProgressSnapshot): string[] {
  const newly: string[] = [];
  for (const a of ACHIEVEMENTS) {
    if (!snapshot.unlocked.has(a.id) && a.check(snapshot)) {
      newly.push(a.id);
    }
  }
  return newly;
}
