import { notFound } from "next/navigation";
import { getLesson, getAllLessons } from "@/lib/curriculum";
import { LessonClient } from "@/app/lesson/[id]/LessonClient";

export function generateStaticParams() {
  return getAllLessons()
    .filter((l) => !l.isBoss)
    .map((l) => ({ track: l.track, id: l.id }));
}

export default async function TrackLessonPage({
  params,
}: {
  params: Promise<{ track: string; id: string }>;
}) {
  const { track, id } = await params;
  const lesson = getLesson(id);
  if (!lesson || lesson.track !== track || lesson.isBoss) notFound();
  return <LessonClient lesson={lesson} />;
}
