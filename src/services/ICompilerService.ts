import { CompilerResponse, SupportedLanguage } from '../types/compiler.types';

export interface ICompilerService {
  execute(code: string, stdin?: string, language?: SupportedLanguage): Promise<CompilerResponse>;
}
