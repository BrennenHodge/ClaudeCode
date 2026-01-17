import { useState, useEffect } from 'react'
import './App.css'
import WinForm from './components/WinForm'
import WinList from './components/WinList'
import SearchFilter from './components/SearchFilter'
import DateView from './components/DateView'

function App() {
  const [wins, setWins] = useState([])
  const [editingWin, setEditingWin] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedDate, setSelectedDate] = useState(null)
  const [view, setView] = useState('list') // 'list' or 'calendar'

  // Load wins from localStorage on mount
  useEffect(() => {
    const savedWins = localStorage.getItem('dailyWins')
    if (savedWins) {
      setWins(JSON.parse(savedWins))
    }
  }, [])

  // Save wins to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('dailyWins', JSON.stringify(wins))
  }, [wins])

  const addWin = (win) => {
    const newWin = {
      ...win,
      id: Date.now(),
      createdAt: new Date().toISOString()
    }
    setWins([newWin, ...wins])
  }

  const updateWin = (updatedWin) => {
    setWins(wins.map(win => win.id === updatedWin.id ? updatedWin : win))
    setEditingWin(null)
  }

  const deleteWin = (id) => {
    if (window.confirm('Are you sure you want to delete this win?')) {
      setWins(wins.filter(win => win.id !== id))
    }
  }

  const getCategories = () => {
    const categories = new Set(wins.map(win => win.category).filter(Boolean))
    return ['all', ...Array.from(categories)]
  }

  const filteredWins = wins.filter(win => {
    const matchesSearch = win.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         win.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         win.tags?.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))

    const matchesCategory = selectedCategory === 'all' || win.category === selectedCategory

    const matchesDate = !selectedDate ||
                       new Date(win.date).toDateString() === new Date(selectedDate).toDateString()

    return matchesSearch && matchesCategory && matchesDate
  })

  const winsByDate = wins.reduce((acc, win) => {
    const date = new Date(win.date).toDateString()
    if (!acc[date]) {
      acc[date] = []
    }
    acc[date].push(win)
    return acc
  }, {})

  return (
    <div className="app">
      <header className="app-header">
        <h1>🏆 Daily Wins Tracker</h1>
        <p>Celebrate your progress, one win at a time</p>
      </header>

      <div className="view-toggle">
        <button
          className={view === 'list' ? 'active' : ''}
          onClick={() => setView('list')}
        >
          List View
        </button>
        <button
          className={view === 'calendar' ? 'active' : ''}
          onClick={() => setView('calendar')}
        >
          Calendar View
        </button>
      </div>

      <div className="app-content">
        <div className="sidebar">
          <WinForm
            onSubmit={editingWin ? updateWin : addWin}
            editingWin={editingWin}
            onCancel={() => setEditingWin(null)}
          />
        </div>

        <div className="main-content">
          <SearchFilter
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            categories={getCategories()}
            selectedDate={selectedDate}
            onDateChange={setSelectedDate}
          />

          {view === 'list' ? (
            <WinList
              wins={filteredWins}
              onEdit={setEditingWin}
              onDelete={deleteWin}
            />
          ) : (
            <DateView
              winsByDate={winsByDate}
              onEdit={setEditingWin}
              onDelete={deleteWin}
            />
          )}

          {filteredWins.length === 0 && (
            <div className="empty-state">
              <p>No wins found. {searchTerm || selectedCategory !== 'all' || selectedDate ? 'Try adjusting your filters.' : 'Add your first win!'}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default App
