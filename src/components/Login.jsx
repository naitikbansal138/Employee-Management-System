import { useState } from 'react'
import { Icon } from './Icons'

export default function Login({ onLogin, error }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  const submit = event => {
    event.preventDefault()
    onLogin(email, password)
  }

  return (
    <main className="login-page">
      <div className="login-glow glow-one"/>
      <div className="login-glow glow-two"/>
      <section className="login-shell">
        <div className="login-brand">
          <div className="brand-mark"><Icon name="briefcase" size={23}/></div>
          <span>orbit<span className="brand-dot">.</span></span>
        </div>
        <div className="login-copy">
          <div className="eyebrow">EMPLOYEE MANAGEMENT PLATFORM</div>
          <h1>Good work starts<br/>with <span>great teamwork.</span></h1>
          <p>Sign in to manage tasks, track progress and keep your team moving forward.</p>
        </div>
        <form className="login-form panel" onSubmit={submit}>
          <div className="form-heading"><h2>Welcome back</h2><p>Enter your account details to continue.</p></div>
          <label>Email address</label>
          <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@company.com" required autoComplete="username"/>
          <label>Password</label>
          <div className="password-wrap">
            <input type={showPassword ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} placeholder="Enter your password" required autoComplete="current-password"/>
            <button type="button" className="password-toggle" onClick={() => setShowPassword(v => !v)}>{showPassword ? 'Hide' : 'Show'}</button>
          </div>
          {error && <div className="form-error">{error}</div>}
          <button className="button button-primary login-submit" type="submit">Sign in <Icon name="arrow" size={16}/></button>
          <div className="demo-credentials">
            <div><b>Admin</b><span>admin@gmail.com / admin123</span></div>
            <div><b>Employee</b><span>employee1@gmail.com / emp123</span></div>
          </div>
        </form>
        <div className="login-foot">© 2026 Orbit Workspace <span>Simple. Focused. Productive.</span></div>
      </section>
    </main>
  )
}
