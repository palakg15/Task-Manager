const express = require('express')
const cors = require('cors')

const app = express()

app.use(cors())
app.use(express.json())

// keeping tasks in the memory only not using database 
let tasks = []

app.listen(3000, () => {
  console.log('server running on http://localhost:3000')
})