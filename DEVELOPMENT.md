# Development Guide

## Getting Started

### 1. Installation
```bash
npm install
```

### 2. Start Development Servers
```bash
npm run dev
```

This starts both:
- **React Frontend** on `http://localhost:5173`
- **Express Backend** on `http://localhost:3000`

## Project Structure

```
Employee Dashboard/
├── src/                          # Frontend source
│   ├── components/              # React components
│   │   ├── EmployeeCard.tsx
│   │   ├── TaskModal.tsx
│   │   └── ActivityLog.tsx
│   ├── context/
│   │   └── DashboardContext.tsx # Context API state
│   ├── services/
│   │   └── api.ts               # API client
│   ├── types/
│   │   └── index.ts             # TypeScript types
│   ├── App.tsx                  # Main component
│   └── main.tsx                 # Entry point
├── server/                       # Backend source
│   ├── index.ts                 # Express server
│   ├── dataStore.ts             # Data management
│   └── types.ts                 # Backend types
├── package.json                 # All dependencies
├── vite.config.ts               # Frontend build config
└── tsconfig.json                # TypeScript config
```

## Development Workflow

### Working on Frontend
1. Edit files in `src/`
2. Changes hot-reload automatically in browser
3. Check `http://localhost:5173`

### Working on Backend
1. Edit files in `server/`
2. Server automatically restarts with changes (tsx watch)
3. Frontend will show connection status
4. API endpoints available at `http://localhost:3000/api`

### Testing API Endpoints
Use curl or Postman:

```bash
# Get all employees
curl http://localhost:3000/api/employees

# Get single employee
curl http://localhost:3000/api/employees/1

# Assign task
curl -X POST http://localhost:3000/api/employees/1/assign-task \
  -H "Content-Type: application/json" \
  -d '{"task":"Complete dashboard"}'

# Get activity log
curl http://localhost:3000/api/activity-log

# Check health
curl http://localhost:3000/api/health

# Reset data
curl -X POST http://localhost:3000/api/reset
```

## Code Architecture

### Frontend Data Flow
```
UI Component (React)
    ↓
useDashboard Hook (Context)
    ↓
API Client (services/api.ts)
    ↓
Express Backend
```

### Adding New Features

#### 1. New API Endpoint
Edit `server/index.ts`:
```typescript
app.get('/api/new-endpoint', (req, res) => {
  try {
    // Logic here
    res.json({ success: true, data: {} });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Error message' });
  }
});
```

#### 2. New API Client Method
Edit `src/services/api.ts`:
```typescript
export const api = {
  async newMethod(): Promise<any> {
    const response = await fetch(`${API_BASE}/new-endpoint`);
    const data = await response.json();
    if (!data.success) throw new Error(data.error);
    return data.data;
  }
};
```

#### 3. Use in Component
```typescript
const { data } = useDashboard();

useEffect(() => {
  api.newMethod().then(result => {
    // Use result
  });
}, []);
```

## Building for Production

```bash
# Build both frontend and backend
npm run build

# This creates:
# - dist/           (React production build)
# - server/dist/    (Compiled TypeScript backend)
```

## Common Issues

### Port 5173 Already in Use
```bash
# Kill process on port 5173 (macOS/Linux)
lsof -ti:5173 | xargs kill -9

# Or change Vite port in vite.config.ts
```

### Port 3000 Already in Use
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Or change port in server/index.ts
```

### CORS Errors
- Check `server/index.ts` has `app.use(cors())`
- Verify API_BASE in `src/services/api.ts` is correct
- Check backend is actually running

### Backend Not Responding
- Ensure both processes are running: `npm run dev`
- Check console for errors
- Verify port 3000 is not blocked
- Try `npm run dev:backend` separately to debug

## Environment Variables

Create `.env` file in root:
```
PORT=3000
NODE_ENV=development
```

Or set in terminal:
```bash
PORT=3000 npm run dev:backend
```

## Database Integration

To add database support:

1. Install driver: `npm install mongoose`

2. Create `server/models/Employee.ts`:
```typescript
import mongoose from 'mongoose';

const employeeSchema = new mongoose.Schema({
  id: Number,
  name: String,
  role: String,
  status: String,
  currentTask: String,
  avatar: String
});

export const Employee = mongoose.model('Employee', employeeSchema);
```

3. Update `server/index.ts`:
```typescript
import mongoose from 'mongoose';

mongoose.connect(process.env.MONGODB_URI!);

app.get('/api/employees', async (req, res) => {
  const employees = await Employee.find();
  res.json({ success: true, data: employees });
});
```

## Debugging

### Frontend Debugging
1. Open DevTools (F12)
2. Check Console for errors
3. Use React DevTools extension
4. Check Network tab for API calls

### Backend Debugging
1. Check terminal output for logs
2. Use `console.log()` for debugging
3. Check API response in Network tab
4. Use Postman to test endpoints directly

## Performance Tips

### Frontend
- Use React DevTools Profiler
- Check bundle size: `npm run build` → check `dist/`
- Lazy load components if needed

### Backend
- Monitor response times in logs
- Use connection pooling for databases
- Cache frequently accessed data

## Testing

### Unit Tests (Future)
```bash
npm install --save-dev vitest
```

### Integration Tests (Future)
```bash
npm install --save-dev supertest
```

## Deployment

### Vercel (Frontend)
```bash
npm run build
# Upload dist/ folder to Vercel
```

### Heroku (Backend)
```bash
# Add Procfile
echo "web: node server/dist/index.js" > Procfile
git push heroku main
```

## Resources

- [React Documentation](https://react.dev)
- [Express Documentation](https://expressjs.com)
- [TypeScript Documentation](https://www.typescriptlang.org)
- [Vite Documentation](https://vitejs.dev)
- [Context API Guide](https://react.dev/reference/react/useContext)

## Contributing

1. Create feature branch
2. Make changes
3. Test thoroughly
4. Create pull request

## Support

For issues or questions:
1. Check console for errors
2. Review README.md
3. Check server logs
4. Verify all processes are running

---

**Useful Commands:**
```bash
npm run dev              # Start all (frontend + backend)
npm run dev:frontend    # Frontend only
npm run dev:backend     # Backend only
npm run build           # Build for production
npm run preview         # Preview production build
```
