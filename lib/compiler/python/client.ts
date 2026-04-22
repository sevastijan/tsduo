import type {
  PythonRequest,
  PythonResponse,
  RunCodeResponse,
  RunTestsResponse,
} from "./worker";

let worker: Worker | null = null;
let nextId = 1;
const pending = new Map<number, (r: PythonResponse) => void>();

function getWorker(): Worker {
  if (worker) return worker;
  // Classic worker — required because worker.ts uses importScripts() for pyodide.js
  worker = new Worker(new URL("./worker.ts", import.meta.url));
  worker.addEventListener("message", (e: MessageEvent<PythonResponse>) => {
    const cb = pending.get(e.data.id);
    if (cb) {
      pending.delete(e.data.id);
      cb(e.data);
    }
  });
  return worker;
}

function send<T extends PythonResponse>(req: PythonRequest): Promise<T> {
  return new Promise((resolve) => {
    const id = nextId++;
    pending.set(id, (r) => resolve(r as T));
    getWorker().postMessage({ ...req, id });
  });
}

export function runPython(code: string): Promise<RunCodeResponse> {
  return send<RunCodeResponse>({ id: 0, kind: "run-code", code });
}

export function runPythonTests(code: string, testCode: string): Promise<RunTestsResponse> {
  return send<RunTestsResponse>({ id: 0, kind: "run-tests", code, testCode });
}
