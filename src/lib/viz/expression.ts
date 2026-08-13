/** Safe math expression evaluator for interactive graphs (no eval/Function). */

type Token =
  | { type: 'num'; value: number }
  | { type: 'var' }
  | { type: 'op'; value: string }
  | { type: 'lp' }
  | { type: 'rp' }
  | { type: 'fn'; value: string };

const FUNS = new Set(['sin', 'cos', 'tan', 'exp', 'log', 'ln', 'sqrt', 'abs']);

function tokenize(input: string): Token[] {
  const s = input.replace(/\s+/g, '').replace(/\*\*/g, '^');
  const tokens: Token[] = [];
  let i = 0;
  while (i < s.length) {
    const ch = s[i];
    if (/[0-9.]/.test(ch)) {
      let j = i + 1;
      while (j < s.length && /[0-9.]/.test(s[j])) j++;
      tokens.push({ type: 'num', value: parseFloat(s.slice(i, j)) });
      i = j;
      continue;
    }
    if (/[a-zA-Z]/.test(ch)) {
      let j = i + 1;
      while (j < s.length && /[a-zA-Z0-9_]/.test(s[j])) j++;
      const word = s.slice(i, j);
      if (word === 'x' || word === 'n' || word === 't') tokens.push({ type: 'var' });
      else if (word === 'pi') tokens.push({ type: 'num', value: Math.PI });
      else if (word === 'e') tokens.push({ type: 'num', value: Math.E });
      else if (FUNS.has(word)) tokens.push({ type: 'fn', value: word === 'ln' ? 'log' : word });
      else throw new Error(`Unknown symbol: ${word}`);
      i = j;
      continue;
    }
    if ('+-*/^,'.includes(ch)) {
      tokens.push({ type: 'op', value: ch });
      i++;
      continue;
    }
    if (ch === '(') { tokens.push({ type: 'lp' }); i++; continue; }
    if (ch === ')') { tokens.push({ type: 'rp' }); i++; continue; }
    throw new Error(`Unexpected char: ${ch}`);
  }
  return tokens;
}

class Parser {
  private pos = 0;
  constructor(private tokens: Token[], private varValue: number) {}

  parse(): number {
    const v = this.expr();
    if (this.pos < this.tokens.length) throw new Error('Trailing tokens');
    return v;
  }

  private peek(): Token | undefined { return this.tokens[this.pos]; }

  private consume(): Token {
    const t = this.tokens[this.pos++];
    if (!t) throw new Error('Unexpected end');
    return t;
  }

  private expr(): number {
    let v = this.term();
    while (this.peek()?.type === 'op' && (this.peek() as Token & { value: string }).value.match(/^[+-]$/)) {
      const op = (this.consume() as { type: 'op'; value: string }).value;
      const r = this.term();
      v = op === '+' ? v + r : v - r;
    }
    return v;
  }

  private term(): number {
    let v = this.power();
    while (this.peek()?.type === 'op' && (this.peek() as Token & { value: string }).value.match(/^[*\/]$/)) {
      const op = (this.consume() as { type: 'op'; value: string }).value;
      const r = this.power();
      v = op === '*' ? v * r : v / r;
    }
    return v;
  }

  private power(): number {
    let v = this.unary();
    if (this.peek()?.type === 'op' && (this.peek() as Token & { value: string }).value === '^') {
      this.consume();
      const r = this.power();
      v = Math.pow(v, r);
    }
    return v;
  }

  private unary(): number {
    if (this.peek()?.type === 'op' && (this.peek() as Token & { value: string }).value === '-') {
      this.consume();
      return -this.unary();
    }
    if (this.peek()?.type === 'op' && (this.peek() as Token & { value: string }).value === '+') {
      this.consume();
      return this.unary();
    }
    return this.primary();
  }

  private primary(): number {
    const t = this.peek();
    if (!t) throw new Error('Unexpected end');

    if (t.type === 'fn') {
      const fn = (this.consume() as { type: 'fn'; value: string }).value;
      if (this.consume().type !== 'lp') throw new Error('Expected (');
      const arg = this.expr();
      if (this.consume().type !== 'rp') throw new Error('Expected )');
      switch (fn) {
        case 'sin': return Math.sin(arg);
        case 'cos': return Math.cos(arg);
        case 'tan': return Math.tan(arg);
        case 'exp': return Math.exp(arg);
        case 'log': return arg > 0 ? Math.log(arg) : NaN;
        case 'sqrt': return arg >= 0 ? Math.sqrt(arg) : NaN;
        case 'abs': return Math.abs(arg);
        default: throw new Error(`Unknown fn ${fn}`);
      }
    }

    if (t.type === 'num') {
      this.consume();
      return t.value;
    }
    if (t.type === 'var') {
      this.consume();
      return this.varValue;
    }
    if (t.type === 'lp') {
      this.consume();
      const v = this.expr();
      if (this.consume().type !== 'rp') throw new Error('Expected )');
      return v;
    }
    throw new Error('Unexpected token');
  }
}

/** Compile expression string to a numeric function. Returns NaN on invalid input. */
export function compileExpression(expr: string): (value: number) => number {
  const trimmed = expr.trim();
  if (!trimmed) return () => NaN;
  try {
    const tokens = tokenize(trimmed);
    return (value: number) => {
      try {
        return new Parser(tokens, value).parse();
      } catch {
        return NaN;
      }
    };
  } catch {
    return () => NaN;
  }
}

/** Numeric derivative via central difference (for tangent display). */
export function numericalDerivative(fn: (x: number) => number, x: number, h = 1e-5): number {
  return (fn(x + h) - fn(x - h)) / (2 * h);
}
