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

app.listen(3000, () => {
  console.log('server running on http://localhost:3000')
})