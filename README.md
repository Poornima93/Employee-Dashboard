# Employee Task Dashboard - Full Stack

A complete React + Node.js/Express full-stack employee task management application that allows admins to view team members, filter them by status, and assign tasks with real-time updates.

## 🏗️ Architecture

This is a **monorepo** structure with both frontend and backend in the same folder:

```
.
├── src/                      # Frontend (React/TypeScript)
│   ├── components/          # React components
│   ├── context/             # Context API for state management
│   ├── services/            # API client utilities
│   ├── types/               # TypeScript type definitions
│   ├── App.tsx              # Main component
│   └── main.tsx             # React entry point
├── server/                   # Backend (Express/TypeScript)
│   ├── index.ts             # Express server & routes
│   ├── dataStore.ts         # In-memory data store
│   └── types.ts             # Backend types
├── package.json             # All dependencies (frontend + backend)
├── vite.config.ts           # Vite configuration
├── tsconfig.json            # TypeScript configuration
└── index.html               # HTML entry point

```

## 🎯 Features

### Core Features ✅
- **Employee Grid View**: Display employees in a responsive grid layout
- **Real-time Status Indicators**: Green/Red dots for Online/Offline status
- **Search Functionality**: Find employees by name with instant filtering
- **Status Filtering**: Filter employees by Online, Offline, or Show All
- **Task Assignment Modal**: Assign new tasks to employees
- **Dynamic State Updates**: Immediate UI updates without page reload

### Full Stack Features ✅
- **Backend API**: Express server with REST endpoints
- **Real-time Communication**: Frontend continuously syncs with backend
- **Activity Logging**: Server-side tracking of all actions
- **Data Persistence**: In-memory store (can be expanded to database)
- **Health Monitoring**: Backend status indicator in UI
- **Error Handling**: Comprehensive error management

### Bonus Features ✅
- **Activity Log Panel**: Real-time activity monitoring
- **Responsive Design**: Mobile-friendly UI
- **Beautiful UI**: Modern gradient design with smooth animations
- **Development Mode**: Concurrent frontend + backend running

## 🛠️ Tech Stack

### Frontend
- React 18.2
- TypeScript 5.3
- CSS3 (Gradients, Animations)
- Context API for state management
- Vite 5.0 (bundler)

### Backend
- Node.js
- Express 4.18
- TypeScript 5.3
- CORS enabled
- In-memory data store

### Development Tools
- Concurrently (run both servers)
- TSX (TypeScript executor)
- npm (package manager)

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ and npm installed
- Git (optional)

### Installation

```bash
# Install all dependencies (frontend + backend)
npm install
```

### Development

```bash
# Run both frontend AND backend simultaneously
npm run dev
```

This will start:
- **Frontend**: http://localhost:5173 (Vite dev server)
- **Backend**: http://localhost:3000 (Express API)

The frontend will automatically connect to the backend and load employee data.

### Individual Development

```bash
# Run only frontend
npm run dev:frontend

# Run only backend (in another terminal)
npm run dev:backend
```

### Production Build

```bash
npm run build
```

This creates optimized bundles for both frontend and backend.

### Preview Production Build

```bash
npm run preview
```

## 📡 Backend API Endpoints

### Employee Management
```
GET    /api/employees              - Get all employees
GET    /api/employees/:id          - Get single employee
POST   /api/employees/:id/assign-task - Assign task to employee
```

### Activity Log
```
GET    /api/activity-log           - Get all activity logs
```

### Utilities
```
GET    /api/health                 - Health check
POST   /api/reset                  - Reset all data
```

### Request/Response Format

**Assign Task Example:**
```bash
POST /api/employees/1/assign-task
Content-Type: application/json

{
  "task": "Fix responsive issues"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "name": "Poornima",
    "role": "Frontend Developer",
    "status": "Online",
    "currentTask": "Fix responsive issues",
    "avatar": "👩‍💻"
  }
}
```

## 💾 Data Management

### In-Memory Store
The backend uses an in-memory data store that:
- Resets when the server restarts
- Stores 6 sample employees
- Maintains activity log
- Can be expanded to use a database (MongoDB, PostgreSQL, etc.)

### Frontend State
- Uses Context API for state management
- Fetches data from backend on app load
- Polls backend every 5 seconds for updates
- Shows connection status to user

## 🔄 Data Flow

```
Frontend (React)
    ↓
Context API (State Management)
    ↓
API Client (src/services/api.ts)
    ↓
HTTP Requests (CORS enabled)
    ↓
Express Server
    ↓
DataStore (In-Memory)
    ↓
Response JSON
    ↓
UI Updates (Real-time)
```

## 📱 Responsive Design

Breakpoints:
- **Mobile**: 320px - 480px
- **Tablet**: 481px - 768px
- **Desktop**: 769px+

Features fully responsive at all breakpoints.

## 🎨 UI Components

### EmployeeCard
- Displays employee information
- Shows online/offline status
- Click to assign a task
- Responsive grid layout

### TaskModal
- Modal dialog for task assignment
- Employee preview
- Text input for task description
- Save/Cancel buttons
- Keyboard support (Enter to save)

### ActivityLog
- Side panel showing all actions
- Real-time updates
- Toggle button (bottom-right)
- Timestamp for each action

## 🚨 Error Handling

- Backend disconnection detection
- User-friendly error messages
- Health check every 10 seconds
- Status banner shows connection state

## 📊 Sample Data

The application comes with 6 employees:

1. **Poornima** 👩‍💻 Frontend Developer (Online)
2. **Rajesh** 👨‍💻 Backend Developer (Online)
3. **Priya** 👩‍🎨 UI/UX Designer (Offline)
4. **Aditya** 👨‍🔧 DevOps Engineer (Online)
5. **Neha** 👩‍🔬 QA Engineer (Online)
6. **Vikram** 👨‍💼 Product Manager (Offline)

## 🔧 Configuration

### Base URL
Edit in `src/services/api.ts`:
```typescript
const API_BASE = 'http://localhost:3000/api';
```

### Backend Port
Edit in `server/index.ts`:
```typescript
const PORT = 3000;
```

### Poll Interval
Edit in `src/context/DashboardContext.tsx`:
```typescript
const pollInterval = setInterval(loadData, 5000); // 5 seconds
```

## 🧪 Testing

### Manual Testing Endpoints

```bash
# Health check
curl http://localhost:3000/api/health

# Get all employees
curl http://localhost:3000/api/employees

# Get single employee
curl http://localhost:3000/api/employees/1

# Assign task
curl -X POST http://localhost:3000/api/employees/1/assign-task \
  -H "Content-Type: application/json" \
  -d '{"task":"New Task"}'

# Get activity log
curl http://localhost:3000/api/activity-log

# Reset data
curl -X POST http://localhost:3000/api/reset
```

## 📚 File Structure Explanation

```
package.json
├── scripts:
│   ├── dev              → Run frontend + backend (concurrently)
│   ├── dev:frontend     → Run only React app
│   ├── dev:backend      → Run only Express server
│   └── build            → Build for production
├── dependencies:
│   ├── express          → Backend framework
│   ├── cors             → Enable CORS
│   ├── react            → UI library
│   └── react-dom        → React rendering
└── devDependencies:
    ├── typescript       → Type checking
    ├── tsx              → TypeScript executor
    ├── concurrently     → Run multiple commands
    ├── vite             → Frontend bundler
    └── @types/*         → TypeScript definitions
```

## 🚀 Future Enhancements

- Database integration (MongoDB/PostgreSQL)
- User authentication
- Task priority levels
- Deadline tracking
- Export reports functionality
- Real-time WebSocket updates
- Email notifications
- Task history per employee
- Multiple admin accounts

## 🤝 Adding Database

To add database support:

1. Install database driver: `npm install mongoose` or `npm install pg`
2. Create database models in `server/models/`
3. Replace dataStore.ts with database queries
4. Update API endpoints to use database operations
5. Add database connection logic in `server/index.ts`

Example with MongoDB:
```typescript
import mongoose from 'mongoose';

mongoose.connect(process.env.MONGODB_URI);
// Then use your models in routes
```

## 📝 Environment Variables

Create a `.env` file in the root:

```
PORT=3000
FRONTEND_URL=http://localhost:5173
NODE_ENV=development
```

Update `server/index.ts` to use:
```typescript
const PORT = process.env.PORT || 3000;
```

## 🐛 Troubleshooting

**Backend not connecting:**
- Ensure `npm run dev` is running both servers
- Check that port 3000 is not in use
- Look for errors in terminal

**CORS errors:**
- Verify CORS is enabled in `server/index.ts`
- Check frontend API_BASE URL matches backend port

**Stale data:**
- Click "Reset" in backend or use `POST /api/reset`
- Refresh browser
- Servers auto-sync every 5 seconds

**Port conflicts:**
- Frontend: Change Vite port in `vite.config.ts`
- Backend: Change PORT constant in `server/index.ts`

## 📦 Deployment

### Deploy Frontend
```bash
npm run build
# Upload dist/ to any static hosting (Vercel, Netlify, GitHub Pages)
```

### Deploy Backend
```bash
# Option 1: Traditional hosting (Heroku, Railway, etc.)
npm run build
node server/dist/index.js

# Option 2: Serverless (AWS Lambda, Google Cloud Functions)
# Requires additional setup for serverless framework
```

### Environment for Deployment
Update `src/services/api.ts`:
```typescript
const API_BASE = process.env.REACT_APP_API_BASE || 'http://localhost:3000/api';
```

## 📄 License

MIT

---

Built with ❤️ using React, TypeScript, Express, and Vite

**Quick Links:**
- 🌐 Frontend: http://localhost:5173
- 📡 Backend: http://localhost:3000
- 📚 API Docs: http://localhost:3000/api/health

