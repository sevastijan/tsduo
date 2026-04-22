import type { RunRequest, RunResponse } from "./worker";

let worker: Worker | null = null;
let nextId = 1;
const pending = new Map<number, (r: RunResponse) => void>();

function getWorker(): Worker {
  if (worker) return worker;
  worker = new Worker(new URL("./worker.ts", import.meta.url), { type: "module" });
  worker.addEventListener("message", (e: MessageEvent<RunResponse>) => {
    const cb = pending.get(e.data.id);
    if (cb) {
      pending.delete(e.data.id);
      cb(e.data);
    }
  });
  return worker;
}

export function runSql(schema: string, query: string): Promise<RunResponse> {
  return new Promise((resolve) => {
    const id = nextId++;
    pending.set(id, resolve);
    const w = getWorker();
    const req: RunRequest = { id, kind: "run", schema, query };
    w.postMessage(req);
  });
}
