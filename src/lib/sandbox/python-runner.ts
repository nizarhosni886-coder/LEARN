/** Pyodide loader — Python runs in WASM, isolated from the app shell. */

import type { CodeRunResult } from '@/lib/sandbox/types';

const PYODIDE_VERSION = '0.26.4';
const PYODIDE_CDN = `https://cdn.jsdelivr.net/pyodide/v0.26.4/full/`;

type PyodideInterface = {
  runPythonAsync: (code: string) => Promise<unknown>;
  setStdout: (opts: { batched: (msg: string) => void }) => void;
  setStderr: (opts: { batched: (msg: string) => void }) => void;
};

let pyodidePromise: Promise<PyodideInterface> | null = null;
let loadError: string | null = null;

declare global {
  interface Window {
    loadPyodide?: (opts: { indexURL: string }) => Promise<PyodideInterface>;
  }
}

function loadScript(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    if (document.querySelector(`script[src="${src}"]`)) {
      resolve();
      return;
    }
    const s = document.createElement('script');
    s.src = src;
    s.async = true;
    s.onload = () => resolve();
    s.onerror = () => reject(new Error(`Failed to load ${src}`));
    document.head.appendChild(s);
  });
}

export async function getPyodide(): Promise<PyodideInterface> {
  if (loadError) throw new Error(loadError);
  if (!pyodidePromise) {
    pyodidePromise = (async () => {
      await loadScript(`${PYODIDE_CDN}pyodide.js`);
      if (!window.loadPyodide) throw new Error('Pyodide unavailable');
      return window.loadPyodide({ indexURL: PYODIDE_CDN });
    })().catch((e) => {
      loadError = e instanceof Error ? e.message : 'Pyodide load failed';
      pyodidePromise = null;
      throw e;
    });
  }
  return pyodidePromise;
}

export async function runPythonCode(code: string, stdin?: string): Promise<CodeRunResult> {
  let stdout = '';
  let stderr = '';
  try {
    const pyodide = await getPyodide();
    pyodide.setStdout({ batched: (msg) => { stdout += msg; } });
    pyodide.setStderr({ batched: (msg) => { stderr += msg; } });

    const wrapped = stdin
      ? `
import sys
from io import StringIO
_input = """${stdin.replace(/\\/g, '\\\\').replace(/"/g, '\\"')}"""
sys.stdin = StringIO(_input)
${code}
`
      : code;

    await pyodide.runPythonAsync(wrapped);
    return { stdout: stdout.trimEnd(), stderr: stderr.trimEnd() };
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    return { stdout, stderr: stderr || msg, error: msg };
  }
}

export async function runPythonExpression(code: string, expression: string): Promise<CodeRunResult & { value?: string }> {
  try {
    const pyodide = await getPyodide();
    await pyodide.runPythonAsync(code);
    const raw = await pyodide.runPythonAsync(`str(${expression})`);
    return { stdout: '', stderr: '', value: String(raw ?? '') };
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    return { stdout: '', stderr: msg, error: msg };
  }
}

export function resetPyodideCache(): void {
  pyodidePromise = null;
  loadError = null;
}
