// Lianlian Shen c0945951

const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const UserModel = require('./models/User')

// Initialize Express app
const app = express()

// configuration
app.use(cors()) // Enable CORS for frontend communication
app.use(express.json()) // Parse JSON request bodies
app.use(express.urlencoded({ extended: true })) 

// MongoDB connection configuration
const MONGODB_URI = 'mongodb://localhost:27017/crud'

// Connect to MongoDB 
mongoose.connect(MONGODB_URI)
    .then(() => {
        console.log('Successfully connected to MongoDB')
    })
    .catch((error) => {
        console.error('MongoDB connection error:', error)
    })

// Get all users
app.get('/', (req, res) => {
    UserModel.find({})
        .then(users => res.json(users))
        .catch(err => res.json(err))
})

// Get a user by ID
app.get('/getUser/:id', (req, res) => {
    const id = req.params.id
    UserModel.findById({ _id: id })
        .then(users => res.json(users))
        .catch(err => res.json(err))

})

// Create
app.post("/createUser", async (req, res) => {
    try {
        UserModel.create(req.body)
            .then(users => res.json(users))
            .catch(err => res.json(err))

    } catch (error) {
        console.error('Error creating user:', error)
    }
})

// Update 
app.put('/updateUser/:id', (req, res) => {
    const id = req.params.id
    UserModel.findByIdAndUpdate({ _id: id }, req.body)
    .then(users => res.json(users))
    .catch(err => res.json(err))
})

// Delete
app.delete('/deleteUser/:id', (req, res) => {
    const id = req.params.id
    UserModel.findByIdAndDelete({_id:id})
    .then(res => res.json(res))
    .catch(err => res.json(err))
})

// Start the server
const PORT = process.env.PORT || 3001
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})