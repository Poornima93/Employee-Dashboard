export interface Employee {
  id: number;
  name: string;
  role: string;
  status: 'Online' | 'Offline';
  currentTask: string;
  avatar: string;
}

export interface ActivityLogEntry {
  id: number;
  timestamp: string;
  action: string;
}

export interface TaskAssignmentRequest {
  employeeId: number;
  task: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}
