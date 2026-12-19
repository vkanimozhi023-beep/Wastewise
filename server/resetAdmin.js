require('dotenv').config({
  path: './config/.env'
});

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/user');

async function resetAdmin() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const hashedPassword = await bcrypt.hash('Admin@12345', 10);

    const admin = await User.findOneAndUpdate(
      { email: 'admin@gmail.com', role: 'admin' },
      { password: hashedPassword },
      { new: true }
    );

    if (!admin) {
      console.log('Admin account not found');
    } else {
      console.log('Admin password updated successfully');
    }
  } catch (error) {
    console.log(error.message);
  } finally {
    await mongoose.disconnect();
  }
}

resetAdmin();