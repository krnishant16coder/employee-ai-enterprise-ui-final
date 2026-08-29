# EmployeeIQ Enterprise UI

Complete React + Vite + Axios frontend for the supplied Spring Boot Employee AI backend.

## 1. Requirements

- Node.js 18 or newer
- npm
- Existing Spring Boot backend
- Backend normally running at `http://localhost:8080`

## 2. Install

```bash
npm install
```

## 3. Configure backend URL

Copy:

```text
.env.example
```

to:

```text
.env
```

Default:

```env
VITE_API_BASE_URL=http://localhost:8080
```

Change it if your Spring Boot server uses another host or port.

## 4. Start React

```bash
npm run dev
```

Open:

```text
http://localhost:5173
```

## 5. Backend endpoints integrated

Employee APIs:

- GET `/api/employees`
- GET `/api/employees/summary`
- GET `/api/employees/{id}`
- GET `/api/employees/search?q=`
- POST `/api/employees`
- PUT `/api/employees/{id}`
- DELETE `/api/employees/{id}`

AI:

- POST `/api/ai/ask`

## 6. Important

No changes are required to the Spring Boot controllers shown in the request.

Axios is centralized in:

```text
src/services/api.js
```

The UI is split into reusable React components:

```text
src/components/
```

The employee dashboard is:

```text
src/pages/Dashboard.jsx
```

The application entry point is:

```text
src/App.jsx
src/main.jsx
```
