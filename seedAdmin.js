const mongoose = require('mongoose');
require('dotenv').config();
const User = require('./models/User');

const seedAdmin = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/scms');
    console.log('Connected to MongoDB');

    // Check if admin already exists
    let admin = await User.findOne({ email: 'admin@example.com' });
    
    if (admin) {
      console.log('Admin user already exists with email: admin@example.com');
      // Update password just in case it was changed
      admin.password = 'admin123';
      admin.role = 'admin';
      await admin.save();
      console.log('Admin password updated to admin123');
    } else {
      // Create new admin user
      admin = new User({
        name: 'System Admin',
        email: 'admin@example.com',
        password: 'admin123', // Will be hashed by the pre-save hook in User model
        phone: '0000000000',
        role: 'admin',
        status: 'active'
      });
      await admin.save();
      console.log('New admin user created successfully!');
    }
    
    console.log('You can now log in with:');
    console.log('Email: admin@example.com');
    console.log('Password: admin123');

  } catch (error) {
    console.error('Error seeding admin user:', error);
  } finally {
    await mongoose.connection.close();
    console.log('Database connection closed');
  }
};

seedAdmin();
