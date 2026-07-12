import api from '../config/api';
import { UserProfile } from '../types/user.types';
import { AddProblemData, ProblemData } from '../types/problem.types';

export type { UserProfile, AddProblemData, ProblemData };

export class AdminService {
  async getAllUsers(
    page: number = 1,
    pageSize: number = 10,
    sortField?: string,
    sortDirection?: 'asc' | 'desc'
  ): Promise<{ users: UserProfile[]; total: number }> {
    const { data } = await api.get('/admin/users', {
      params: { page, pageSize, sortField, sortDirection },
    });
    return data;
  }

  async toggleUserBlockStatus(userId: string, currentStatus: boolean): Promise<void> {
    await api.patch(`/admin/users/${userId}/block`, { is_blocked: !currentStatus });
  }

  async toggleUserAdminStatus(userId: string, currentStatus: boolean): Promise<void> {
    await api.patch(`/admin/users/${userId}/admin`, { is_admin: !currentStatus });
  }

  async addProblem(problemData: AddProblemData): Promise<void> {
    await api.post('/problems', problemData);
  }

  async getAllProblems(
    page: number = 1,
    pageSize: number = 10,
    sortField?: string,
    sortDirection?: 'asc' | 'desc'
  ): Promise<{ problems: ProblemData[]; total: number }> {
    const { data } = await api.get('/problems/admin/list', {
      params: { page, pageSize, sortField, sortDirection },
    });
    return data;
  }

  async updateProblem(id: string, problemData: Partial<AddProblemData>): Promise<void> {
    await api.put(`/problems/${id}`, problemData);
  }

  async deleteProblem(id: string): Promise<void> {
    await api.delete(`/problems/${id}`);
  }

  async deleteUser(userId: string): Promise<void> {
    await api.delete(`/admin/users/${userId}`);
  }
}

export const adminService = new AdminService();
