import { SupportedLanguage } from '../types/compiler.types';
import { formatJavaCode } from './javaFormatter';

/**
 * Format source code for the given language.
 * Java uses the dedicated tokenizing formatter; Python falls back to
 * a conservative whitespace cleanup (PEP-8-ish indentation preserved).
 */
export function formatCode(code: string, language: SupportedLanguage): string {
  if (!code || !code.trim()) return code;
  return language === 'python' ? formatPythonCode(code) : formatJavaCode(code);
}

function formatPythonCode(src: string): string {
  const normalized = src.replace(/\r\n?/g, '\n').replace(/\t/g, '    ');
  const rawLines = normalized.split('\n');

  const out: string[] = [];
  let prevBlank = false;
  for (const line of rawLines) {
    const rstrip = line.replace(/\s+$/, '');
    if (rstrip.trim() === '') {
      if (!prevBlank) out.push('');
      prevBlank = true;
      continue;
    }
    prevBlank = false;
    const leading = (rstrip.match(/^ */)?.[0] ?? '').length;
    const indent = ' '.repeat(Math.ceil(leading / 4) * 4);
    out.push(indent + rstrip.trim());
  }
  while (out.length && out[0] === '') out.shift();
  while (out.length && out[out.length - 1] === '') out.pop();
  return out.join('\n');
}
