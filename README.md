# Task Management App

This repository contains a React + TypeScript task management prototype with audit logging and a simple frontend architecture.

## How to run

### Frontend
- `cd "/Users/mac/Desktop/Web Project/Task-management"`
- `npm install`
- `npm run dev`
- Open `http://localhost:5173`

### Backend
- The frontend is designed to work with a separate Node.js backend service using MongoDB.
- API calls are made through `src/api/client.ts`, using `VITE_API_BASE` or `http://localhost:3000/api` by default.
- The backend is responsible for task persistence and audit log storage.

## Architecture overview

- **Frontend:** React + TypeScript + Vite.
- **State management:** React Context in `src/context/TaskContext.tsx`.
- **Task UI:** Composed from reusable components in `src/components/`.
- **Persistence:** Backend API and MongoDB for permanent storage.
- **Audit logging:** Immutable history records appended on task status changes.

## Assumptions

- The app is used by a single browser session at a time.
- Users are pre-defined, not authenticated.
- Task status changes are always forward-only.
- Audit logs are append-only and should never be modified through the UI.
- Browser storage is sufficient for this prototype.

## Trade-offs

- **LocalStorage instead of a database:** fast to build, not suitable for multi-user or server-side persistence.
- **Simple React Context:** keeps the app lightweight but would need to evolve for more complex state.
- **Hardcoded users:** easier for the demo, but not secure for production.
- **Backend API dependency:** the frontend depends on a separate Node.js/MongoDB backend, so backend availability is required for full persistence.

## What would be improved with more time?

- Introduce authentication and secure user identity.
- Add server-side audit log storage with write-only log entries.
- Add tests for workflows, components, and backend APIs.
- Improve error handling and retry behavior for network operations.

## Project FAQ

### How do you ensure audit logs are not modified?
- The UI does not include any edit or delete controls for audit logs.
- Audit entries are only created when a task status changes.
- Deleted tasks do not remove their audit history.
- For a future backend, the safest design would be write-only storage for audit records.

### Which part of this solution is most at risk if used by multiple users?
- The localStorage persistence is the most at risk.
- Multiple users would not share the same state, and concurrent edits could conflict.
- Audit ownership is also weak because users are hardcoded rather than authenticated.

### If this task grows into a large system, which part would you refactor first and why?
- I would refactor the persistence layer first.
- We will make auth system and remove hard coded users.
- After that, I would separate UI rendering from data access so the frontend stays focused on interaction.
- We can make it for mutliple companies, like jira.

### If you use AI, which parts did AI help with and how did you validate it?
- AI helped simplify the API client and the request/error handling logic.
- I validated the changes by reviewing the code paths, keeping the logic readable, and confirming the app still builds successfully with `npm run build`.
