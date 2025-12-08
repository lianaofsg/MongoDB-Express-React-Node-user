// Lianlian Shen c0945951
// User data model - Defines the schema for user documents in MongoDB

const mongoose = require('mongoose');

// Define user schema with all required and optional fields
const userSchema = new mongoose.Schema({
  firstName: { type: String, required: true }, // User's first name - required
  lastName: { type: String, required: true }, // User's last name - required
  dob: { type: Date, required: true }, // Date of birth - required
  address1: String, // Primary address
  address2: String, // Secondary address (apartment, suite, etc.)
  city: String, // City name
  postalCode: String, // Postal/ZIP code
  country: String, // Country name
  phoneNumber: String, // Contact phone number
  email: { type: String, required: true, unique: true }, // Email - required and must be unique
  notes: String // Additional notes or comments about the user
});

// Export User model based on the schema
module.exports = mongoose.model('User', userSchema);
