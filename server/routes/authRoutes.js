const express = require('express')
const router = express.Router()
const jwt = require('jsonwebtoken')
const User = require('../models/user');
const bcrypt  = require('bcryptjs')
// REGISTER
router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body

    if (!name || !email || !password) {
      return res.status(400).json({
        message: 'All fields are required'
      })
    }

    if (password.length < 6) {
      return res.status(400).json({
        message: 'Password must contain at least 6 characters'
      })
    }

    const existingUser = await User.findOne({ email })

    if (existingUser) {
      return res.status(400).json({
        message: 'Email already registered'
      })
    }

    const user = new User({
      name,
      email,
      password
    })

    await user.save()

    res.status(201).json({
      message: 'Registration successful'
    })

  } catch (error) {
    res.status(500).json({
      message: error.message
    })
  }
})

// LOGIN
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({
      email: email.trim().toLowerCase()
    });

    if (!user) {
      return res.status(401).json({
        message: 'Invalid email or password'
      });
    }

    const isMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!isMatch) {
      return res.status(401).json({
        message: 'Invalid email or password'
      });
    }

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    return res.status(200).json({
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});
// RESET ADMIN PASSWORD
router.post('/reset-admin-password', async (req, res) => {
  try {
    const admin = await User.findOne({
      email: 'admin@gmail.com',
      role: 'admin'
    });

    if (!admin) {
      return res.status(404).json({
        message: 'Admin not found'
      });
    }

    admin.password = 'Admin@12345';
    await admin.save();

    res.json({
      message: 'Admin password updated successfully'
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});
// TEST ROUTE
router.get('/test', (req, res) => {
  res.send('Auth Route Working');
});

// Create Admin Account
router.post('/create-admin', async (req, res) => {
  try {
    const { name, email, password, secretKey } = req.body

    if (secretKey !== process.env.ADMIN_SECRET) {
      return res.status(403).json({
        message: 'Invalid admin secret key'
      })
    }

    const existingUser = await User.findOne({ email })

    if (existingUser) {
      return res.status(400).json({
        message: 'Email already registered'
      })
    }

    const admin = new User({
      name,
      email,
      password,
      role: 'admin'
    })

    await admin.save()

    res.status(201).json({
      message: 'Admin created successfully'
    })
  } catch (error) {
    res.status(500).json({
      message: error.message
    })
  }
})

module.exports = router;