"use client";

import dynamic from "next/dynamic";
import { useRef, useState } from "react";
import type { OnMount } from "@monaco-editor/react";
import { MobileToolbar } from "./MobileToolbar";

const Editor = dynamic(() => import("@monaco-editor/react").then((m) => m.default), {
  ssr: false,
  loading: () => <div className="h-[50vh] bg-slate-900 animate-pulse rounded" />,
});

interface Props {
  value: string;
  onChange: (v: string) => void;
  height?: string;
  readOnly?: boolean | undefined;
  language?: string;
}

export function MonacoEditor({ value, onChange, height = "50vh", readOnly = false, language = "typescript" }: Props) {
  const editorRef = useRef<Parameters<OnMount>[0] | null>(null);
  const [fullscreen, setFullscreen] = useState(false);

  const onMount: OnMount = (editor) => {
    editorRef.current = editor;
  };

  const insert = (text: string) => {
    const ed = editorRef.current;
    if (!ed) return;
    const sel = ed.getSelection();
    if (!sel) return;
    ed.executeEdits("mobile-toolbar", [{ range: sel, text, forceMoveMarkers: true }]);
    ed.focus();
  };

  const editor = (
    <Editor
      value={value}
      language={language}
      theme="vs-dark"
      onChange={(v) => onChange(v ?? "")}
      onMount={onMount}
      height={fullscreen ? "100dvh" : height}
      options={{
        minimap: { enabled: false },
        lineNumbers: "off",
        wordWrap: "on",
        fontSize: 14,
        scrollBeyondLastLine: false,
        readOnly,
        fixedOverflowWidgets: true,
      }}
    />
  );

  if (fullscreen) {
    return (
      <div className="fixed inset-0 z-30 bg-slate-900 flex flex-col">
        <div className="flex justify-between items-center p-2 border-b border-slate-700">
          <span className="text-sm text-slate-300 px-2">Edytor</span>
          <button
            onClick={() => setFullscreen(false)}
            className="px-3 py-1 rounded bg-slate-700 text-white text-sm"
          >
            Zamknij
          </button>
        </div>
        <div className="flex-1">{editor}</div>
        <MobileToolbar onInsert={insert} />
      </div>
    );
  }

  return (
    <div className="border border-slate-700 rounded overflow-hidden">
      <div className="flex justify-end p-1 bg-slate-800 sm:hidden">
        <button
          onClick={() => setFullscreen(true)}
          className="px-2 py-1 text-xs text-slate-300"
        >
          ⛶ Pełny ekran
        </button>
      </div>
      {editor}
      <MobileToolbar onInsert={insert} />
    </div>
  );
}
