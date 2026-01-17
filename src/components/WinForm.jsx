import { useState, useEffect } from 'react'

function WinForm({ onSubmit, editingWin, onCancel }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState('')
  const [date, setDate] = useState(new Date().toISOString().split('T')[0])
  const [tags, setTags] = useState('')

  useEffect(() => {
    if (editingWin) {
      setTitle(editingWin.title)
      setDescription(editingWin.description || '')
      setCategory(editingWin.category || '')
      setDate(editingWin.date)
      setTags(editingWin.tags?.join(', ') || '')
    }
  }, [editingWin])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!title.trim()) return

    const win = {
      ...(editingWin || {}),
      title: title.trim(),
      description: description.trim(),
      category: category.trim(),
      date,
      tags: tags.split(',').map(tag => tag.trim()).filter(Boolean)
    }

    onSubmit(win)
    resetForm()
  }

  const resetForm = () => {
    setTitle('')
    setDescription('')
    setCategory('')
    setDate(new Date().toISOString().split('T')[0])
    setTags('')
  }

  const handleCancel = () => {
    resetForm()
    onCancel()
  }

  return (
    <div className="win-form">
      <h2>{editingWin ? 'Edit Win' : 'Add New Win'}</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="title">Title *</label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="What did you accomplish?"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="date">Date</label>
          <input
            type="date"
            id="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="category">Category</label>
          <input
            type="text"
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            placeholder="e.g., Work, Personal, Health"
          />
        </div>

        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Add more details (optional)"
            rows="3"
          />
        </div>

        <div className="form-group">
          <label htmlFor="tags">Tags</label>
          <input
            type="text"
            id="tags"
            value={tags}
            onChange={(e) => setTags(e.target.value)}
            placeholder="Separate with commas (e.g., milestone, achievement)"
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn-primary">
            {editingWin ? 'Update Win' : 'Add Win'}
          </button>
          {editingWin && (
            <button type="button" onClick={handleCancel} className="btn-secondary">
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  )
}

export default WinForm
