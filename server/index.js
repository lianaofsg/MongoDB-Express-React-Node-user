// Lianlian Shen c0945951
// Express server - User Management System REST API
// Handles CRUD operations for user data

const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const UserModel = require('./models/User')

// Initialize Express application
const app = express()

// Enable CORS to accept requests from different origins
app.use(cors())
// Parse incoming JSON request bodies
app.use(express.json())
// Parse URL-encoded request bodies
app.use(express.urlencoded({ extended: true }))

// MongoDB connection string
const MONGODB_URI = 'mongodb://localhost:27017/crud'

// Connect to MongoDB database
mongoose.connect(MONGODB_URI)
    .then(() => {
        console.log('Successfully connected to MongoDB')
    })
    .catch((error) => {
        console.error('MongoDB connection error:', error)
        // Exit process if connection fails
        process.exit(1)
    })

// GET / - Fetch all users from database
app.get('/', (req, res) => {
    UserModel.find({})
        .then(users => {
            // Return array of all users
            res.json(users)
        })
        .catch(err => {
            console.error('Error fetching users:', err)
            res.status(500).json({ error: 'Failed to fetch users', details: err.message })
        })
})

// GET /getUser/:id - Fetch a specific user by ID
app.get('/getUser/:id', (req, res) => {
    const id = req.params.id
    
    // Validate that ID is a valid MongoDB ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({ error: 'Invalid user ID format' })
    }
    
    UserModel.findById({ _id: id })
        .then(user => {
            if (!user) {
                return res.status(404).json({ message: 'User not found' })
            }
            res.json(user)
        })
        .catch(err => {
            console.error('Error fetching user:', err)
            res.status(500).json({ error: 'Failed to fetch user', details: err.message })
        })
})

// POST /createUser - Create a new user with provided data
app.post("/createUser", async (req, res) => {
    try {
        const { firstName, lastName, email, dob } = req.body
        // Validate required fields are present
        if (!firstName || !lastName || !email || !dob) {
            return res.status(400).json({ error: 'Missing required fields' })
        }
        
        // Create and save new user to database
        const user = await UserModel.create(req.body)
        // Return created user with 201 status code
        res.status(201).json(user)
    } catch (error) {
        console.error('Error creating user:', error)
        
        // Handle duplicate email error (MongoDB code 11000)
        if (error.code === 11000) {
            return res.status(400).json({ error: 'Email already exists', field: 'email' })
        }
        
        // Handle validation errors
        if (error.name === 'ValidationError') {
            return res.status(400).json({ error: 'Validation error', details: error.message })
        }
        
        res.status(500).json({ error: 'Failed to create user', details: error.message })
    }
})

// PUT /updateUser/:id - Update user information by ID
app.put('/updateUser/:id', (req, res) => {
    const id = req.params.id
    
    // Validate that ID is a valid MongoDB ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({ error: 'Invalid user ID format' })
    }
    
    // Find and update user, return updated document
    UserModel.findByIdAndUpdate({ _id: id }, req.body, { new: true, runValidators: true })
        .then(user => {
            if (!user) {
                return res.status(404).json({ message: 'User not found' })
            }
            res.json(user)
        })
        .catch(err => {
            console.error('Error updating user:', err)
            
            // Handle duplicate email error
            if (err.code === 11000) {
                return res.status(400).json({ error: 'Email already exists', field: 'email' })
            }
            
            res.status(500).json({ error: 'Failed to update user', details: err.message })
        })
})

// DELETE /deleteUser/:id - Remove a user by ID
app.delete('/deleteUser/:id', (req, res) => {
    const id = req.params.id
    // Find user by ID and delete from database
    UserModel.findByIdAndDelete({_id: id})
        .then(user => {
            if (!user) {
                return res.status(404).json({ message: 'User not found' })
            }
            res.json({ message: 'User deleted successfully', user })
        })
        .catch(err => {
            console.error('Error deleting user:', err)
            res.status(500).json({ error: 'Failed to delete user', details: err.message })
        })
})

// Start the server on specified port (default: 3001)
const PORT = process.env.PORT || 3001
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})