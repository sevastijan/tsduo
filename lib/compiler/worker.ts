/// <reference lib="webworker" />

import ts from "typescript";
import { createSystem, createVirtualCompilerHost } from "@typescript/vfs";

type CheckRequest = {
  id: number;
  kind: "check";
  sourceText: string;
};

type CheckResponse = {
  id: number;
  kind: "check-result";
  diagnostics: Array<{ message: string; line?: number; code: number }>;
  compiled: boolean;
};

const compilerOptions: ts.CompilerOptions = {
  target: ts.ScriptTarget.ES2022,
  module: ts.ModuleKind.ESNext,
  moduleResolution: ts.ModuleResolutionKind.Bundler,
  strict: true,
  noUncheckedIndexedAccess: true,
  exactOptionalPropertyTypes: true,
  noEmit: true,
  skipLibCheck: true,
  lib: ["es2022", "dom"],
};

let fsMap: Map<string, string> | null = null;

async function getFsMap(): Promise<Map<string, string>> {
  if (fsMap) return fsMap;
  const { createDefaultMapFromCDN } = await import("@typescript/vfs");
  fsMap = await createDefaultMapFromCDN(compilerOptions, ts.version, true, ts);
  return fsMap;
}

type Diag = { message: string; line?: number; code: number };

async function check(sourceText: string): Promise<{ diagnostics: Diag[]; compiled: boolean }> {
  const map = new Map(await getFsMap());
  map.set("index.ts", sourceText);

  const system = createSystem(map);
  const host = createVirtualCompilerHost(system, compilerOptions, ts);

  const program = ts.createProgram({
    rootNames: ["index.ts"],
    options: compilerOptions,
    host: host.compilerHost,
  });

  const diags = ts.getPreEmitDiagnostics(program);
  const formatted: Diag[] = diags.map((d) => {
    const msg = ts.flattenDiagnosticMessageText(d.messageText, "\n");
    if (d.file && d.start !== undefined) {
      return {
        message: msg,
        code: d.code,
        line: d.file.getLineAndCharacterOfPosition(d.start).line + 1,
      };
    }
    return { message: msg, code: d.code };
  });
  return { diagnostics: formatted, compiled: formatted.length === 0 };
}

self.addEventListener("message", async (e: MessageEvent<CheckRequest>) => {
  const req = e.data;
  if (req.kind === "check") {
    try {
      const result = await check(req.sourceText);
      const response: CheckResponse = {
        id: req.id,
        kind: "check-result",
        diagnostics: result.diagnostics,
        compiled: result.compiled,
      };
      (self as unknown as Worker).postMessage(response);
    } catch (err) {
      const response: CheckResponse = {
        id: req.id,
        kind: "check-result",
        diagnostics: [{ message: String(err), code: -1 }],
        compiled: false,
      };
      (self as unknown as Worker).postMessage(response);
    }
  }
});

export type { CheckRequest, CheckResponse };
