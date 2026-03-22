import { useState, useEffect } from 'react'
import axios from 'axios'
import TaskInput from './components/TaskInput'
import TaskList from './components/TaskList.jsx'
import './App.css'

const API = 'http://localhost:8000/api/tasks'

function App() {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchTasks = async () => {
    const res = await axios.get(API)
    setTasks(res.data)
    setLoading(false)
  }

  useEffect(() => {
    fetchTasks()
  }, [])

  const addTask = async (title) => {
    const res = await axios.post(API, { title })
    setTasks([res.data, ...tasks])
  }

  const deleteTask = async (id) => {
    await axios.delete(`${API}/${id}`)
    setTasks(tasks.filter(t => t._id !== id))
  }

  const toggleTask = async (id) => {
    const res = await axios.patch(`${API}/${id}`)
    setTasks(tasks.map(t => t._id === id ? res.data : t))
  }

  return (
    <div className="container">
      <h1>📝 Task Manager</h1>
      <TaskInput onAdd={addTask} />
      {loading ? <p>Loading...</p> : <TaskList tasks={tasks} onDelete={deleteTask} onToggle={toggleTask} />}
    </div>
  )
}

export default App