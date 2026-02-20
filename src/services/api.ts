import { Employee, ActivityLogEntry } from '../types/index';

const API_BASE = 'http://localhost:3000/api';

interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

export const api = {
  // Employee endpoints
  async getEmployees(): Promise<Employee[]> {
    const response = await fetch(`${API_BASE}/employees`);
    const data: ApiResponse<Employee[]> = await response.json();
    if (!data.success) throw new Error(data.error || 'Failed to fetch employees');
    return data.data || [];
  },

  async getEmployee(id: number): Promise<Employee> {
    const response = await fetch(`${API_BASE}/employees/${id}`);
    const data: ApiResponse<Employee> = await response.json();
    if (!data.success) throw new Error(data.error || 'Failed to fetch employee');
    return data.data!;
  },

  async assignTask(employeeId: number, task: string): Promise<Employee> {
    const response = await fetch(`${API_BASE}/employees/${employeeId}/assign-task`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ task })
    });
    const data: ApiResponse<Employee> = await response.json();
    if (!data.success) throw new Error(data.error || 'Failed to assign task');
    return data.data!;
  },

  // Activity log endpoints
  async getActivityLog(): Promise<ActivityLogEntry[]> {
    const response = await fetch(`${API_BASE}/activity-log`);
    const data: ApiResponse<ActivityLogEntry[]> = await response.json();
    if (!data.success) throw new Error(data.error || 'Failed to fetch activity log');
    return data.data || [];
  },

  // Utility endpoints
  async checkHealth(): Promise<boolean> {
    try {
      const response = await fetch(`${API_BASE}/health`);
      const data: ApiResponse<any> = await response.json();
      return data.success;
    } catch {
      return false;
    }
  },

  async reset(): Promise<void> {
    const response = await fetch(`${API_BASE}/reset`, { method: 'POST' });
    const data: ApiResponse<any> = await response.json();
    if (!data.success) throw new Error(data.error || 'Failed to reset data');
  }
};
