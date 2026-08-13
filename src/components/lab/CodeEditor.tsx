import { useState } from 'react';

export function CodeEditor({
  value,
  onChange,
  language,
  readOnly,
  rows = 14,
  label,
}: {
  value: string;
  onChange?: (v: string) => void;
  language?: string;
  readOnly?: boolean;
  rows?: number;
  label?: string;
}) {
  return (
    <div className="rounded-xl border border-border overflow-hidden bg-[#1e1e2e]">
      {label && (
        <div className="px-3 py-1.5 text-xs font-mono text-gray-400 border-b border-gray-700 bg-[#181825]">
          {label}{language ? ` · ${language}` : ''}
        </div>
      )}
      <textarea
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        readOnly={readOnly}
        rows={rows}
        spellCheck={false}
        className="w-full px-4 py-3 font-mono text-sm text-gray-100 bg-transparent resize-y focus:outline-none min-h-[120px]"
      />
    </div>
  );
}

export function CodeConsole({ output, error }: { output?: string; error?: string }) {
  if (!output && !error) return null;
  return (
    <div className="rounded-xl border border-border bg-[#11111b] p-3 mt-3">
      <p className="text-xs font-semibold text-gray-400 mb-2">Console</p>
      {output && <pre className="text-sm text-green-400 font-mono whitespace-pre-wrap">{output}</pre>}
      {error && <pre className="text-sm text-red-400 font-mono whitespace-pre-wrap mt-1">{error}</pre>}
    </div>
  );
}

export function WebPreview({ html, css, js }: { html: string; css: string; js: string }) {
  const [key, setKey] = useState(0);
  const doc = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${css}</style></head><body>${html}<script>try{${js}}catch(e){document.body.innerHTML+='<pre style="color:red">'+e+'</pre>';}</script></body></html>`;

  return (
    <div className="rounded-xl border border-border overflow-hidden">
      <div className="flex items-center justify-between px-3 py-1.5 bg-surface-muted border-b border-border">
        <span className="text-xs font-medium text-content-muted">Aperçu live</span>
        <button type="button" onClick={() => setKey((k) => k + 1)} className="text-xs text-primary-600 hover:underline">
          Actualiser
        </button>
      </div>
      <iframe
        key={key}
        title="preview"
        sandbox="allow-scripts"
        srcDoc={doc}
        className="w-full h-64 bg-white"
      />
    </div>
  );
}
