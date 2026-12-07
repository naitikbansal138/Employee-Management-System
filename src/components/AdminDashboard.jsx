import { useMemo, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import Topbar from './Topbar'
import StatCard from './StatCard'
import CreateTaskForm from './CreateTaskForm'
import TaskCard from './TaskCard'
import { Icon } from './Icons'

export default function AdminDashboard({ onLogout }) {
  const { employees, assignTask, deleteTask, resetDemoData } = useAuth()
  const [query, setQuery] = useState('')
  const [activeEmployee, setActiveEmployee] = useState('all')
  const [notice, setNotice] = useState('')

  const allTasks = employees.flatMap(employee => employee.tasks.map(task => ({ ...task, employeeName: employee.name, employeeId: employee.id })))
  const counts = {
    employees: employees.length,
    total: allTasks.length,
    active: allTasks.filter(t => t.status === 'active').length,
    completed: allTasks.filter(t => t.status === 'completed').length,
  }
  const visibleTasks = useMemo(() => allTasks.filter(task => {
    const matchesQuery = `${task.title} ${task.employeeName} ${task.category}`.toLowerCase().includes(query.toLowerCase())
    const matchesEmployee = activeEmployee === 'all' || task.employeeId === activeEmployee
    return matchesQuery && matchesEmployee
  }), [allTasks, query, activeEmployee])

  const create = (employeeId, details) => {
    assignTask(employeeId, details)
    setNotice('Your task has been assigned and saved.')
    window.setTimeout(() => setNotice(''), 3500)
  }

  const remove = (employeeId, taskId) => {
    if (window.confirm('Delete this task permanently?')) deleteTask(employeeId, taskId)
  }

  return (
    <main className="app-page">
      <div className="app-container">
        <Topbar title="Team overview" subtitle="Manage assignments and keep track of your team's progress." user="Administrator" onLogout={onLogout}/>
        <div className="stats-grid admin-stats">
          <StatCard label="Team members" value={counts.employees} tone="violet" icon="users" hint="Active employee accounts"/>
          <StatCard label="Total tasks" value={counts.total} tone="blue" icon="grid" hint="Across your whole team"/>
          <StatCard label="In progress" value={counts.active} tone="amber" icon="clock" hint="Currently being worked on"/>
          <StatCard label="Completed" value={counts.completed} tone="green" icon="check" hint="Successfully finished"/>
        </div>
        <div className="admin-layout">
          <CreateTaskForm employees={employees} onCreate={create}/>
          <aside className="panel team-panel">
            <div className="section-heading compact-heading"><div><div className="eyebrow">YOUR PEOPLE</div><h2>Team members</h2></div><span className="count-bubble">{employees.length}</span></div>
            <div className="team-list">
              {employees.map(employee => {
                const total = employee.tasks.length
                const done = employee.tasks.filter(t => t.status === 'completed').length
                return <button key={employee.id} className={`team-row ${activeEmployee === employee.id ? 'selected' : ''}`} onClick={() => setActiveEmployee(activeEmployee === employee.id ? 'all' : employee.id)}>
                  <div className="avatar avatar-small">{employee.name.charAt(0)}</div>
                  <div className="team-person"><strong>{employee.name}</strong><span>{employee.email}</span></div>
                  <div className="team-progress"><b>{done}/{total}</b><span>done</span></div>
                </button>
              })}
            </div>
            <button className="text-button" onClick={() => setActiveEmployee('all')}>Show all team tasks <Icon name="arrow" size={14}/></button>
          </aside>
        </div>
        <section className="panel task-overview">
          <div className="section-heading task-heading">
            <div><div className="eyebrow">TASK DIRECTORY</div><h2>{activeEmployee === 'all' ? 'All assigned tasks' : `Tasks · ${employees.find(e => e.id === activeEmployee)?.name}`}</h2><p>Search, review or remove task assignments.</p></div>
            <div className="task-tools">
              <div className="search-box"><Icon name="search" size={16}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search tasks or people..."/></div>
              <button className="button button-ghost button-small" onClick={() => { if (window.confirm('Reset all tasks to the original demo data?')) resetDemoData() }}>Reset demo</button>
            </div>
          </div>
          {notice && <div className="inline-notice">{notice}</div>}
          <div className="task-directory-grid">
            {visibleTasks.length ? visibleTasks.map(task => <div key={task.id} className="admin-task-wrap"><div className="assigned-to"><span className="mini-avatar">{task.employeeName.charAt(0)}</span>Assigned to <b>{task.employeeName}</b></div><TaskCard task={task} mode="admin" onDelete={() => remove(task.employeeId, task.id)}/></div>) : <div className="empty-state"><div className="empty-icon"><Icon name="search" size={22}/></div><h3>No tasks found</h3><p>Try a different search or employee filter.</p></div>}
          </div>
        </section>
        <footer className="app-footer">ORBIT <span>·</span> Employee management made clearer.</footer>
      </div>
    </main>
  )
}
