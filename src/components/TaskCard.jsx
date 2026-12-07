import { Icon } from './Icons'

const statusLabels = { new: 'New', active: 'In progress', completed: 'Completed', failed: 'Failed' }

export default function TaskCard({ task, mode = 'employee', onStatusChange, onDelete }) {
  const due = task.dueDate ? new Date(`${task.dueDate}T00:00:00`) : null
  const overdue = due && due < new Date(new Date().toDateString()) && !['completed', 'failed'].includes(task.status)
  return (
    <article className="task-card">
      <div className="task-card-top">
        <span className={`status-pill status-${task.status}`}>{statusLabels[task.status]}</span>
        <span className="category-pill">{task.category}</span>
      </div>
      <h3>{task.title}</h3>
      <p className="task-description">{task.description}</p>
      <div className="task-meta">
        <span className={overdue ? 'due-date overdue' : 'due-date'}>
          <Icon name="calendar" size={14}/>
          {due ? due.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : 'No due date'}
          {overdue && <b>Overdue</b>}
        </span>
      </div>
      {mode === 'employee' && (
        <div className="task-actions">
          {task.status === 'new' && <button className="button button-primary button-small" onClick={() => onStatusChange('active')}>Accept task <Icon name="arrow" size={14}/></button>}
          {task.status === 'active' && <>
            <button className="button button-success button-small" onClick={() => onStatusChange('completed')}>Mark complete</button>
            <button className="button button-danger-soft button-small" onClick={() => onStatusChange('failed')}>Mark failed</button>
          </>}
          {task.status === 'completed' && <span className="finished-note">Nice work — completed</span>}
          {task.status === 'failed' && <span className="finished-note">Marked as failed</span>}
        </div>
      )}
      {mode === 'admin' && (
        <div className="task-admin-footer">
          <span className="muted tiny">Task ID: {task.id.slice(-8)}</span>
          <button className="icon-button danger-icon" title="Delete task" onClick={onDelete}><Icon name="trash" size={16}/></button>
        </div>
      )}
    </article>
  )
}
