const express = require('express')
const cors = require('cors')
const { v4: uuidv4 } = require('uuid')

const app = express()

app.use(cors())
app.use(express.json())

let tasks = []

// get all tasks
app.get('/tasks', (req, res) => {
  res.json(tasks)
})

// create a task
app.post('/tasks', (req, res) => {
  const { title } = req.body

  if (!title || title.trim() === '') {
    return res.status(400).json({ error: 'title is required' })
  }

  const task = {
    id: uuidv4(),
    title: title.trim(),
    completed: false,
    createdAt: new Date().toISOString()
  }

  tasks.push(task)
  res.status(201).json(task)
})

// update a task (mark complete or edit title)
app.patch('/tasks/:id', (req, res) => {
  const task = tasks.find(t => t.id === req.params.id)

  if (!task) {
    return res.status(404).json({ error: 'task not found' })
  }

  if (req.body.completed !== undefined) task.completed = req.body.completed
  if (req.body.title !== undefined) task.title = req.body.title

  res.json(task)
})

// delete a task
app.delete('/tasks/:id', (req, res) => {
  const index = tasks.findIndex(t => t.id === req.params.id)

  if (index === -1) {
    return res.status(404).json({ error: 'task not found' })
  }

  tasks.splice(index, 1)
  res.json({ message: 'task deleted' })
})

app.listen(3000, () => {
  console.log('server running on http://localhost:3000')
})