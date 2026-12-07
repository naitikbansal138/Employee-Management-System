import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { initialEmployees } from '../data/seed'

const AuthContext = createContext(null)
const STORAGE_KEY = 'orbit_ems_employees_v1'

function readEmployees() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (!saved) return initialEmployees
    const parsed = JSON.parse(saved)
    return Array.isArray(parsed) ? parsed : initialEmployees
  } catch {
    return initialEmployees
  }
}

export function AuthProvider({ children }) {
  const [employees, setEmployees] = useState(readEmployees)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(employees))
  }, [employees])

  const assignTask = (employeeId, taskDetails) => {
    const newTask = {
      id: `task-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      ...taskDetails,
      status: 'new',
      createdAt: new Date().toISOString(),
    }
    setEmployees(current => current.map(employee =>
      employee.id === employeeId
        ? { ...employee, tasks: [...employee.tasks, newTask] }
        : employee
    ))
    return newTask
  }

  const updateTaskStatus = (employeeId, taskId, status) => {
    setEmployees(current => current.map(employee =>
      employee.id === employeeId
        ? {
            ...employee,
            tasks: employee.tasks.map(task =>
              task.id === taskId ? { ...task, status, updatedAt: new Date().toISOString() } : task
            ),
          }
        : employee
    ))
  }

  const deleteTask = (employeeId, taskId) => {
    setEmployees(current => current.map(employee =>
      employee.id === employeeId
        ? { ...employee, tasks: employee.tasks.filter(task => task.id !== taskId) }
        : employee
    ))
  }

  const resetDemoData = () => setEmployees(initialEmployees)

  const value = useMemo(() => ({
    employees, assignTask, updateTaskStatus, deleteTask, resetDemoData,
  }), [employees])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used inside AuthProvider')
  return context
}
