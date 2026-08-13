import { useMemo } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';

interface MathTextProps {
  children: string;
  block?: boolean;
  className?: string;
}

/** Renders text with inline $...$ and block $$...$$ LaTeX delimiters. */
export function MathText({ children, block = false, className = '' }: MathTextProps) {
  const html = useMemo(() => {
    if (!children) return '';
    const parts: string[] = [];
    let remaining = children;
    const regex = block ? /\$\$([\s\S]+?)\$\$/g : /\$([^$]+?)\$/g;

    if (block && remaining.includes('$$')) {
      remaining.replace(regex, (_, tex) => {
        try {
          parts.push(katex.renderToString(tex.trim(), { displayMode: true, throwOnError: false }));
        } catch {
          parts.push(tex);
        }
        return '';
      });
      return parts.join('');
    }

    return remaining.split(/(\$\$[\s\S]+?\$\$|\$[^$]+?\$)/g).map((segment) => {
      if (segment.startsWith('$$') && segment.endsWith('$$')) {
        const tex = segment.slice(2, -2);
        try {
          return katex.renderToString(tex.trim(), { displayMode: true, throwOnError: false });
        } catch {
          return segment;
        }
      }
      if (segment.startsWith('$') && segment.endsWith('$')) {
        const tex = segment.slice(1, -1);
        try {
          return katex.renderToString(tex.trim(), { displayMode: false, throwOnError: false });
        } catch {
          return segment;
        }
      }
      return segment
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/\n/g, '<br/>');
    }).join('');
  }, [children, block]);

  if (block) {
    return <div className={className} dangerouslySetInnerHTML={{ __html: html }} />;
  }
  return <span className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}
