import React from 'react';
import { Employee } from '../types/index';
import './EmployeeCard.css';

interface EmployeeCardProps {
  employee: Employee;
  onClick: () => void;
}

export const EmployeeCard: React.FC<EmployeeCardProps> = ({ employee, onClick }) => {
  return (
    <div className="employee-card" onClick={onClick}>
      <div className="employee-header">
        <span className="avatar">{employee.avatar}</span>
        <div className={`status-indicator ${employee.status.toLowerCase()}`}></div>
      </div>
      
      <div className="employee-info">
        <h3 className="employee-name">{employee.name}</h3>
        <p className="employee-role">{employee.role}</p>
        
        <div className="status-badge">
          <span className={`badge ${employee.status.toLowerCase()}`}>
            {employee.status}
          </span>
        </div>
      </div>

      <div className="task-section">
        <label className="task-label">Current Task:</label>
        <p className="current-task">{employee.currentTask}</p>
      </div>

      <button className="assign-btn">Assign New Task</button>
    </div>
  );
};
