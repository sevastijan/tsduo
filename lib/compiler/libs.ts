export const LIB_FILES = [
  "lib.es2022.d.ts",
  "lib.dom.d.ts",
  "lib.dom.iterable.d.ts",
  "lib.webworker.d.ts",
] as const;

export type LibFile = (typeof LIB_FILES)[number];
