const mongoose = require('mongoose');

// Email schema for storing email addresses
const emailSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  address: {
    type: String,
    required: true,
    lowercase: true,
    trim: true
  },
  label: {
    type: String,
    default: 'Email',
    trim: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Email', emailSchema);
