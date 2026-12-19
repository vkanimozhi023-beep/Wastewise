const express = require('express')
const router = express.Router()
const Report = require('../models/Report')
const { protect, adminOnly } = require('../middleware/authMiddleware')

// Add Report - Logged-in User
router.post('/', protect, async (req, res) => {
  try {
    const { area, landmark, wasteType, description } = req.body

    const report = await Report.create({
      user: req.user._id,
      area,
      landmark,
      wasteType,
      description
    })

    res.status(201).json({
      success: true,
      message: 'Report submitted successfully',
      report
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    })
  }
})

// Admin - View All Reports
router.get('/', protect, adminOnly, async (req, res) => {
  try {
    const reports = await Report.find()
      .populate('user', 'name email')
      .sort({ createdAt: -1 })

    res.json({ success: true, reports })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    })
  }
})

// User - View Own Reports
router.get('/my', protect, async (req, res) => {
  try {
    const reports = await Report.find({
      user: req.user._id
    }).sort({ createdAt: -1 })

    res.json({ success: true, reports })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    })
  }
})

// Edit Report - Owner or Admin
router.put('/:id', protect, async (req, res) => {
  try {
    const report = await Report.findById(req.params.id)

    if (!report) {
      return res.status(404).json({
        message: 'Report not found'
      })
    }

    const isAdmin = req.user.role === 'admin'
    const isOwner = report.user.toString() === req.user._id.toString()

    if (!isAdmin && !isOwner) {
      return res.status(403).json({
        message: 'You cannot edit this report'
      })
    }

    const { area, landmark, wasteType, description, status } = req.body

    if (area !== undefined) report.area = area
    if (landmark !== undefined) report.landmark = landmark
    if (wasteType !== undefined) report.wasteType = wasteType
    if (description !== undefined) report.description = description

    if (isAdmin && status !== undefined) {
      report.status = status
    }

    await report.save()

    res.json({
      success: true,
      message: 'Report updated successfully',
      report
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    })
  }
})

// Delete Report - Owner or Admin
router.delete('/:id', protect, async (req, res) => {
  try {
    const report = await Report.findById(req.params.id)

    if (!report) {
      return res.status(404).json({
        message: 'Report not found'
      })
    }

    const isAdmin = req.user.role === 'admin'
    const isOwner = report.user.toString() === req.user._id.toString()

    if (!isAdmin && !isOwner) {
      return res.status(403).json({
        message: 'You cannot delete this report'
      })
    }

    await report.deleteOne()

    res.json({
      success: true,
      message: 'Report deleted successfully'
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    })
  }
})

module.exports = router