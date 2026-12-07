import { useEffect, useState } from 'react'
import { adminAccount } from './data/seed'
import { useAuth } from './context/AuthContext'
import Login from './components/Login'
import AdminDashboard from './components/AdminDashboard'
import EmployeeDashboard from './components/EmployeeDashboard'

const SESSION_KEY = 'orbit_ems_session_v1'

export default function App() {
  const { employees } = useAuth()
  const [session, setSession] = useState(() => {
    try { return JSON.parse(localStorage.getItem(SESSION_KEY)) } catch { return null }
  })
  const [loginError, setLoginError] = useState('')

  useEffect(() => {
    if (session) localStorage.setItem(SESSION_KEY, JSON.stringify(session))
    else localStorage.removeItem(SESSION_KEY)
  }, [session])

  const handleLogin = (email, password) => {
    const cleanEmail = email.trim().toLowerCase()
    if (cleanEmail === adminAccount.email && password === adminAccount.password) {
      setLoginError('')
      setSession({ role: 'admin', name: adminAccount.name })
      return
    }
    const employee = employees.find(item =>
      item.email.toLowerCase() === cleanEmail && item.password === password
    )
    if (employee) {
      setLoginError('')
      setSession({ role: 'employee', employeeId: employee.id })
    } else {
      setLoginError('Email or password is incorrect. Please try again.')
    }
  }

  const logout = () => setSession(null)

  if (!session) return <Login onLogin={handleLogin} error={loginError} />

  if (session.role === 'admin') return <AdminDashboard onLogout={logout} />
  const employee = employees.find(item => item.id === session.employeeId)
  if (!employee) return <Login onLogin={handleLogin} error="Your employee account could not be found. Please sign in again." />
  return <EmployeeDashboard employee={employee} onLogout={logout} />
}
