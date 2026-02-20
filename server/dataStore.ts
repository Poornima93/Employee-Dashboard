import { Employee, ActivityLogEntry } from './types';

// Mock initial employees data
const initialEmployees: Employee[] = [
  {
    id: 1,
    name: 'Poornima',
    role: 'Frontend Developer',
    status: 'Online',
    currentTask: 'Fix responsive issues',
    avatar: '👩‍💻'
  },
  {
    id: 2,
    name: 'Rajesh',
    role: 'Backend Developer',
    status: 'Online',
    currentTask: 'Database migration',
    avatar: '👨‍💻'
  },
  {
    id: 3,
    name: 'Priya',
    role: 'UI/UX Designer',
    status: 'Offline',
    currentTask: 'Design system update',
    avatar: '👩‍🎨'
  },
  {
    id: 4,
    name: 'Aditya',
    role: 'DevOps Engineer',
    status: 'Online',
    currentTask: 'CI/CD pipeline setup',
    avatar: '👨‍🔧'
  },
  {
    id: 5,
    name: 'Neha',
    role: 'QA Engineer',
    status: 'Online',
    currentTask: 'Test automation',
    avatar: '👩‍🔬'
  },
  {
    id: 6,
    name: 'Vikram',
    role: 'Product Manager',
    status: 'Offline',
    currentTask: 'Sprint planning',
    avatar: '👨‍💼'
  }
];

// In-memory data store
class DataStore {
  private employees: Employee[] = JSON.parse(JSON.stringify(initialEmployees));
  private activityLog: ActivityLogEntry[] = [];
  private nextLogId: number = 1;

  // Employee Methods
  getEmployees(): Employee[] {
    return JSON.parse(JSON.stringify(this.employees));
  }

  getEmployeeById(id: number): Employee | undefined {
    return JSON.parse(JSON.stringify(this.employees.find(e => e.id === id)));
  }

  updateEmployee(id: number, updates: Partial<Employee>): Employee | undefined {
    const index = this.employees.findIndex(e => e.id === id);
    if (index !== -1) {
      this.employees[index] = { ...this.employees[index], ...updates };
      return JSON.parse(JSON.stringify(this.employees[index]));
    }
    return undefined;
  }

  // Activity Log Methods
  getActivityLog(): ActivityLogEntry[] {
    return JSON.parse(JSON.stringify(this.activityLog));
  }

  addActivityLog(action: string): ActivityLogEntry {
    const entry: ActivityLogEntry = {
      id: this.nextLogId++,
      timestamp: new Date().toLocaleTimeString(),
      action
    };
    this.activityLog.unshift(entry); // Add to beginning
    return entry;
  }

  // Reset data
  reset(): void {
    this.employees = JSON.parse(JSON.stringify(initialEmployees));
    this.activityLog = [];
    this.nextLogId = 1;
  }
}

// Export singleton instance
export const dataStore = new DataStore();
