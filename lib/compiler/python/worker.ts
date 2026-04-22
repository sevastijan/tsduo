/// <reference lib="webworker" />

type RunCodeRequest = { id: number; kind: "run-code"; code: string };
type RunTestsRequest = {
  id: number;
  kind: "run-tests";
  code: string;
  testCode: string;
};
type Request = RunCodeRequest | RunTestsRequest;

type RunCodeResponse = {
  id: number;
  kind: "run-code-result";
  stdout: string;
  error?: string;
};
type RunTestsResponse = {
  id: number;
  kind: "run-tests-result";
  passed: boolean;
  stdout: string;
  error?: string;
};
type Response = RunCodeResponse | RunTestsResponse;

declare const loadPyodide: (opts: { indexURL: string }) => Promise<PyodideInterface>;

interface PyodideInterface {
  runPythonAsync: (code: string) => Promise<unknown>;
  setStdout: (opts: { batched: (s: string) => void }) => void;
  setStderr: (opts: { batched: (s: string) => void }) => void;
}

let pyodidePromise: Promise<PyodideInterface> | null = null;

async function getPyodide(): Promise<PyodideInterface> {
  if (pyodidePromise) return pyodidePromise;
  pyodidePromise = (async () => {
    // Load the pyodide loader script into the worker
    importScripts("https://cdn.jsdelivr.net/pyodide/v0.27.0/full/pyodide.js");
    const py = await loadPyodide({
      indexURL: "https://cdn.jsdelivr.net/pyodide/v0.27.0/full/",
    });
    return py;
  })();
  return pyodidePromise;
}

function attachCapture(py: PyodideInterface): () => string {
  const buf: string[] = [];
  py.setStdout({ batched: (s) => buf.push(s) });
  py.setStderr({ batched: (s) => buf.push(s) });
  return () => buf.join("");
}

async function runCode(id: number, code: string): Promise<RunCodeResponse> {
  try {
    const py = await getPyodide();
    const getStdout = attachCapture(py);
    await py.runPythonAsync(code);
    return { id, kind: "run-code-result", stdout: getStdout() };
  } catch (err) {
    return {
      id,
      kind: "run-code-result",
      stdout: "",
      error: err instanceof Error ? err.message : String(err),
    };
  }
}

async function runTests(
  id: number,
  code: string,
  testCode: string,
): Promise<RunTestsResponse> {
  try {
    const py = await getPyodide();
    const getStdout = attachCapture(py);
    const combined = `${code}\n\n${testCode}\n`;
    await py.runPythonAsync(combined);
    return { id, kind: "run-tests-result", passed: true, stdout: getStdout() };
  } catch (err) {
    return {
      id,
      kind: "run-tests-result",
      passed: false,
      stdout: "",
      error: err instanceof Error ? err.message : String(err),
    };
  }
}

self.addEventListener("message", async (e: MessageEvent<Request>) => {
  const req = e.data;
  if (req.kind === "run-code") {
    const res = await runCode(req.id, req.code);
    (self as unknown as Worker).postMessage(res);
  } else if (req.kind === "run-tests") {
    const res = await runTests(req.id, req.code, req.testCode);
    (self as unknown as Worker).postMessage(res);
  }
});

export type {
  Request as PythonRequest,
  Response as PythonResponse,
  RunCodeRequest,
  RunTestsRequest,
  RunCodeResponse,
  RunTestsResponse,
};
