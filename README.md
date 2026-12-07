
# Employee Management System (EMS)

A React-based Employee Management System that provides separate dashboards for Admin and Employees. Admins can create, assign, search, and manage tasks, while employees can track and update the status of their assigned tasks.

The application uses React Context API for state management and Local Storage for data persistence.

## Features

### Admin Dashboard
- Admin Login
- View all employees
- View overall task statistics
- Create and assign tasks to employees
- Search and manage assigned tasks
- Delete tasks

### Employee Dashboard
- Employee Login
- View assigned tasks
- View task statistics
- Accept new tasks
- Mark tasks as completed
- Mark tasks as failed
- Filter tasks by status

## Tech Stack

- React.js
- JavaScript (ES6)
- React Context API
- Local Storage
- CSS
- Vite

## Project Structure

```text
EMS-Complete/
│
├── src/
│   ├── components/
│   │   ├── Login.jsx
│   │   ├── AdminDashboard.jsx
│   │   ├── EmployeeDashboard.jsx
│   │   ├── CreateTaskForm.jsx
│   │   ├── TaskCard.jsx
│   │   ├── StatCard.jsx
│   │   ├── Topbar.jsx
│   │   └── Icons.jsx
│   │
│   ├── context/
│   │   └── AuthContext.jsx
│   │
│   ├── data/
│   │   └── seed.js
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
│
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Screenshots

### Login Page
![Login Page](screenshots/login.png)

### Admin Dashboard
![Admin Dashboard](screenshots/admin-dashboard.png)

### Employee Dashboard
![Employee Dashboard](screenshots/employee-dashboard.png)

## Installation and Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
```

### 2. Navigate to the Project Directory

```bash
cd EMS-Complete
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

Open the local URL displayed in your terminal to access the application.

## Demo Login Credentials

### Admin Login

```text
Email: admin@gmail.com
Password: admin123
```

### Employee Login

| Employee | Email | Password |
|---|---|---|
| Rahul Sharma | employee1@gmail.com | emp123 |
| Aman Verma | employee2@gmail.com | emp456 |
| Priya Singh | employee3@gmail.com | emp789 |
| Vikram Patel | employee4@gmail.com | emp101 |
| Neha Gupta | employee5@gmail.com | emp202 |

## Key Functionalities

- Role-based Admin and Employee dashboards.
- Task creation and assignment.
- Task status management.
- Dynamic task statistics.
- Centralized state management using React Context API.
- Local Storage integration for data persistence.
- Search and filter functionality.
- Responsive user interface.

## Future Improvements

- Backend integration using Node.js and Express.js.
- MongoDB database integration.
- JWT-based authentication.
- Real-time task updates.
- Enhanced security and user management.

## Note

This project currently uses browser Local Storage for data persistence. It does not include a backend server or database integration.

## Author

**Naitik Bansal**

Built as a learning project to practice React.js, Context API, state management, and frontend application development.
