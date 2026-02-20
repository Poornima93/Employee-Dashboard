import express from 'express';
import cors from 'cors';
import { dataStore } from './dataStore.js';
import { TaskAssignmentRequest, ApiResponse } from './types.js';

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// API Routes

// GET /api/employees - Get all employees
app.get('/api/employees', (req, res) => {
  try {
    const employees = dataStore.getEmployees();
    res.json({
      success: true,
      data: employees
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch employees'
    });
  }
});

// GET /api/employees/:id - Get single employee
app.get('/api/employees/:id', (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const employee = dataStore.getEmployeeById(id);
    
    if (!employee) {
      return res.status(404).json({
        success: false,
        error: 'Employee not found'
      });
    }

    res.json({
      success: true,
      data: employee
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch employee'
    });
  }
});

// POST /api/employees/:id/assign-task - Assign task to employee
app.post('/api/employees/:id/assign-task', (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { task } = req.body as { task: string };

    if (!task || !task.trim()) {
      return res.status(400).json({
        success: false,
        error: 'Task description is required'
      });
    }

    const employee = dataStore.getEmployeeById(id);
    if (!employee) {
      return res.status(404).json({
        success: false,
        error: 'Employee not found'
      });
    }

    // Update employee task
    const updatedEmployee = dataStore.updateEmployee(id, { currentTask: task });

    // Add activity log
    const logAction = `Admin assigned '${task}' to ${employee.name}`;
    dataStore.addActivityLog(logAction);

    res.json({
      success: true,
      data: updatedEmployee
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to assign task'
    });
  }
});

// GET /api/activity-log - Get all activity logs
app.get('/api/activity-log', (req, res) => {
  try {
    const logs = dataStore.getActivityLog();
    res.json({
      success: true,
      data: logs
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch activity log'
    });
  }
});

// POST /api/reset - Reset all data (for development)
app.post('/api/reset', (req, res) => {
  try {
    dataStore.reset();
    dataStore.addActivityLog('Admin reset dashboard data');
    res.json({
      success: true,
      data: { message: 'Data reset successfully' }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to reset data'
    });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    data: { status: 'Backend is running' }
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: 'Endpoint not found'
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`\n🚀 Employee Dashboard Backend Server`);
  console.log(`📡 Server running at http://localhost:${PORT}`);
  console.log(`📍 API Base: http://localhost:${PORT}/api`);
  console.log(`\nAvailable Endpoints:`);
  console.log(`  GET    /api/employees              - Get all employees`);
  console.log(`  GET    /api/employees/:id          - Get single employee`);
  console.log(`  POST   /api/employees/:id/assign-task - Assign task`);
  console.log(`  GET    /api/activity-log           - Get activity logs`);
  console.log(`  POST   /api/reset                  - Reset data`);
  console.log(`  GET    /api/health                 - Health check\n`);
});
