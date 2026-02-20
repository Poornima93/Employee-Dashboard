import React from 'react';
import { ActivityLogEntry } from '../types/index';
import './ActivityLog.css';

interface ActivityLogProps {
  logs: ActivityLogEntry[];
  isOpen: boolean;
  onToggle: () => void;
}

export const ActivityLog: React.FC<ActivityLogProps> = ({ logs, isOpen, onToggle }) => {
  return (
    <>
      <button className="activity-toggle" onClick={onToggle} title="Toggle Activity Log">
        📋 Activity Log {logs.length > 0 && <span className="badge-count">{logs.length}</span>}
      </button>

      <div className={`activity-panel ${isOpen ? 'open' : 'closed'}`}>
        <div className="activity-header">
          <h3>Activity Log</h3>
          <button className="activity-close" onClick={onToggle}>✕</button>
        </div>

        <div className="activity-list">
          {logs.length === 0 ? (
            <div className="empty-state">
              <p>No activities yet</p>
            </div>
          ) : (
            logs.map((log) => (
              <div key={log.id} className="activity-item">
                <div className="activity-time">{log.timestamp}</div>
                <div className="activity-action">{log.action}</div>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
};
