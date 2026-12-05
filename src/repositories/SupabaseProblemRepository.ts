import { supabase } from '../lib/supabase';
import { IProblemRepository } from './IProblemRepository';
import { JavaProblem, ProblemFilter } from '../types/problem.types';

const TABLE = 'java_problems';
const COLUMNS = 'id, number, title, category, difficulty, description, input, output, starter_code, solution_code, python_starter_code, python_solution_code, hints, created_at, updated_at';

function normalize(row: Record<string, unknown> | null): JavaProblem | null {
  if (!row) return null;
  return row as unknown as JavaProblem;
}

export class SupabaseProblemRepository implements IProblemRepository {
  async getAll(): Promise<JavaProblem[]> {
    const { data, error } = await supabase
      .from(TABLE)
      .select(COLUMNS)
      .order('number', { ascending: true });
    if (error) return [];
    return (data ?? []) as unknown as JavaProblem[];
  }

  async getById(id: string): Promise<JavaProblem | null> {
    const { data, error } = await supabase
      .from(TABLE)
      .select(COLUMNS)
      .eq('id', id)
      .maybeSingle();
    if (error) return null;
    return normalize(data);
  }

  async getByNumber(number: number): Promise<JavaProblem | null> {
    const { data, error } = await supabase
      .from(TABLE)
      .select(COLUMNS)
      .eq('number', number)
      .maybeSingle();
    if (error) return null;
    return normalize(data);
  }

  async getRandom(): Promise<JavaProblem | null> {
    const { data, error } = await supabase
      .rpc('get_random_problem');
    if (error) {
      const { data: rows, error: err2 } = await supabase
        .from(TABLE)
        .select(COLUMNS);
      if (err2 || !rows || !rows.length) return null;
      return normalize(rows[Math.floor(Math.random() * rows.length)]);
    }
    return normalize(data);
  }

  async getByFilter(filter: ProblemFilter): Promise<JavaProblem[]> {
    let query = supabase.from(TABLE).select(COLUMNS);
    if (filter.difficulty && filter.difficulty !== 'all') {
      query = query.eq('difficulty', filter.difficulty);
    }
    if (filter.searchTerm) {
      query = query.ilike('title', `%${filter.searchTerm}%`);
    }
    const { data, error } = await query.order('number', { ascending: true });
    if (error) return [];
    return (data ?? []) as unknown as JavaProblem[];
  }
}
