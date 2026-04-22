import { notFound } from "next/navigation";
import { getLesson, getAllLessons } from "@/lib/curriculum";
import { LessonClient } from "./LessonClient";

export function generateStaticParams() {
  return getAllLessons().map((l) => ({ id: l.id }));
}

export default async function LessonPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const lesson = getLesson(id);
  if (!lesson) notFound();
  return <LessonClient lesson={lesson} />;
}
