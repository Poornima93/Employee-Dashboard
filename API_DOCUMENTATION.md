# API Documentation

## Base URL

```
http://localhost:3000/api
```

## Authentication

Currently, no authentication is required. Future versions will include user authentication.

## Response Format

All endpoints return JSON in the following format:

### Success Response
```json
{
  "success": true,
  "data": {
    // Response data
  }
}
```

### Error Response
```json
{
  "success": false,
  "error": "Error message"
}
```

## Endpoints

### 1. Get All Employees

**Request:**
```
GET /api/employees
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "Poornima",
      "role": "Frontend Developer",
      "status": "Online",
      "currentTask": "Fix responsive issues",
      "avatar": "👩‍💻"
    },
    {
      "id": 2,
      "name": "Rajesh",
      "role": "Backend Developer",
      "status": "Online",
      "currentTask": "Database migration",
      "avatar": "👨‍💻"
    }
    // ... more employees
  ]
}
```

**cURL Example:**
```bash
curl http://localhost:3000/api/employees
```

**JavaScript Example:**
```javascript
fetch('http://localhost:3000/api/employees')
  .then(res => res.json())
  .then(data => console.log(data.data))
```

---

### 2. Get Single Employee

**Request:**
```
GET /api/employees/:id
```

**Parameters:**
- `id` (number, required): Employee ID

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

**cURL Example:**
```bash
curl http://localhost:3000/api/employees/1
```

**Error Response (not found):**
```json
{
  "success": false,
  "error": "Employee not found"
}
```

---

### 3. Assign Task to Employee

**Request:**
```
POST /api/employees/:id/assign-task
Content-Type: application/json

{
  "task": "Task description here"
}
```

**Parameters:**
- `id` (number, required): Employee ID
- `task` (string, required): Task description (non-empty)

**Request Body:**
```json
{
  "task": "Complete API documentation"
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
    "currentTask": "Complete API documentation",
    "avatar": "👩‍💻"
  }
}
```

**cURL Example:**
```bash
curl -X POST http://localhost:3000/api/employees/1/assign-task \
  -H "Content-Type: application/json" \
  -d '{
    "task": "Complete API documentation"
  }'
```

**JavaScript Example:**
```javascript
fetch('http://localhost:3000/api/employees/1/assign-task', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ task: 'Complete API documentation' })
})
  .then(res => res.json())
  .then(data => console.log(data.data))
```

**Error Responses:**

Employee not found:
```json
{
  "success": false,
  "error": "Employee not found"
}
```

Missing task:
```json
{
  "success": false,
  "error": "Task description is required"
}
```

---

### 4. Get Activity Log

**Request:**
```
GET /api/activity-log
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "timestamp": "3:45:30 PM",
      "action": "Admin assigned 'Complete API documentation' to Poornima"
    },
    {
      "id": 2,
      "timestamp": "3:44:15 PM",
      "action": "Admin assigned 'Fix bug' to Rajesh"
    }
    // ... more entries
  ]
}
```

**cURL Example:**
```bash
curl http://localhost:3000/api/activity-log
```

**Note:**
- Entries are sorted newest first
- Timestamps are in local time format
- Activity log persists in memory (resets on server restart)

---

### 5. Health Check

**Request:**
```
GET /api/health
```

**Response:**
```json
{
  "success": true,
  "data": {
    "status": "Backend is running"
  }
}
```

**cURL Example:**
```bash
curl http://localhost:3000/api/health
```

**Use Case:**
- Check if backend server is running
- Frontend uses this to verify connection
- Response time indicates server health

---

### 6. Reset Data

**Request:**
```
POST /api/reset
```

**Response:**
```json
{
  "success": true,
  "data": {
    "message": "Data reset successfully"
  }
}
```

**cURL Example:**
```bash
curl -X POST http://localhost:3000/api/reset
```

**What it does:**
- Resets all employees to initial state
- Clears activity log
- Used for development/testing
- Creates a fresh reset activity log entry

**Warning:** This action cannot be undone!

---

## HTTP Status Codes

| Code | Meaning |
|------|---------|
| 200 | OK - Request successful |
| 400 | Bad Request - Invalid parameters |
| 404 | Not Found - Resource not found |
| 500 | Server Error - Backend error |

## Rate Limiting

Currently, no rate limiting is implemented. Future versions may include:
- Request throttling
- Per-IP limits
- Per-endpoint limits

## CORS

CORS is enabled for all origins by default (development mode).

For production, restrict to specific origins:
```typescript
app.use(cors({
  origin: process.env.FRONTEND_URL
}));
```

## Error Handling

All errors follow this format:
```json
{
  "success": false,
  "error": "Descriptive error message"
}
```

Common errors:
- "Employee not found" - Invalid employee ID
- "Task description is required" - Empty task field
- "Failed to assign task" - Server error during assignment

## Data Validation

### Task Assignment
- Employee ID must exist
- Task must not be empty or whitespace only
- Task can be any UTF-8 string

### Query Parameters
- ID must be a valid integer
- Invalid ID format returns 404

## Testing with Postman

1. Create a new Postman collection
2. Add requests for each endpoint:

**Collection:**
```json
{
  "info": {
    "name": "Employee Dashboard API",
    "description": "API endpoints for Employee Task Dashboard"
  },
  "item": [
    {
      "name": "Get All Employees",
      "request": {
        "method": "GET",
        "url": "http://localhost:3000/api/employees"
      }
    }
    // ... add other endpoints
  ]
}
```

## Webhooks (Future)

Future versions will support webhooks for:
- Task assignment notifications
- Employee status changes
- Activity logging to external systems

## Pagination (Future)

Future versions will include:
```
GET /api/employees?page=1&limit=10
GET /api/employees?search=Poornima
GET /api/employees?status=Online
```

## Sorting (Future)

Future versions will support:
```
GET /api/employees?sort=name
GET /api/employees?sort=-status
GET /api/activity-log?sort=-timestamp
```

## Performance

### Response Times (targets)
- Get employees: < 50ms
- Assign task: < 100ms
- Get activity log: < 50ms
- Health check: < 10ms

### Caching (Future)
- Cache employee list (60s TTL)
- Cache single employee (30s TTL)
- Invalidate on updates

## Versioning (Future)

Current API version: v1 (implicit)

Future versions will support:
```
GET /api/v1/employees
GET /api/v2/employees
```

## Logging

All requests are logged with:
- Timestamp (ISO 8601)
- HTTP method
- Request path
- Example: `2026-02-19T15:39:47.545Z - GET /api/employees`

## Examples by Language

### cURL
```bash
curl http://localhost:3000/api/employees
```

### JavaScript
```javascript
const employees = await fetch('http://localhost:3000/api/employees')
  .then(res => res.json())
  .then(data => data.data);
```

### Python
```python
import requests
response = requests.get('http://localhost:3000/api/employees')
employees = response.json()['data']
```

### Node.js
```javascript
const http = require('http');
http.get('http://localhost:3000/api/employees', (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => console.log(JSON.parse(data)));
});
```

### TypeScript (using fetch)
```typescript
interface Employee {
  id: number;
  name: string;
  role: string;
  status: 'Online' | 'Offline';
  currentTask: string;
  avatar: string;
}

async function getEmployees(): Promise<Employee[]> {
  const response = await fetch('http://localhost:3000/api/employees');
  const data = await response.json();
  return data.data;
}
```

---

**Last Updated:** February 19, 2026
**API Base:** `http://localhost:3000/api`
