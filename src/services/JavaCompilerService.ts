import axios from 'axios';
import { ICompilerService } from './ICompilerService';
import { CompilerRequest, CompilerResponse, CompilerAPIResponse, SupportedLanguage } from '../types/compiler.types';
import { supabase } from '../lib/supabase';

const DEFAULT_LANGUAGE: SupportedLanguage = 'java';
const EDGE_FUNCTION_SLUG = 'compile-java';

export class JavaCompilerService implements ICompilerService {
  private get functionUrl(): string {
    const base = (import.meta.env.VITE_SUPABASE_URL as string) || '';
    return `${base}/functions/v1/${EDGE_FUNCTION_SLUG}`;
  }

  private extractMainClassName(code: string): string {
    const publicClassRegex = /public\s+class\s+(\w+)\s*\{[\s\S]*?public\s+static\s+void\s+main\s*\(\s*String\s*\[\s*\]\s*\w+\s*\)/;
    const publicMatch = code.match(publicClassRegex);
    if (publicMatch && publicMatch[1]) {
      return publicMatch[1];
    }

    const classWithMainRegex = /class\s+(\w+)\s*\{[\s\S]*?public\s+static\s+void\s+main\s*\(\s*String\s*\[\s*\]\s*\w+\s*\)/;
    const classMatch = code.match(classWithMainRegex);
    if (classMatch && classMatch[1]) {
      return classMatch[1];
    }

    const anyPublicClassRegex = /public\s+class\s+(\w+)/;
    const anyPublicMatch = code.match(anyPublicClassRegex);
    if (anyPublicMatch && anyPublicMatch[1]) {
      return anyPublicMatch[1];
    }

    return 'Main';
  }

  private buildFilename(language: SupportedLanguage, code: string): string {
    if (language === 'python') {
      const match = code.match(/^\s*(?:class|def)\s+(\w+)/m);
      return match && match[1] ? match[1] : 'Main';
    }
    return this.extractMainClassName(code);
  }

  async execute(code: string, stdin: string = '', language: SupportedLanguage = DEFAULT_LANGUAGE): Promise<CompilerResponse> {
    const url = this.functionUrl;
    if (!url || !url.startsWith('http')) {
      return { error: 'Compiler endpoint is not configured. Set VITE_SUPABASE_URL in your environment.', status: 'error' };
    }

    try {
      const filename = this.buildFilename(language, code);
      const payload: CompilerRequest = { language, code, stdin, filename };

      const anonKey = (import.meta.env.VITE_SUPABASE_ANON_KEY as string) || '';

      const response = await axios.post<CompilerAPIResponse>(url, payload, {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${anonKey}`,
          apikey: anonKey,
        },
        timeout: 30000,
      });

      const apiData = response.data.data;

      if (apiData.error) {
        return {
          error: apiData.error,
          status: 'error',
          time: apiData.time ?? null,
          memory: apiData.memory ?? null,
        };
      }

      if (apiData.output !== undefined) {
        return {
          output: apiData.output,
          status: 'success',
          time: apiData.time ?? null,
          memory: apiData.memory ?? null,
        };
      }

      return {
        output: 'Code executed successfully with no output',
        status: 'success',
        time: apiData.time ?? null,
        memory: apiData.memory ?? null,
      };
    } catch (error) {
      if (axios.isAxiosError(error)) {
        if (error.response) {
          const errorData = error.response.data as { data?: { error?: string }; error?: string };
          return {
            error: errorData?.data?.error || errorData?.error || `Compiler request failed (${error.response.status}).`,
            status: 'error',
          };
        } else if (error.request) {
          return {
            error: 'Network error: Unable to reach the compiler service. Please check your connection and try again.',
            status: 'error',
          };
        } else if (error.code === 'ECONNABORTED') {
          return {
            error: 'Request timeout: The compiler took too long to respond.',
            status: 'error',
          };
        }
      }
      return {
        error: `An unexpected error occurred: ${error instanceof Error ? error.message : 'Unknown error'}`,
        status: 'error',
      };
    }
  }
}
