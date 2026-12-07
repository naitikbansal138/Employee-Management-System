# Orbit — Employee Management System

A responsive React + Vite employee task management application. This version uses browser LocalStorage (no backend required).

## Features

### Admin
- Admin login
- Overview of employees and task totals
- Assign tasks to a selected employee
- Search tasks by title, category or employee
- Filter task directory by employee
- Delete assigned tasks
- Reset demo data

### Employee
- Employee login
- View personal task board
- Filter by All, New, In progress, Completed and Failed
- Search assigned tasks
- Accept a new task
- Mark an active task as completed or failed
- Live task counts

### Data
- Employee/task data is persisted in LocalStorage.
- Dashboard counts are derived from the task list, so they cannot drift out of sync.
- Session is retained on refresh. Use Log out to end the session.

## Run locally

1. Extract the ZIP.
2. Open the extracted `EMS-Complete` folder in VS Code.
3. Open a terminal in that folder.
4. Run:

```bash
npm install
npm run dev
```

5. Open the local URL shown in the terminal (usually `http://localhost:5173`).

## Demo accounts

**Admin**
- Email: `admin@gmail.com`
- Password: `admin123`

**Employees**
- Rahul Sharma: `employee1@gmail.com` / `emp123`
- Aman Verma: `employee2@gmail.com` / `emp456`
- Priya Singh: `employee3@gmail.com` / `emp789`
- Vikram Patel: `employee4@gmail.com` / `emp101`
- Neha Gupta: `employee5@gmail.com` / `emp202`

## Resetting demo data

Click **Reset demo** in the Admin task directory to restore the original sample employees and tasks. This also replaces any tasks added during testing.

## Note

This is a frontend learning project. Login credentials and task data are stored in the browser and are not secure for production use. A real deployment should use a backend API, database, password hashing and server-side authentication.
