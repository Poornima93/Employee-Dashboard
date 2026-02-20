# Project Structure & Organization

## 📁 Complete Directory Tree

```
Employee Dashboard/
│
├── 📄 package.json                 # All dependencies & npm scripts
├── 📄 tsconfig.json                # TypeScript configuration
├── 📄 tsconfig.node.json           # TypeScript config for node files
├── 📄 vite.config.ts               # Vite bundler configuration
├── 📄 index.html                   # HTML entry point
├── 📄 .gitignore                   # Git ignore rules
│
├── 📚 DOCUMENTATION
│   ├── README.md                   # Full project documentation
│   ├── QUICKSTART.md               # Quick start guide (read this first!)
│   ├── DEVELOPMENT.md              # Developer workflow guide
│   ├── API_DOCUMENTATION.md        # Complete API reference
│   └── PROJECT_STRUCTURE.md        # This file
│
├── 📁 src/                         # FRONTEND (React + TypeScript)
│   ├── main.tsx                    # React app entry point
│   ├── App.tsx                     # Main dashboard component
│   ├── App.css                     # Dashboard styles
│   ├── index.css                   # Global styles
│   │
│   ├── 📁 components/              # Reusable UI Components
│   │   ├── EmployeeCard.tsx        # Employee card component
│   │   ├── EmployeeCard.css        # Card styling
│   │   ├── TaskModal.tsx           # Task assignment modal
│   │   ├── TaskModal.css           # Modal styling
│   │   ├── ActivityLog.tsx         # Activity log panel
│   │   └── ActivityLog.css         # Activity log styling
│   │
│   ├── 📁 context/                 # State Management
│   │   └── DashboardContext.tsx    # Context API with useReducer-like logic
│   │
│   ├── 📁 services/                # API Communication
│   │   └── api.ts                  # REST API client
│   │
│   ├── 📁 types/                   # TypeScript Definitions
│   │   └── index.ts                # Shared types (Employee, ActivityLog, etc)
│   │
│   └── 📁 data/                    # Mock Data
│       └── mockEmployees.ts        # Initial employee data
│
├── 📁 server/                      # BACKEND (Express + TypeScript)
│   ├── index.ts                    # Express server & all routes
│   ├── dataStore.ts                # In-memory data management
│   └── types.ts                    # Backend TypeScript types
│
└── 📁 node_modules/                # Dependencies (auto-generated)
```

---

## 🎯 Purpose of Each File

### Root Configuration Files

| File | Purpose |
|------|---------|
| `package.json` | NPM dependencies, scripts, metadata |
| `tsconfig.json` | TypeScript configuration for src/ |
| `tsconfig.node.json` | TypeScript configuration for server/ |
| `vite.config.ts` | Frontend bundler (Vite) configuration |
| `index.html` | HTML template for React app |
| `.gitignore` | Files to ignore in git commits |

### Documentation Files

| File | Purpose |
|------|---------|
| `README.md` | Complete project documentation |
| `QUICKSTART.md` | Get started in 30 seconds |
| `DEVELOPMENT.md` | Developer guide & workflow |
| `API_DOCUMENTATION.md` | Complete API reference |
| `PROJECT_STRUCTURE.md` | This file - project organization |

---

## 🎨 Frontend Structure (src/)

### Entry Point Chain
```
index.html
    ↓
main.tsx (creates React root)
    ↓
App.tsx (main component)
    ↓
DashboardProvider (wraps with Context)
    ↓
DashboardContent (uses useDashboard)
    ↓
Components (EmployeeCard, TaskModal, ActivityLog)
```

### Component Hierarchy
```
App.tsx (main dashboard)
├── EmployeeCard (grid of employees)
│   └── Shows employee info + assign button
├── TaskModal (dialog for task assignment)
│   └── Opens when employee card clicked
├── ActivityLog (side panel)
│   └── Shows all actions with timestamps
└── Search & Filter controls
    ├── Search input
    └── Status dropdown
```

### Data Flow
```
Backend API
    ↓
api.ts (API client)
    ↓
DashboardContext (state management)
    ↓
useDashboard hook (accessed by components)
    ↓
Components (re-render when data changes)
    ↓
UI Updates
```

---

## 🖥️ Backend Structure (server/)

### Route Organization

| Route | File | Method | Purpose |
|-------|------|--------|---------|
| `/api/employees` | index.ts:L28 | GET | Get all employees |
| `/api/employees/:id` | index.ts:L40 | GET | Get single employee |
| `/api/employees/:id/assign-task` | index.ts:L55 | POST | Assign task |
| `/api/activity-log` | index.ts:L88 | GET | Get activity logs |
| `/api/health` | index.ts:L100 | GET | Health check |
| `/api/reset` | index.ts:L108 | POST | Reset data |

### Data Store
```
DataStore (singleton)
├── Employees array
│   ├── Initial 6 employees
│   ├── getEmployees()
│   ├── getEmployeeById(id)
│   └── updateEmployee(id, updates)
└── Activity Log array
    ├── addActivityLog(action)
    └── getActivityLog()
```

---

## 🔄 Data Models

### Employee
```typescript
interface Employee {
  id: number;              // Unique identifier (1-6)
  name: string;            // Employee name
  role: string;            // Job title
  status: 'Online' | 'Offline';  // Current status
  currentTask: string;     // Task assigned to employee
  avatar: string;          // Emoji avatar
}
```

### ActivityLogEntry
```typescript
interface ActivityLogEntry {
  id: number;              // Unique log entry ID
  timestamp: string;       // Time of action (local format)
  action: string;          // Description of action
}
```

### API Response
```typescript
interface ApiResponse<T> {
  success: boolean;        // Whether request succeeded
  data?: T;               // Response data (if success)
  error?: string;         // Error message (if failed)
}
```

---

## 📦 Dependencies

### Frontend Dependencies
```json
"react": "^18.2.0"        // UI library
"react-dom": "^18.2.0"    // React rendering
```

### Backend Dependencies
```json
"express": "^4.18.2"      // Web framework
"cors": "^2.8.5"          // Cross-origin requests
```

### DevDependencies
```json
"typescript": "^5.3.3"    // Type checking
"tsx": "^4.7.0"           // TypeScript executor (for server)
"vite": "^5.0.8"          // Frontend bundler
"@vitejs/plugin-react": "^4.2.1"  // React plugin for Vite
"concurrently": "^8.2.2"  // Run multiple commands
@types/*                  // TypeScript definitions
```

---

## 🚀 NPM Scripts

### Available Commands

```bash
npm run dev                # Run BOTH frontend & backend
npm run dev:frontend       # Run only React app
npm run dev:backend        # Run only Express server
npm run build              # Build for production
npm run preview            # Preview production build
```

### What Each Does

**npm run dev** (concurrent)
```
Runs concurrently:
├── vite (frontend on :5173)
└── tsx watch server/index.ts (backend on :3000)
```

**npm run build**
```
1. Compiles TypeScript
2. Bundles React with Vite
3. Creates dist/ folder
```

---

## 📊 State Management Flow

### Without Backend
```
User Input
    ↓
React Component
    ↓
Context Action
    ↓
Update State
    ↓
Re-render UI
```

### With Backend (Current)
```
User Input (UI)
    ↓
React Component
    ↓
API Client Call (HTTP)
    ↓
Express Server
    ↓
DataStore Update
    ↓
API Response
    ↓
Context Update
    ↓
Re-render UI
```

---

## 🔌 API Communication

### Request-Response Cycle

```
Frontend              Backend
   │                    │
   │ GET /api/employees │
   ├───────────────────>│
   │                    │ getEmployees()
   │                    ├───────┐
   │                    │       │ Query DataStore
   │                    │<──────┘
   │<───────────────────┤
   │ JSON Response       │
   │                    │
```

### Error Handling

```
Frontend Error Path:
  Request → Error Response → Catch Block → Set Error State → Show Banner
  
Backend Error Path:
  Request → Validation → Error (if needed) → JSON Error Response
```

---

## 🔄 Component Communication

### Props Flow
```
App.tsx
├── EmployeeCard ← filteredEmployees, onClick
├── TaskModal ← employee, isOpen, onClose, onSave
└── ActivityLog ← logs, isOpen, onToggle
```

### Context Flow
```
DashboardProvider (top level)
    ↓
DashboardContext (useContext)
    ↓
useDashboard (custom hook)
    ↓
Any component (access data & functions)
```

---

## 🔐 Type Safety

### TypeScript Files
```
Backend:
- server/types.ts          # API types
- server/index.ts          # Express types (implicit)

Frontend:
- src/types/index.ts       # Shared types
- src/context/*.ts         # Context types
- src/services/api.ts      # API types

Shared:
- Both use Employee, ActivityLogEntry, ApiResponse types
```

---

## 📝 File Naming Conventions

### Naming Rules Used
- **Components**: PascalCase + .tsx (EmployeeCard.tsx)
- **Styles**: lowercase + .css (employeecard.css)
- **Utilities**: camelCase + .ts (api.ts)
- **Types**: index.ts (always)
- **Folders**: lowercase (components, services)

### Example
```
components/
├── EmployeeCard.tsx     (component, PascalCase)
├── EmployeeCard.css     (stylesheet)
├── TaskModal.tsx        (component)
├── TaskModal.css        (stylesheet)
└── ActivityLog.tsx      (component)
```

---

## 🎯 Key Design Patterns

### 1. Context API Pattern
```typescript
// Provider wraps app
<DashboardProvider>
  <App />
</DashboardProvider>

// Consumer uses hook
const { employees, assignTask } = useDashboard();
```

### 2. API Client Pattern
```typescript
// Centralized API calls
export const api = {
  async getEmployees() { ... },
  async assignTask() { ... }
}

// Used in context
const [employees] = await api.getEmployees();
```

### 3. Modal Pattern
```typescript
// State controls modal visibility
const [isOpen, setIsOpen] = useState(false);

// Conditional rendering
{isOpen && <Modal />}
```

### 4. Filter Pattern
```typescript
// Applied sequentially
let filtered = employees
  .filter(e => matches search)
  .filter(e => matches status)
```

---

## 🔧 Configuration Points

### Frontend Config
- **API Base**: `src/services/api.ts` line 3
- **Vite Port**: `vite.config.ts`
- **TypeScript**: `tsconfig.json`

### Backend Config
- **Express Port**: `server/index.ts` line 47
- **CORS**: `server/index.ts` line 16
- **Data Store**: `server/dataStore.ts`

---

## 📈 Scalability Notes

### Current Architecture
- ✅ Works for small teams (6-100 employees)
- ✅ In-memory storage (fast, simple)
- ✅ Real-time polling (simple, works)

### For Growth, Consider
- Database (PostgreSQL, MongoDB)
- WebSocket (real-time updates)
- Redis (caching)
- Rate limiting (protection)
- Authentication (security)

---

## 🧹 Clean Up / Maintenance

### Deleted from Production
- Mock data file (mockEmployees.ts) - not used anymore
- localStorage code - now using backend

### Keep for Development
- DEVELOPMENT.md - developer reference
- API_DOCUMENTATION.md - API reference
- QUICKSTART.md - onboarding

---

## 🔗 Component Connections

```
EmployeeCard
    ↓ (onClick)
App.tsx → setSelectedEmployee
    ↓
TaskModal (opens with selectedEmployee)
    ↓ (onSave)
App.tsx → assignTask()
    ↓
DashboardContext → api.assignTask()
    ↓
Backend → update & log
    ↓
Response → Context update
    ↓
EmployeeCard (updates in grid)
    ↓
ActivityLog (shows new entry)
```

---

## 📚 Learning Path

1. Read **QUICKSTART.md** (5 min)
2. Read **README.md** (15 min)
3. Explore **src/App.tsx** (understand UI)
4. Explore **server/index.ts** (understand API)
5. Read **API_DOCUMENTATION.md** (understand endpoints)
6. Read **DEVELOPMENT.md** (understand workflow)

---

## 🎓 Key Concepts

- **Monorepo**: Frontend + Backend in same folder
- **Context API**: State management without Redux
- **REST API**: HTTP endpoints for data operations
- **TypeScript**: Type-safe JavaScript
- **Vite**: Fast frontend build tool
- **Express**: Lightweight web framework
- **CORS**: Allow cross-origin requests

---

**Last Updated:** February 19, 2026
**Version:** 1.0.0
