import { useMemo } from 'react';
import 'katex/dist/katex.min.css';
import { renderMathContent, type MathRenderMode } from '@/lib/math-render';

interface MathTextProps {
  children: string;
  /** @deprecated use `mode="display"` */
  block?: boolean;
  mode?: MathRenderMode;
  className?: string;
  as?: 'span' | 'div' | 'p';
}

/**
 * Renders French educational text with embedded LaTeX.
 * Supports $...$, $$...$$, \(...\), \[...\], and bare LaTeX in display mode.
 */
export function MathText({
  children,
  block = false,
  mode,
  className = '',
  as,
}: MathTextProps) {
  const resolvedMode: MathRenderMode = mode ?? (block ? 'display' : 'inline');

  const html = useMemo(
    () => renderMathContent(children ?? '', resolvedMode),
    [children, resolvedMode]
  );

  const Tag = as ?? (resolvedMode === 'display' ? 'div' : 'span');
  const baseClass =
    resolvedMode === 'display'
      ? `math-rich-text math-rich-text--display ${className}`.trim()
      : `math-rich-text ${className}`.trim();

  return <Tag className={baseClass} dangerouslySetInnerHTML={{ __html: html }} />;
}
