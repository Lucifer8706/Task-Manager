function TaskList({ tasks, onDelete, onToggle }) {
  if (tasks.length === 0) return <p className="empty">No tasks yet. Add one above!</p>

  return (
    <ul className="task-list">
      {tasks.map(task => (
        <li key={task._id} className={`task-item ${task.completed ? 'completed' : ''}`}>
          <span onClick={() => onToggle(task._id)}>{task.title}</span>
          <button className="delete-btn" onClick={() => onDelete(task._id)}>✕</button>
        </li>
      ))}
    </ul>
  )
}

export default TaskList