import { useState } from 'react'
import { Icon } from './Icons'

const emptyForm = { title: '', description: '', dueDate: '', category: 'Development', employeeId: '' }

export default function CreateTaskForm({ employees, onCreate }) {
  const [form, setForm] = useState(emptyForm)
  const [message, setMessage] = useState('')
  const change = event => setForm(current => ({ ...current, [event.target.name]: event.target.value }))

  const submit = event => {
    event.preventDefault()
    if (!form.employeeId) {
      setMessage('Please select an employee.')
      return
    }
    onCreate(form.employeeId, {
      title: form.title.trim(),
      description: form.description.trim(),
      dueDate: form.dueDate,
      category: form.category,
    })
    setForm(emptyForm)
    setMessage('Task assigned successfully.')
    window.setTimeout(() => setMessage(''), 3000)
  }

  return (
    <section className="panel create-panel">
      <div className="section-heading">
        <div><div className="eyebrow">NEW ASSIGNMENT</div><h2>Create a task</h2><p>Give your team a clear goal and a deadline.</p></div>
        <div className="heading-icon"><Icon name="plus" size={20}/></div>
      </div>
      <form className="create-form" onSubmit={submit}>
        <div className="field field-wide"><label>Task title</label><input name="title" value={form.title} onChange={change} placeholder="e.g. Build the reports page" required maxLength={70}/></div>
        <div className="field"><label>Assign to</label><select name="employeeId" value={form.employeeId} onChange={change} required><option value="">Select employee</option>{employees.map(employee => <option key={employee.id} value={employee.id}>{employee.name}</option>)}</select></div>
        <div className="field"><label>Due date</label><input type="date" name="dueDate" value={form.dueDate} onChange={change} min={new Date().toISOString().slice(0, 10)} required/></div>
        <div className="field"><label>Category</label><select name="category" value={form.category} onChange={change}><option>Development</option><option>Design</option><option>Frontend</option><option>Backend</option><option>Testing</option><option>Documentation</option><option>Bug Fix</option><option>Research</option></select></div>
        <div className="field field-wide"><label>Description</label><textarea name="description" value={form.description} onChange={change} placeholder="Describe what needs to be done..." rows="3" required maxLength={400}/></div>
        <div className="create-submit"><span className={message.includes('success') ? 'success-message' : 'form-hint'}>{message || 'The employee will see this task in their dashboard.'}</span><button className="button button-primary" type="submit">Assign task <Icon name="arrow" size={15}/></button></div>
      </form>
    </section>
  )
}
