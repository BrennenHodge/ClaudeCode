import WinItem from './WinItem'

function DateView({ winsByDate, onEdit, onDelete }) {
  const sortedDates = Object.keys(winsByDate).sort((a, b) => new Date(b) - new Date(a))

  if (sortedDates.length === 0) {
    return null
  }

  return (
    <div className="date-view">
      <h2>Wins by Date</h2>
      {sortedDates.map(date => (
        <div key={date} className="date-group">
          <h3 className="date-header">
            {new Date(date).toLocaleDateString('en-US', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            })}
            <span className="win-count">({winsByDate[date].length} win{winsByDate[date].length !== 1 ? 's' : ''})</span>
          </h3>
          <div className="wins-container">
            {winsByDate[date].map(win => (
              <WinItem
                key={win.id}
                win={win}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

export default DateView
