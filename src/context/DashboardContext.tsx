import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { Employee, ActivityLogEntry, DashboardContextType } from '../types/index';
import { api } from '../services/api';

const DashboardContext = createContext<DashboardContextType | undefined>(undefined);

export const DashboardProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [filteredEmployees, setFilteredEmployees] = useState<Employee[]>([]);
  const [activityLog, setActivityLog] = useState<ActivityLogEntry[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'All' | 'Online' | 'Offline'>('All');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Load employees and activity log from backend
  useEffect(() => {
    const loadData = async () => {
      try {
        setIsLoading(true);
        setError(null);

        // Check backend health
        const isHealthy = await api.checkHealth();
        if (!isHealthy) {
          throw new Error('Backend server is not running');
        }

        // Fetch employees and activity log
        const [employeesData, logsData] = await Promise.all([
          api.getEmployees(),
          api.getActivityLog()
        ]);

        setEmployees(employeesData);
        setActivityLog(logsData);
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Failed to load data';
        setError(errorMessage);
        console.error('Failed to load dashboard data:', err);
      } finally {
        setIsLoading(false);
      }
    };

    loadData();

    // Poll for updates every 5 seconds
    const pollInterval = setInterval(loadData, 5000);
    return () => clearInterval(pollInterval);
  }, []);

  // Update filtered employees based on search and filter
  useEffect(() => {
    let filtered = employees.filter(employee => {
      const matchesSearch = employee.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = filterStatus === 'All' || employee.status === filterStatus;
      return matchesSearch && matchesStatus;
    });
    setFilteredEmployees(filtered);
  }, [employees, searchTerm, filterStatus]);

  const assignTask = useCallback(async (employeeId: number, task: string) => {
    try {
      const updatedEmployee = await api.assignTask(employeeId, task);

      // Update local state with new employee data
      setEmployees(prevEmployees =>
        prevEmployees.map(emp =>
          emp.id === employeeId ? updatedEmployee : emp
        )
      );

      // Refresh activity log
      const updatedLogs = await api.getActivityLog();
      setActivityLog(updatedLogs);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to assign task';
      console.error('Error assigning task:', err);
      setError(errorMessage);
    }
  }, []);

  const getEmployeeById = useCallback((id: number): Employee | undefined => {
    return employees.find(emp => emp.id === id);
  }, [employees]);

  return (
    <DashboardContext.Provider
      value={{
        employees,
        filteredEmployees,
        activityLog,
        searchTerm,
        filterStatus,
        setSearchTerm,
        setFilterStatus,
        assignTask,
        getEmployeeById,
      }}
    >
      {children}
    </DashboardContext.Provider>
  );
};

export const useDashboard = (): DashboardContextType => {
  const context = useContext(DashboardContext);
  if (!context) {
    throw new Error('useDashboard must be used within DashboardProvider');
  }
  return context;
};
