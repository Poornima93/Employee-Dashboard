# Quick Start Guide

## ⚡ Get Running in 30 Seconds

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Start Everything
```bash
npm run dev
```

### Step 3: Open in Browser
```
Frontend: http://localhost:5173
Backend:  http://localhost:3000
```

That's it! You're done. 🎉

---

## What You Get

✅ **React Frontend** - Modern employee dashboard with real-time updates
✅ **Express Backend** - REST API for managing employees and tasks
✅ **Hot Reload** - Auto-refresh when you make changes
✅ **Full Stack** - Both running simultaneously

---

## Basic Usage

### 1. View Employees
Open http://localhost:5173 and see all 6 employees in a grid

### 2. Search Employees
Type in the search box to find employees by name

### 3. Filter by Status
Use the dropdown to show Online, Offline, or All employees

### 4. Assign a Task
- Click "Assign New Task" on any employee
- Enter the task description
- Click "Assign Task"
- Card updates immediately! 

### 5. View Activity
Click the "📋 Activity Log" button (bottom-right) to see all actions

---

## Commands Reference

```bash
# Start both frontend + backend
npm run dev

# Start only frontend
npm run dev:frontend

# Start only backend (in another terminal)
npm run dev:backend

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## API Endpoints (for testing)

**Test with curl:**

```bash
# Get all employees
curl http://localhost:3000/api/employees

# Get single employee
curl http://localhost:3000/api/employees/1

# Assign task
curl -X POST http://localhost:3000/api/employees/1/assign-task \
  -H "Content-Type: application/json" \
  -d '{"task":"Your task here"}'

# Get activity log
curl http://localhost:3000/api/activity-log

# Health check
curl http://localhost:3000/api/health
```

---

## Sample Data

6 employees included:
1. 👩‍💻 **Poornima** - Frontend Developer (Online)
2. 👨‍💻 **Rajesh** - Backend Developer (Online)
3. 👩‍🎨 **Priya** - UI/UX Designer (Offline)
4. 👨‍🔧 **Aditya** - DevOps Engineer (Online)
5. 👩‍🔬 **Neha** - QA Engineer (Online)
6. 👨‍💼 **Vikram** - Product Manager (Offline)

---

## File Structure

```
📦 Employee Dashboard (root folder)
├── 📁 src/                    (Frontend - React)
├── 📁 server/                 (Backend - Express)
├── 📄 package.json            (Dependencies & scripts)
├── 📄 vite.config.ts          (Frontend config)
├── 📄 tsconfig.json           (TypeScript config)
├── 📄 index.html              (HTML entry)
├── 📄 README.md               (Full documentation)
├── 📄 DEVELOPMENT.md          (Developer guide)
└── 📄 API_DOCUMENTATION.md    (API reference)
```

---

## Troubleshooting

### ❌ Port 5173 Already in Use
```bash
# Try a different port
PORT=5174 npm run dev:frontend
```

### ❌ Port 3000 Already in Use
```bash
# Backend already running? Or use different port in server/index.ts
```

### ❌ Backend Not Connecting
- Make sure `npm run dev` is running
- Check terminal for errors
- Verify both servers started

### ❌ Changes Not Showing
- Save your file
- Check browser console for errors
- Try refreshing page (Ctrl+R)

---

## Next Steps

### Learn More
- [Full README.md](./README.md) - Complete documentation
- [API Documentation](./API_DOCUMENTATION.md) - All endpoints
- [Development Guide](./DEVELOPMENT.md) - Developer workflow

### Add Features
1. Edit frontend: `src/App.tsx`, `src/components/`
2. Edit backend: `server/index.ts`
3. Restart with `npm run dev`

### Deploy
```bash
# Build for production
npm run build

# Deploy frontend dist/ folder to Vercel/Netlify
# Deploy server/dist/ folder to Heroku/Railway
```

---

## Architecture Overview

```
┌─────────────────┐
│  React Browser  │ (http://localhost:5173)
│                 │
│ ┌─────────────┐ │
│ │ Components  │ │
│ └──────┬──────┘ │
│        │        │
│ ┌──────▼──────┐ │
│ │   Context   │ │
│ │    API      │ │
│ └──────┬──────┘ │
└────────┼────────┘
         │ HTTP
         │ JSON
         ▼
┌─────────────────┐
│  Express Server │ (http://localhost:3000/api)
│                 │
│ ┌─────────────┐ │
│ │   Routes    │ │
│ └──────┬──────┘ │
│        │        │
│ ┌──────▼──────┐ │
│ │  DataStore  │ │
│ │ (In-Memory) │ │
│ └─────────────┘ │
└─────────────────┘
```

---

## Key Technologies

- **React** - UI framework
- **TypeScript** - Type safety
- **Express** - Backend API
- **Vite** - Fast bundler
- **Context API** - State management
- **CORS** - Cross-origin requests

---

## Tips & Tricks

🔍 **Search:** Type any employee name
🔘 **Filter:** Use status dropdown
📝 **Tasks:** Click "Assign New Task"
📋 **Log:** Toggle activity panel
♻️ **Reset:** Use POST `/api/reset` endpoint

---

## Support

- 📖 Check [README.md](./README.md)
- 🔧 Check [DEVELOPMENT.md](./DEVELOPMENT.md)  
- 📚 Check [API_DOCUMENTATION.md](./API_DOCUMENTATION.md)
- 🐛 Check browser console for errors
- 📡 Check server terminal for logs

---

**Ready to get started?**
```bash
npm install && npm run dev
```

Open http://localhost:5173 and start assigning tasks! 🚀
