import express from 'express'
import mongoose from 'mongoose'
import User from './models/user_model.js'
import userRoutes from './routes/user_routes.js'

const app = express()
app.use(express.json())



mongoose.connect('mongodb://localhost:27017/myapp')
.then(() => {
  console.log('Connected to MongoDB')
})
.catch((err) => {
  console.error('Error connecting to MongoDB', err)
})
app.use('/api/user',userRoutes)

app.get('/', (req, res) => {
  res.send('Hello World')
})

app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000')
})