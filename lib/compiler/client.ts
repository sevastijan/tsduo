import type { CheckRequest, CheckResponse } from "./worker";

let worker: Worker | null = null;
let nextId = 1;
const pending = new Map<number, (r: CheckResponse) => void>();

function getWorker(): Worker {
  if (worker) return worker;
  worker = new Worker(new URL("./worker.ts", import.meta.url), {
    type: "module",
  });
  worker.addEventListener("message", (e: MessageEvent<CheckResponse>) => {
    const cb = pending.get(e.data.id);
    if (cb) {
      pending.delete(e.data.id);
      cb(e.data);
    }
  });
  return worker;
}

export function checkTypeScript(sourceText: string): Promise<CheckResponse> {
  return new Promise((resolve) => {
    const id = nextId++;
    pending.set(id, resolve);
    const w = getWorker();
    const req: CheckRequest = { id, kind: "check", sourceText };
    w.postMessage(req);
  });
}
