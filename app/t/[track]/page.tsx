import { notFound } from "next/navigation";
import { getTrack } from "@/lib/curriculum/tracks";
import { TrackMap } from "@/components/map/TrackMap";
import type { TrackId } from "@/lib/curriculum/types";

const VALID: TrackId[] = ["typescript", "sql", "python", "dsa"];

export function generateStaticParams() {
  return VALID.map((id) => ({ track: id }));
}

export default async function TrackPage({
  params,
}: {
  params: Promise<{ track: string }>;
}) {
  const { track } = await params;
  const meta = getTrack(track as TrackId);
  if (!meta || !VALID.includes(track as TrackId)) notFound();
  return <TrackMap trackId={track as TrackId} />;
}
