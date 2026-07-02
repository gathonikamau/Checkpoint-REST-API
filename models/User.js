// Import mongoose
const mongoose = require("mongoose");

// Create the User Schema
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },

  email: {
    type: String,
    required: true,
    unique: true,
  },

  age: {
    type: Number,
    required: true,
  },
});

// Export the model
module.exports = mongoose.model("User", userSchema);
