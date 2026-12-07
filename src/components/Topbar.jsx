import { Icon } from './Icons'

export default function Topbar({ title, subtitle, user, onLogout, eyebrow = 'WORKSPACE' }) {
  return (
    <header className="topbar">
      <div className="topbar-title">
        <div className="eyebrow">{eyebrow}</div>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
      <div className="topbar-actions">
        <div className="user-chip">
          <div className="avatar">{(user || 'A').slice(0, 1).toUpperCase()}</div>
          <div><strong>{user}</strong><span>Signed in</span></div>
        </div>
        <button className="button button-ghost logout-button" onClick={onLogout}>
          <Icon name="logout" size={16}/><span>Log out</span>
        </button>
      </div>
    </header>
  )
}
