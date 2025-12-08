// Lianlian Shen c0945951
// Seed data script - Populates MongoDB with sample user data for testing
const mongoose = require('mongoose')
const axios = require('axios')
const UserModel = require('./models/User')

// MongoDB connection URI
const MONGODB_URI = 'mongodb://localhost:27017/crud'

// Array of sample first names for generating mock data
const firstNames = ['John', 'Mary', 'David', 'Sarah', 'Michael', 'Emily', 'James', 'Jessica', 'Robert', 'Jennifer', 'William', 'Lisa', 'Richard', 'Amy', 'Joseph', 'Michelle']

// Array of sample last names for generating mock data
const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez', 'Wilson', 'Anderson', 'Taylor', 'Thomas', 'Jackson', 'White']

// Array of US city names for generating mock addresses
const cities = ['New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix', 'Philadelphia', 'San Antonio', 'San Diego', 'Dallas', 'San Jose']

// Array of street names for generating mock addresses
const streets = ['Main St', 'Oak Ave', 'Park Blvd', 'Elm St', 'Maple Dr', 'First St', 'Second St', 'Third St', 'Washington St', 'Lincoln Ave']

// Generate random date of birth - Creates date for person aged 18-65 years old
function randomDate() {
    const today = new Date()
    // Random age between 18 and 65
    const age = Math.floor(Math.random() * 47) + 18
    const year = today.getFullYear() - age
    const month = Math.floor(Math.random() * 12)
    const day = Math.floor(Math.random() * 28) + 1
    return new Date(year, month, day)
}

// Generate random phone number in format (XXX-XXX-XXXX)
function randomPhone() {
    const area = Math.floor(Math.random() * 900) + 100
    const prefix = Math.floor(Math.random() * 900) + 100
    const number = Math.floor(Math.random() * 9000) + 1000
    return `${area}-${prefix}-${number}`
}

// Generate random 5-digit postal code
function randomPostalCode() {
    return Math.floor(Math.random() * 90000) + 10000
}

// Generate mock users with realistic random data
function generateUsers(count = 15) {
    const users = []
    
    for (let i = 0; i < count; i++) {
        // Pick random components for this user
        const firstName = firstNames[Math.floor(Math.random() * firstNames.length)]
        const lastName = lastNames[Math.floor(Math.random() * lastNames.length)]
        const city = cities[Math.floor(Math.random() * cities.length)]
        const street = streets[Math.floor(Math.random() * streets.length)]
        const streetNumber = Math.floor(Math.random() * 9999) + 1
        
        // Create user object with all required fields
        users.push({
            firstName: firstName,
            lastName: lastName,
            dob: randomDate(),
            address1: `${streetNumber} ${street}`,
            // Randomly include apartment number for some users
            address2: Math.random() > 0.6 ? `Apt ${Math.floor(Math.random() * 200) + 1}` : '',
            city: city,
            postalCode: randomPostalCode().toString(),
            country: 'United States',
            phoneNumber: randomPhone(),
            email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}${i}@email.com`,
            // Randomly add notes for some users
            notes: Math.random() > 0.7 ? 'Regular customer' : ''
        })
    }
    
    return users
}

// Main seed function - Connects to database, clears old data, and inserts new sample users
async function seedDatabase() {
    try {
        console.log('Connecting MongoDB...')
        await mongoose.connect(MONGODB_URI)
        console.log('MongoDB Connected!')
        
        // Check if there are existing users and delete them
        const existingCount = await UserModel.countDocuments()
        if (existingCount > 0) {
            console.log(`Found ${existingCount} existing users. Clearing...`)
            await UserModel.deleteMany({})
            console.log('Existing users cleared')
        }
        
        // Generate and insert mock user data
        console.log('Fetching users from JSONPlaceholder API...')
        const users = generateUsers(15)
        console.log(`Fetched ${users.length} users from API`)
        console.log('Inserting users into database...')
        const result = await UserModel.insertMany(users)
        console.log(`Successfully inserted ${result.length} users into database`)
        
        // Display sample of newly inserted users
        console.log('\nSample of inserted users:')
        result.slice(0, 3).forEach((user, index) => {
            console.log(`${index + 1}. ${user.firstName} ${user.lastName} - ${user.email}`)
        })
        
        await mongoose.connection.close()
        console.log('\ncompleted!')
        process.exit(0)
        
    } catch (error) {
        console.error('Error:', error)
        await mongoose.connection.close()
        process.exit(1)
    }
}

if (require.main === module) {
    seedDatabase()
}

module.exports = { seedDatabase }
