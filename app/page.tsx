import { CourseMap } from "@/components/map/CourseMap";

export default function Home() {
  return (
    <main>
      <div className="sticky top-0 z-10 bg-[var(--color-bg)]/90 backdrop-blur border-b border-slate-800 px-4 py-3 flex items-center justify-between sm:hidden">
        <h1 className="text-xl font-bold text-[var(--color-accent)]">tsduo</h1>
      </div>
      <CourseMap />
    </main>
  );
}
