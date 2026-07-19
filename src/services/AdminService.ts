import { supabase } from '../lib/supabase';
import { UserProfile } from '../types/user.types';
import { AddProblemData, ProblemData } from '../types/problem.types';
import { formatJavaCode } from '../utils/javaFormatter';

export type { UserProfile, AddProblemData, ProblemData };

const USER_COLS = 'id, email, first_name, last_name, avatar_url, is_admin, is_blocked, created_at';
const PROBLEM_COLS = 'id, number, title, category, difficulty, description, input, output, starter_code, solution_code, hints, created_at, updated_at';

const USER_SORT_MAP: Record<string, string> = {
  name: 'first_name',
  email: 'email',
  joined: 'created_at',
  role: 'is_admin',
};

const PROBLEM_SORT_MAP: Record<string, string> = {
  number: 'number',
  title: 'title',
  category: 'category',
  difficulty: 'difficulty',
  created: 'created_at',
};

export class AdminService {
  async getAllUsers(
    page: number = 1,
    pageSize: number = 10,
    sortField?: string,
    sortDirection?: 'asc' | 'desc'
  ): Promise<{ users: UserProfile[]; total: number }> {
    const rangeFrom = (page - 1) * pageSize;
    const rangeTo = rangeFrom + pageSize - 1;

    let query = supabase.from('user_profiles').select(USER_COLS, { count: 'exact' });
    if (sortField && USER_SORT_MAP[sortField] && sortDirection) {
      query = query.order(USER_SORT_MAP[sortField], { ascending: sortDirection === 'asc' });
    } else {
      query = query.order('created_at', { ascending: false });
    }
    query = query.range(rangeFrom, rangeTo);

    const { data, count, error } = await query;
    if (error) throw new Error(error.message);
    return { users: (data ?? []) as unknown as UserProfile[], total: count ?? 0 };
  }

  async toggleUserBlockStatus(userId: string, currentStatus: boolean): Promise<void> {
    const { error } = await supabase
      .from('user_profiles')
      .update({ is_blocked: !currentStatus, updated_at: new Date().toISOString() })
      .eq('id', userId);
    if (error) throw new Error(error.message);
  }

  async toggleUserAdminStatus(userId: string, currentStatus: boolean): Promise<void> {
    const { error } = await supabase
      .from('user_profiles')
      .update({ is_admin: !currentStatus, updated_at: new Date().toISOString() })
      .eq('id', userId);
    if (error) throw new Error(error.message);
  }

  async addProblem(problemData: AddProblemData): Promise<void> {
    const { data: lastRow } = await supabase
      .from('java_problems')
      .select('number')
      .order('number', { ascending: false })
      .limit(1)
      .maybeSingle();
    const nextNumber = ((lastRow as { number?: number } | null)?.number ?? 0) + 1;

    const { error } = await supabase.from('java_problems').insert({
      title: problemData.title,
      category: problemData.category,
      difficulty: problemData.difficulty,
      description: problemData.description || '',
      input: problemData.input || '',
      output: problemData.output || '',
      starter_code: formatJavaCode(problemData.starter_code),
      solution_code: formatJavaCode(problemData.solution_code),
      hints: problemData.hints || '',
      number: nextNumber,
    });
    if (error) throw new Error(error.message);
  }

  async getAllProblems(
    page: number = 1,
    pageSize: number = 10,
    sortField?: string,
    sortDirection?: 'asc' | 'desc'
  ): Promise<{ problems: ProblemData[]; total: number }> {
    const rangeFrom = (page - 1) * pageSize;
    const rangeTo = rangeFrom + pageSize - 1;

    let query = supabase.from('java_problems').select(PROBLEM_COLS, { count: 'exact' });
    if (sortField && PROBLEM_SORT_MAP[sortField] && sortDirection) {
      query = query.order(PROBLEM_SORT_MAP[sortField], { ascending: sortDirection === 'asc' });
    } else {
      query = query.order('created_at', { ascending: false });
    }
    query = query.range(rangeFrom, rangeTo);

    const { data, count, error } = await query;
    if (error) throw new Error(error.message);
    return { problems: (data ?? []) as unknown as ProblemData[], total: count ?? 0 };
  }

  async updateProblem(id: string, problemData: Partial<AddProblemData>): Promise<void> {
    const payload: Record<string, unknown> = { ...problemData, updated_at: new Date().toISOString() };
    if (typeof payload.starter_code === 'string') {
      payload.starter_code = formatJavaCode(payload.starter_code);
    }
    if (typeof payload.solution_code === 'string') {
      payload.solution_code = formatJavaCode(payload.solution_code);
    }
    const { error } = await supabase
      .from('java_problems')
      .update(payload)
      .eq('id', id);
    if (error) throw new Error(error.message);
  }

  async deleteProblem(id: string): Promise<void> {
    const { error } = await supabase.from('java_problems').delete().eq('id', id);
    if (error) throw new Error(error.message);
  }

  async deleteUser(userId: string): Promise<void> {
    const { error: profileError } = await supabase
      .from('user_profiles')
      .delete()
      .eq('id', userId);
    if (profileError) throw new Error(profileError.message);
  }
}

export const adminService = new AdminService();
