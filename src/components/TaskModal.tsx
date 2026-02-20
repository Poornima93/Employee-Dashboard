import React, { useState } from 'react';
import { Employee } from '../types/index';
import './TaskModal.css';

interface TaskModalProps {
  employee: Employee | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (task: string) => void;
}

export const TaskModal: React.FC<TaskModalProps> = ({ employee, isOpen, onClose, onSave }) => {
  const [taskInput, setTaskInput] = useState('');

  const handleSave = () => {
    if (taskInput.trim()) {
      onSave(taskInput);
      setTaskInput('');
      onClose();
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && taskInput.trim()) {
      handleSave();
    }
  };

  if (!isOpen || !employee) return null;

  return (
    <>
      <div className="modal-overlay" onClick={onClose}></div>
      <div className="modal-container">
        <div className="modal-content">
          <div className="modal-header">
            <h2>Assign New Task</h2>
            <button className="close-btn" onClick={onClose}>✕</button>
          </div>

          <div className="modal-body">
            <div className="employee-preview">
              <span className="avatar-large">{employee.avatar}</span>
              <div className="employee-details">
                <h3>{employee.name}</h3>
                <p>{employee.role}</p>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="task-input">New Task Description:</label>
              <textarea
                id="task-input"
                className="task-input"
                placeholder="Enter the task description..."
                value={taskInput}
                onChange={(e) => setTaskInput(e.target.value)}
                onKeyPress={handleKeyPress}
                rows={4}
              />
            </div>

            <div className="modal-footer">
              <button className="cancel-btn" onClick={onClose}>Cancel</button>
              <button 
                className="save-btn" 
                onClick={handleSave}
                disabled={!taskInput.trim()}
              >
                Assign Task
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
