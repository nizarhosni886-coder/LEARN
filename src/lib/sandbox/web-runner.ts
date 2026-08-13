/** Web lab — HTML/CSS/JS preview in sandboxed iframe + DOM tests. */

import type { CodeTestCase, CodeTestResult } from '@/lib/sandbox/types';

export function buildWebPreviewDocument(html: string, css: string, js: string): string {
  return `<!DOCTYPE html>
<html><head><meta charset="utf-8"><style>${css}</style></head><body>
${html}
<script>try{${js}}catch(e){document.body.innerHTML+='<pre style="color:red">'+e+'</pre>';}</script>
</body></html>`;
}

export async function runWebTests(
  html: string,
  css: string,
  js: string,
  tests: CodeTestCase[],
): Promise<CodeTestResult[]> {
  return new Promise((resolve) => {
    const iframe = document.createElement('iframe');
    iframe.setAttribute('sandbox', 'allow-scripts allow-same-origin');
    iframe.style.cssText = 'position:fixed;width:0;height:0;border:0;visibility:hidden';
    document.body.appendChild(iframe);

    const cleanup = () => iframe.remove();

    iframe.onload = () => {
      try {
        const doc = iframe.contentDocument;
        if (!doc) {
          cleanup();
          resolve(tests.map((t) => ({
            id: t.id, name: t.name, passed: false, error: 'Iframe inaccessible', hidden: t.hidden,
          })));
          return;
        }

        const results: CodeTestResult[] = tests.map((test) => {
          if (test.type === 'html_contains') {
            const actual = doc.documentElement.outerHTML;
            const passed = actual.includes(test.expected);
            return {
              id: test.id,
              name: test.name,
              passed,
              expected: test.expected,
              actual: passed ? test.expected : '(non trouvé)',
              hidden: test.hidden,
            };
          }
          if (test.type === 'js_dom_text') {
            const [selector, text] = test.expected.includes('|')
              ? test.expected.split('|')
              : ['#app', test.expected];
            const el = doc.querySelector(selector.trim());
            const actual = el?.textContent?.trim() ?? '';
            const expectedText = (text ?? test.expected).trim();
            return {
              id: test.id,
              name: test.name,
              passed: actual.includes(expectedText),
              expected: expectedText,
              actual: actual || '(vide)',
              hidden: test.hidden,
            };
          }
          return {
            id: test.id,
            name: test.name,
            passed: false,
            error: `Type inconnu: ${test.type}`,
            hidden: test.hidden,
          };
        });
        cleanup();
        resolve(results);
      } catch (e) {
        const msg = e instanceof Error ? e.message : String(e);
        cleanup();
        resolve(tests.map((t) => ({
          id: t.id, name: t.name, passed: false, error: msg, hidden: t.hidden,
        })));
      }
    };

    iframe.srcdoc = buildWebPreviewDocument(html, css, js);
  });
}
