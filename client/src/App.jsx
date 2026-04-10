import { useState, useEffect } from 'react'
import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList'
import { fetchTasks, createTask, updateTask, deleteTask } from './api'

function App() {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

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

  if (loading) return <p>loading...</p>
  if (error) return <p>{error}</p>

  return (
    <div>
      <h1>Task Manager</h1>
      <TaskForm onAdd={handleAdd} />
      <TaskList
        tasks={tasks}
        onToggle={handleToggle}
        onDelete={handleDelete}
      />
    </div>
  )
}

export default App