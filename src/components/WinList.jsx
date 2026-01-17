import WinItem from './WinItem'

function WinList({ wins, onEdit, onDelete }) {
  if (wins.length === 0) {
    return null
  }

  return (
    <div className="win-list">
      <h2>Your Wins ({wins.length})</h2>
      <div className="wins-container">
        {wins.map(win => (
          <WinItem
            key={win.id}
            win={win}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </div>
    </div>
  )
}

export default WinList
