import type { TrackId } from "@/lib/curriculum/types";

const FALLBACKS: Record<TrackId, { url: string; label: string }> = {
  typescript: {
    url: "https://www.typescriptlang.org/docs/",
    label: "TS Handbook",
  },
  sql: {
    url: "https://www.sqlite.org/lang.html",
    label: "SQLite Docs",
  },
  python: {
    url: "https://docs.python.org/3/",
    label: "Python Docs",
  },
  dsa: {
    url: "https://en.wikipedia.org/wiki/List_of_data_structures",
    label: "Wikipedia",
  },
};

export function getTrackDocsFallback(track: TrackId): { url: string; label: string } {
  return FALLBACKS[track];
}
