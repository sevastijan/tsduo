/// <reference lib="webworker" />

import initSqlJs, { type Database, type SqlJsStatic } from "sql.js";

type RunRequest = { id: number; kind: "run"; schema: string; query: string };
type RunResponse = {
  id: number;
  kind: "run-result";
  columns: string[];
  rows: Array<Array<string | number | null>>;
  error?: string;
};

let sqlJs: SqlJsStatic | null = null;

async function getSql(): Promise<SqlJsStatic> {
  if (sqlJs) return sqlJs;
  sqlJs = await initSqlJs({
    locateFile: (f: string) => `https://sql.js.org/dist/${f}`,
  });
  return sqlJs;
}

async function run(id: number, schema: string, query: string): Promise<RunResponse> {
  try {
    const SQL = await getSql();
    const db: Database = new SQL.Database();
    db.run(schema);
    const stmts = db.exec(query);
    db.close();
    if (stmts.length === 0) {
      return { id, kind: "run-result", columns: [], rows: [] };
    }
    const last = stmts[stmts.length - 1]!;
    return {
      id,
      kind: "run-result",
      columns: last.columns,
      rows: last.values.map((row) =>
        row.map((v) => (v === undefined ? null : (v as string | number | null))),
      ),
    };
  } catch (err) {
    return {
      id,
      kind: "run-result",
      columns: [],
      rows: [],
      error: err instanceof Error ? err.message : String(err),
    };
  }
}

self.addEventListener("message", async (e: MessageEvent<RunRequest>) => {
  const req = e.data;
  if (req.kind === "run") {
    const result = await run(req.id, req.schema, req.query);
    (self as unknown as Worker).postMessage(result);
  }
});

export type { RunRequest, RunResponse };
