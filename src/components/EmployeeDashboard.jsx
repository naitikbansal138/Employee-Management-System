import { useMemo, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import Topbar from './Topbar'
import StatCard from './StatCard'
import TaskCard from './TaskCard'
import { Icon } from './Icons'

const filters = [
  { key: 'all', label: 'All tasks' },
  { key: 'new', label: 'New' },
  { key: 'active', label: 'In progress' },
  { key: 'completed', label: 'Completed' },
  { key: 'failed', label: 'Failed' },
]

export default function EmployeeDashboard({ employee, onLogout }) {
  const { updateTaskStatus } = useAuth()
  const [filter, setFilter] = useState('all')
  const [query, setQuery] = useState('')
  const counts = {
    total: employee.tasks.length,
    new: employee.tasks.filter(t => t.status === 'new').length,
    active: employee.tasks.filter(t => t.status === 'active').length,
    completed: employee.tasks.filter(t => t.status === 'completed').length,
    failed: employee.tasks.filter(t => t.status === 'failed').length,
  }
  const visibleTasks = useMemo(() => employee.tasks.filter(task => {
    const statusMatch = filter === 'all' || task.status === filter
    const queryMatch = `${task.title} ${task.category} ${task.description}`.toLowerCase().includes(query.toLowerCase())
    return statusMatch && queryMatch
  }), [employee.tasks, filter, query])

  const changeStatus = (taskId, status) => updateTaskStatus(employee.id, taskId, status)

  return (
    <main className="app-page">
      <div className="app-container">
        <Topbar title={`Welcome, ${employee.name.split(' ')[0]}`} subtitle="Here's your workspace. One task at a time." user={employee.name} onLogout={onLogout} eyebrow="MY WORKSPACE"/>
        <div className="welcome-banner">
          <div><span className="welcome-label">YOUR DAILY FOCUS</span><h2>Make today count.</h2><p>You have <b>{counts.new + counts.active} task{counts.new + counts.active === 1 ? '' : 's'}</b> that need your attention.</p></div>
          <div className="banner-decoration"><div className="banner-ring ring-one"/><div className="banner-ring ring-two"/><div className="banner-check"><Icon name="check" size={28}/></div></div>
        </div>
        <div className="stats-grid employee-stats">
          <StatCard label="All tasks" value={counts.total} tone="violet" icon="grid" hint="Assigned to you"/>
          <StatCard label="New tasks" value={counts.new} tone="blue" icon="plus" hint="Waiting for your action"/>
          <StatCard label="In progress" value={counts.active} tone="amber" icon="clock" hint="Currently working on"/>
          <StatCard label="Completed" value={counts.completed} tone="green" icon="check" hint={`${counts.failed} marked as failed`}/>
        </div>
        <section className="panel employee-task-panel">
          <div className="section-heading task-heading">
            <div><div className="eyebrow">YOUR ASSIGNMENTS</div><h2>Task board</h2><p>Accept new work and update the status as you go.</p></div>
            <div className="search-box"><Icon name="search" size={16}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search your tasks..."/></div>
          </div>
          <div className="filter-tabs">
            {filters.map(item => <button key={item.key} className={filter === item.key ? 'filter-tab active' : 'filter-tab'} onClick={() => setFilter(item.key)}>{item.label}<span>{item.key === 'all' ? counts.total : counts[item.key]}</span></button>)}
          </div>
          <div className="employee-task-grid">
            {visibleTasks.length ? visibleTasks.map(task => <TaskCard key={task.id} task={task} onStatusChange={status => changeStatus(task.id, status)}/>) : <div className="empty-state"><div className="empty-icon"><Icon name="check" size={22}/></div><h3>Nothing here yet</h3><p>No tasks match this view. Try another filter.</p></div>}
          </div>
        </section>
        <footer className="app-footer">ORBIT <span>·</span> Keep your momentum going.</footer>
      </div>
    </main>
  )
}
