const mongoose = require('mongoose');

// Phone schema for storing phone numbers
const phoneSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  number: {
    type: String,
    required: true,
    trim: true
  },
  label: {
    type: String,
    default: 'Phone',
    trim: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Phone', phoneSchema);
