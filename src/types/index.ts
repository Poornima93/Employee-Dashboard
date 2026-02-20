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

export interface DashboardContextType {
  employees: Employee[];
  filteredEmployees: Employee[];
  activityLog: ActivityLogEntry[];
  searchTerm: string;
  filterStatus: 'All' | 'Online' | 'Offline';
  setSearchTerm: (term: string) => void;
  setFilterStatus: (status: 'All' | 'Online' | 'Offline') => void;
  assignTask: (employeeId: number, task: string) => Promise<void>;
  getEmployeeById: (id: number) => Employee | undefined;
}
