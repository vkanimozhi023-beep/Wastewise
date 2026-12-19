const express = require('express')
const router = express.Router()

const User = require('../models/user')
const { protect, adminOnly } = require('../middleware/authMiddleware')

// View All Users
router.get('/users', protect, adminOnly, async (req, res) => {
  try {
    const users = await User.find({ role: 'user' })
      .select('-password')
      .sort({ createdAt: -1 })

    res.json({ success: true, users })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// View All Admins
router.get('/admins', protect, adminOnly, async (req, res) => {
  try {
    const admins = await User.find({ role: 'admin' })
      .select('-password')
      .sort({ createdAt: -1 })

    res.json({ success: true, admins })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

module.exports = router