import katex from 'katex';

export type MathRenderMode = 'inline' | 'display' | 'auto';

const KATEX_OPTS = {
  throwOnError: false,
  strict: 'ignore' as const,
  trust: false,
  macros: {
    '\\RR': '\\mathbb{R}',
    '\\NN': '\\mathbb{N}',
    '\\ZZ': '\\mathbb{Z}',
    '\\QQ': '\\mathbb{Q}',
    '\\CC': '\\mathbb{C}',
  },
};

/** Delimiters: $$ $$, \[ \], $ $, \( \) */
const MATH_SEGMENT_RE =
  /\$\$([\s\S]+?)\$\$|\\\[([\s\S]+?)\\\]|\$([^$\n]+?)\$|\\\(([\s\S]+?)\\\)/g;

const LATEX_COMMAND_RE =
  /\\(?:frac|sqrt|sum|int|lim|log|ln|sin|cos|tan|text|mathbb|mathrm|mathbf|vec|overline|underline|dot|ddot|partial|left|right|begin|end|Rightarrow|Leftrightarrow|forall|exists|in|subset|infty|alpha|beta|gamma|theta|omega|mu|pi|tau|Delta|cdot|times|leq|geq|neq|approx|equiv|pm|mp|to|mapsto|le|ge|ne|not|quad|qquad|displaystyle|dfrac|tfrac|binom|choose|over|underbrace|overbrace)/;

/** Heuristic: undelimited formula blocks store raw LaTeX. */
export function looksLikeLatex(text: string): boolean {
  const t = text.trim();
  if (!t) return false;
  if (LATEX_COMMAND_RE.test(t)) return true;
  if (/[\^_]\{/.test(t)) return true;
  if (/[\^_][a-zA-Z0-9]/.test(t)) return true;
  if (/\\[a-zA-Z]+/.test(t)) return true;
  return false;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function renderLatex(tex: string, displayMode: boolean): string {
  try {
    return katex.renderToString(tex.trim(), {
      ...KATEX_OPTS,
      displayMode,
    });
  } catch {
    return escapeHtml(tex);
  }
}

/** Minimal markdown for lesson prose (bold, italic, headings, paragraphs). */
function renderPlainText(text: string): string {
  let html = escapeHtml(text);

  // ### Heading
  html = html.replace(/^### (.+)$/gm, '<strong class="block text-content font-semibold mt-3 mb-1">$1</strong>');
  // **bold**
  html = html.replace(/\*\*([^*]+)\*\*/g, '<strong class="font-semibold text-content">$1</strong>');
  // *italic*
  html = html.replace(/\*([^*]+)\*/g, '<em>$1</em>');
  // line breaks
  html = html.replace(/\n/g, '<br/>');

  return html;
}

type Segment = { kind: 'text' | 'math'; value: string; display: boolean };

function splitSegments(input: string): Segment[] {
  const segments: Segment[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  MATH_SEGMENT_RE.lastIndex = 0;
  while ((match = MATH_SEGMENT_RE.exec(input)) !== null) {
    if (match.index > lastIndex) {
      segments.push({
        kind: 'text',
        value: input.slice(lastIndex, match.index),
        display: false,
      });
    }
    const tex = (match[1] ?? match[2] ?? match[3] ?? match[4] ?? '').trim();
    const display = match[1] !== undefined || match[2] !== undefined;
    if (tex) {
      segments.push({ kind: 'math', value: tex, display });
    }
    lastIndex = match.lastIndex;
  }

  if (lastIndex < input.length) {
    segments.push({ kind: 'text', value: input.slice(lastIndex), display: false });
  }

  return segments;
}

function hasMathDelimiters(input: string): boolean {
  return (
    input.includes('$') ||
    input.includes('\\(') ||
    input.includes('\\[')
  );
}

/**
 * Render mixed French prose + LaTeX to HTML safe for dangerouslySetInnerHTML.
 * - inline mode: default for paragraphs
 * - display mode: formula cards — bare LaTeX rendered as display math
 * - auto: display if entire string is bare LaTeX
 */
export function renderMathContent(
  input: string,
  mode: MathRenderMode = 'inline'
): string {
  if (!input) return '';

  const trimmed = input.trim();

  // Pure undelimited LaTeX (formula blocks)
  if (
    (mode === 'display' || mode === 'auto') &&
    !hasMathDelimiters(trimmed) &&
    looksLikeLatex(trimmed)
  ) {
    return renderLatex(trimmed, true);
  }

  const segments = splitSegments(input);
  if (segments.length === 0) return renderPlainText(input);

  // Single text segment with no delimiters — plain prose
  if (segments.length === 1 && segments[0].kind === 'text') {
    return renderPlainText(segments[0].value);
  }

  return segments
    .map((seg) => {
      if (seg.kind === 'math') {
        const html = renderLatex(seg.value, seg.display);
        return seg.display
          ? `<span class="math-display-block">${html}</span>`
          : html;
      }
      return renderPlainText(seg.value);
    })
    .join('');
}
