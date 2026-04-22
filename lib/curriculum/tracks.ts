import type { TrackId, TrackMeta } from "./types";
import { TYPESCRIPT_META } from "./tracks/typescript/meta";
import { SQL_META } from "./tracks/sql/meta";
import { PYTHON_META } from "./tracks/python/meta";
import { DSA_META } from "./tracks/dsa/meta";

export const TRACKS: TrackMeta[] = [TYPESCRIPT_META, SQL_META, PYTHON_META, DSA_META];

export function getTrack(id: TrackId): TrackMeta | undefined {
  return TRACKS.find((t) => t.id === id);
}
