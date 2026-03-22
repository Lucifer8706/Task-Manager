import { useState } from 'react'

function TaskInput({ onAdd }) {
  const [title, setTitle] = useState('')

  const handleSubmit = () => {
    if (!title.trim()) return
    onAdd(title)
    setTitle('')
  }

  return (
    <div className="input-row">
      <input
        type="text"
        placeholder="Add a new task..."
        value={title}
        onChange={e => setTitle(e.target.value)}
        onKeyDown={e => e.key === 'Enter' && handleSubmit()}
      />
      <button onClick={handleSubmit}>Add</button>
    </div>
  )
}

export default TaskInput