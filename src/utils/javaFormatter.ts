/**
 * Lightweight Java code formatter.
 * Handles indentation (4 spaces), brace placement, statement newlines,
 * and trims trailing whitespace. String literals, char literals, and
 * comments are tokenized so braces inside them do not affect depth.
 */
const INDENT = '    ';
const MAX_BLANK = 1;

type TokenType = 'string' | 'char' | 'lineComment' | 'blockComment' | 'code';

interface Token {
  type: TokenType;
  value: string;
}

function tokenize(src: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;
  const n = src.length;
  let code = '';

  const flushCode = () => {
    if (code) {
      tokens.push({ type: 'code', value: code });
      code = '';
    }
  };

  while (i < n) {
    const ch = src[i];
    const next = src[i + 1];

    if (ch === '"') {
      flushCode();
      let val = '"';
      i++;
      if (src[i] === '"' && src[i + 1] === '"') {
        val += '""';
        i += 2;
        while (i < n && !(src[i] === '"' && src[i + 1] === '"' && src[i + 2] === '"')) {
          if (src[i] === '\\' && i + 1 < n) { val += src[i] + src[i + 1]; i += 2; continue; }
          val += src[i];
          i++;
        }
        if (i < n) { val += '"""'; i += 3; }
      } else {
        while (i < n && src[i] !== '"') {
          if (src[i] === '\\' && i + 1 < n) { val += src[i] + src[i + 1]; i += 2; continue; }
          val += src[i];
          i++;
        }
        if (i < n) { val += '"'; i++; }
      }
      tokens.push({ type: 'string', value: val });
      continue;
    }

    if (ch === "'") {
      flushCode();
      let val = "'";
      i++;
      while (i < n && src[i] !== "'") {
        if (src[i] === '\\' && i + 1 < n) { val += src[i] + src[i + 1]; i += 2; continue; }
        val += src[i];
        i++;
      }
      if (i < n) { val += "'"; i++; }
      tokens.push({ type: 'char', value: val });
      continue;
    }

    if (ch === '/' && next === '/') {
      flushCode();
      let val = '';
      while (i < n && src[i] !== '\n') { val += src[i]; i++; }
      tokens.push({ type: 'lineComment', value: val });
      continue;
    }

    if (ch === '/' && next === '*') {
      flushCode();
      let val = '/*';
      i += 2;
      while (i < n && !(src[i] === '*' && src[i + 1] === '/')) { val += src[i]; i++; }
      if (i < n) { val += '*/'; i += 2; }
      tokens.push({ type: 'blockComment', value: val });
      continue;
    }

    code += ch;
    i++;
  }

  flushCode();
  return tokens;
}

function normalizeCode(value: string): string {
  return value
    .replace(/\r\n?/g, '\n')
    .replace(/\t/g, INDENT)
    .replace(/[ \t]+/g, ' ')
    .replace(/\s+$/g, '');
}

export function formatJavaCode(input: string): string {
  if (!input || !input.trim()) return input;

  const src = normalizeCode(input);
  const tokens = tokenize(src);

  const lines: string[] = [];
  let depth = 0;
  let parenDepth = 0;
  let blankCount = 0;
  let current = '';

  const pad = () => INDENT.repeat(Math.max(0, depth));

  const pushLine = (text: string) => {
    const trimmed = text.replace(/\s+$/, '');
    if (trimmed === '') {
      blankCount++;
      if (blankCount <= MAX_BLANK) lines.push('');
      return;
    }
    blankCount = 0;
    lines.push(trimmed);
  };

  const flushCurrent = () => {
    if (current.trim()) {
      pushLine(pad() + current.trim());
    }
    current = '';
  };

  for (const token of tokens) {
    if (token.type === 'code') {
      const chars = token.value;
      let j = 0;
      while (j < chars.length) {
        const c = chars[j];

        if (c === '\n') {
          flushCurrent();
          j++;
          continue;
        }

        if (c === '{') {
          flushCurrent();
          pushLine(pad() + '{');
          depth++;
          j++;
          continue;
        }

        if (c === '}') {
          flushCurrent();
          depth = Math.max(0, depth - 1);
          pushLine(pad() + '}');
          j++;
          continue;
        }

        if (c === '(') {
          current += '(';
          parenDepth++;
          j++;
          continue;
        }

        if (c === ')') {
          current += ')';
          parenDepth = Math.max(0, parenDepth - 1);
          j++;
          continue;
        }

        if (c === ';' && parenDepth === 0) {
          current += ';';
          flushCurrent();
          j++;
          continue;
        }

        current += c;
        j++;
      }
      continue;
    }

    if (token.type === 'lineComment') {
      flushCurrent();
      pushLine(pad() + token.value.trim());
      continue;
    }

    if (token.type === 'blockComment') {
      flushCurrent();
      const body = token.value
        .replace(/^\/\*/, '')
        .replace(/\*\/$/, '')
        .replace(/^\s*\*/, '')
        .trim();
      pushLine(pad() + (body ? `/* ${body} */` : '/* */'));
      continue;
    }

    // string / char: inline into current line
    current += token.value;
  }

  flushCurrent();

  while (lines.length && lines[0] === '') lines.shift();
  while (lines.length && lines[lines.length - 1] === '') lines.pop();

  return lines.join('\n');
}
