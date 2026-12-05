export type SupportedLanguage = 'java' | 'python';

export interface CompilerRequest {
  language: SupportedLanguage;
  code: string;
  stdin: string;
  filename: string;
}

export interface CompilerResponse {
  output?: string;
  error?: string;
  status?: string;
  time?: string | null;
  memory?: number | null;
}

export interface CodeStatus {
  id: number;
  description: string;
}

export interface CompilerAPIResponse {
  data: {
    output?: string;
    error?: string;
    codeStatus?: CodeStatus;
    time?: string | null;
    memory?: number | null;
  };
}
