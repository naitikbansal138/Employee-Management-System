const task = (id, title, category, dueDate, description, status) => ({
  id, title, category, dueDate, description, status,
  createdAt: new Date().toISOString(),
})

export const initialEmployees = [
  {
    id: 'emp-1', name: 'Rahul Sharma', email: 'employee1@gmail.com', password: 'emp123',
    role: 'employee',
    tasks: [
      task('t-101', 'Design login page', 'Design', '2026-12-12', 'Create a clean, responsive login screen with form validation.', 'new'),
      task('t-102', 'Build dashboard cards', 'Frontend', '2026-12-15', 'Create reusable statistic cards for the dashboard.', 'active'),
      task('t-103', 'Review landing page', 'Review', '2026-12-08', 'Check spacing, typography and mobile layout.', 'completed'),
    ],
  },
  {
    id: 'emp-2', name: 'Aman Verma', email: 'employee2@gmail.com', password: 'emp456',
    role: 'employee',
    tasks: [
      task('t-201', 'Create employee API', 'Backend', '2026-12-16', 'Implement CRUD endpoints for employee records.', 'new'),
      task('t-202', 'Fix validation bug', 'Bug Fix', '2026-12-10', 'Resolve the empty input validation issue.', 'failed'),
    ],
  },
  {
    id: 'emp-3', name: 'Priya Singh', email: 'employee3@gmail.com', password: 'emp789',
    role: 'employee',
    tasks: [
      task('t-301', 'Prepare UI kit', 'Design', '2026-12-18', 'Prepare buttons, inputs and cards for the product UI.', 'active'),
      task('t-302', 'Update contact page', 'Frontend', '2026-12-20', 'Add contact details and a responsive contact form.', 'new'),
    ],
  },
  {
    id: 'emp-4', name: 'Vikram Patel', email: 'employee4@gmail.com', password: 'emp101',
    role: 'employee',
    tasks: [
      task('t-401', 'Write component tests', 'Testing', '2026-12-14', 'Add tests for shared React components.', 'active'),
    ],
  },
  {
    id: 'emp-5', name: 'Neha Gupta', email: 'employee5@gmail.com', password: 'emp202',
    role: 'employee',
    tasks: [
      task('t-501', 'Write project documentation', 'Documentation', '2026-12-19', 'Document installation and application workflows.', 'completed'),
    ],
  },
]

export const adminAccount = {
  email: 'admin@gmail.com',
  password: 'admin123',
  name: 'Admin',
}
