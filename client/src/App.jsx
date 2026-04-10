import { useState, useEffect } from 'react'
import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList'
import { fetchTasks, createTask, updateTask, deleteTask } from './api'

function App() {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    fetchTasks()
      .then(data => {
        setTasks(data)
        setLoading(false)
      })
      .catch(() => {
        setError('could not load tasks. is the server running?')
        setLoading(false)
      })
  }, [])

  const handleAdd = async (title) => {
    const newTask = await createTask(title)
    setTasks(prev => [newTask, ...prev])
  }

  const handleToggle = async (id, completed) => {
    const updated = await updateTask(id, { completed })
    setTasks(prev => prev.map(t => t.id === id ? updated : t))
  }

  const handleDelete = async (id) => {
    await deleteTask(id)
    setTasks(prev => prev.filter(t => t.id !== id))
  }

  const filteredTasks = tasks.filter(t => {
    if (filter === 'completed') return t.completed
    if (filter === 'incomplete') return !t.completed
    return true
  })

  if (loading) return <p className="empty">loading...</p>
  if (error) return <p className="empty">{error}</p>

  return (
    <div className="container">
      <div className="header">
        <h1>taskr</h1>
        <p className="subtitle"> Let's make our TO-DO List!!!</p>
      </div>
      <TaskForm onAdd={handleAdd} />
      <TaskList
        tasks={filteredTasks}
        onToggle={handleToggle}
        onDelete={handleDelete}
        filter={filter}
        setFilter={setFilter}
      />
    </div>
  )
}

export default App