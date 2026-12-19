const mongoose = require('mongoose')

const reportSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  area: {
    type: String,
    required: true
  },
  landmark: {
    type: String,
    required: true
  },
  wasteType: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  status: {
    type: String,
    enum: ['Reported', 'Approved', 'In Progress', 'Collected'],
    default: 'Reported'
  }
}, { timestamps: true })

module.exports = mongoose.model('Report', reportSchema)