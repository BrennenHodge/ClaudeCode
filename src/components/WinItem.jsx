function WinItem({ win, onEdit, onDelete }) {
  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  return (
    <div className="win-item">
      <div className="win-header">
        <h3>{win.title}</h3>
        <div className="win-actions">
          <button onClick={() => onEdit(win)} className="btn-edit">
            Edit
          </button>
          <button onClick={() => onDelete(win.id)} className="btn-delete">
            Delete
          </button>
        </div>
      </div>

      <div className="win-meta">
        <span className="win-date">📅 {formatDate(win.date)}</span>
        {win.category && (
          <span className="win-category">📁 {win.category}</span>
        )}
      </div>

      {win.description && (
        <p className="win-description">{win.description}</p>
      )}

      {win.tags && win.tags.length > 0 && (
        <div className="win-tags">
          {win.tags.map((tag, index) => (
            <span key={index} className="tag">
              {tag}
            </span>
          ))}
        </div>
      )}
    </div>
  )
}

export default WinItem
