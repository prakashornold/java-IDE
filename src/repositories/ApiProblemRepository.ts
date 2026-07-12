import api from '../config/api';
import { IProblemRepository } from './IProblemRepository';
import { JavaProblem, ProblemFilter } from '../types/problem.types';

export class ApiProblemRepository implements IProblemRepository {
  async getAll(): Promise<JavaProblem[]> {
    try {
      const { data } = await api.get('/problems');
      return data || [];
    } catch {
      return [];
    }
  }

  async getById(id: string): Promise<JavaProblem | null> {
    try {
      const { data } = await api.get(`/problems/${id}`);
      return data;
    } catch {
      return null;
    }
  }

  async getByNumber(number: number): Promise<JavaProblem | null> {
    try {
      const { data } = await api.get(`/problems/by-number/${number}`);
      return data;
    } catch {
      return null;
    }
  }

  async getRandom(): Promise<JavaProblem | null> {
    try {
      const { data } = await api.get('/problems/random');
      return data;
    } catch {
      return null;
    }
  }

  async getByFilter(filter: ProblemFilter): Promise<JavaProblem[]> {
    try {
      const params: Record<string, string> = {};
      if (filter.difficulty && filter.difficulty !== 'all') params.difficulty = filter.difficulty;
      if (filter.searchTerm) params.search = filter.searchTerm;
      const { data } = await api.get('/problems', { params });
      return data || [];
    } catch {
      return [];
    }
  }
}
