export default function EmptyState({ title, text, children }) {
  return (
    <div className="empty">
      <h2>{title}</h2>
      <p className="muted">{text}</p>
      {children}
    </div>
  )
}
