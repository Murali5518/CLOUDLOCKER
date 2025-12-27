const mongoose = require('mongoose');

// File schema for storing file metadata
const fileSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  filename: {
    type: String,
    required: true
  },
  originalname: {
    type: String,
    required: true
  },
  mimetype: {
    type: String,
    required: true
  },
  size: {
    type: Number,
    required: true
  },
  path: {
    type: String,
    required: true
  },
  type: {
    type: String,
    enum: ['photo', 'document'],
    required: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('File', fileSchema);
