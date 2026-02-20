import React, { useState, useEffect } from 'react';
import { DashboardProvider, useDashboard } from './context/DashboardContext';
import { EmployeeCard } from './components/EmployeeCard';
import { TaskModal } from './components/TaskModal';
import { ActivityLog } from './components/ActivityLog';
import { Employee } from './types/index';
import { api } from './services/api';
import './App.css';

const DashboardContent: React.FC = () => {
  const { filteredEmployees, searchTerm, filterStatus, setSearchTerm, setFilterStatus, assignTask } = useDashboard();
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isActivityLogOpen, setIsActivityLogOpen] = useState(false);
  const { activityLog } = useDashboard();
  const [backendStatus, setBackendStatus] = useState<'connected' | 'disconnected' | 'loading'>('loading');

  useEffect(() => {
    const checkBackendStatus = async () => {
      const isHealthy = await api.checkHealth();
      setBackendStatus(isHealthy ? 'connected' : 'disconnected');
    };

    checkBackendStatus();
    const interval = setInterval(checkBackendStatus, 10000); // Check every 10 seconds
    return () => clearInterval(interval);
  }, []);

  const handleAssignTask = (employeeId: number) => {
    const employee = filteredEmployees.find(e => e.id === employeeId);
    if (employee) {
      setSelectedEmployee(employee);
      setIsModalOpen(true);
    }
  };

  const handleSaveTask = (task: string) => {
    if (selectedEmployee) {
      assignTask(selectedEmployee.id, task);
    }
  };

  return (
    <div className="dashboard">
      {/* Banner for Backend Status */}
      {backendStatus !== 'loading' && (
        <div className={`backend-status-banner ${backendStatus}`}>
          <span className={`status-dot ${backendStatus}`}></span>
          {backendStatus === 'connected' ? (
            <span>✅ Backend Connected</span>
          ) : (
            <span>⚠️ Backend Disconnected - Some features may not work</span>
          )}
        </div>
      )}

      {/* Header */}
      <header className="dashboard-header">
        <div className="header-content">
          <h1 className="dashboard-title">👥 Employee Task Dashboard</h1>
          <p className="dashboard-subtitle">Manage team members and assign tasks</p>
        </div>
      </header>

      {/* Controls Section */}
      <section className="controls-section">
        <div className="controls-container">
          {/* Search Bar */}
          <div className="search-container">
            <input
              type="text"
              className="search-input"
              placeholder="🔍 Search employees by name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Filter Dropdown */}
          <div className="filter-container">
            <label htmlFor="status-filter" className="filter-label">Filter by Status:</label>
            <select
              id="status-filter"
              className="filter-dropdown"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value as 'All' | 'Online' | 'Offline')}
            >
              <option value="All">Show All</option>
              <option value="Online">Online Only</option>
              <option value="Offline">Offline Only</option>
            </select>
          </div>
        </div>

        {/* Results Info */}
        <div className="results-info">
          Showing <span className="count">{filteredEmployees.length}</span> employee{filteredEmployees.length !== 1 ? 's' : ''}
        </div>
      </section>

      {/* Employees Grid */}
      <section className="employees-section">
        {filteredEmployees.length === 0 ? (
          <div className="empty-state">
            <p className="empty-message">No employees found matching your criteria</p>
            <p className="empty-submessage">Try adjusting your search or filters</p>
          </div>
        ) : (
          <div className="employees-grid">
            {filteredEmployees.map((employee) => (
              <EmployeeCard
                key={employee.id}
                employee={employee}
                onClick={() => handleAssignTask(employee.id)}
              />
            ))}
          </div>
        )}
      </section>

      {/* Task Modal */}
      <TaskModal
        employee={selectedEmployee}
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedEmployee(null);
        }}
        onSave={handleSaveTask}
      />

      {/* Activity Log */}
      <ActivityLog
        logs={activityLog}
        isOpen={isActivityLogOpen}
        onToggle={() => setIsActivityLogOpen(!isActivityLogOpen)}
      />
    </div>
  );
};

function App() {
  return (
    <DashboardProvider>
      <DashboardContent />
    </DashboardProvider>
  );
}

export default App;
