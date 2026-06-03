const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');

// Load env vars
dotenv.config({ path: './.env' });

const User = require('./models/User');
const Department = require('./models/Department');
const Complaint = require('./models/Complaint');

mongoose.connect(process.env.MONGODB_URI).then(async () => {
    console.log('MongoDB Connected...');

    try {
        console.log('Clearing database...');
        // Delete all complaints
        await Complaint.deleteMany({});
        console.log('Complaints cleared');

        // Delete all departments
        await Department.deleteMany({});
        console.log('Departments cleared');

        // Delete all users except admin
        await User.deleteMany({ role: { $ne: 'admin' } });
        console.log('All non-admin users cleared');

        console.log('\nSeeding new data...');

        // Create Health Department
        const healthDept = await Department.create({
            name: 'Health Department',
            description: 'Handles all health and medical related issues',
            category: 'Health',
            active: true
        });
        console.log(`Created Department: ${healthDept.name}`);

        const staffUser = await User.create({
            name: 'Health Staff',
            email: 'staff@health.com',
            password: 'staff123',
            role: 'staff',
            phone: '03001234567',
            address: 'Health Dept HQ',
            department: healthDept._id,
            designation: 'Department Head'
        });
        console.log(`Created Staff User: ${staffUser.email} / staff123`);

        // Assign head to department
        healthDept.head = staffUser._id;
        await healthDept.save();

        console.log('\nDatabase reset and seed complete!');
        process.exit(0);
    } catch (err) {
        console.error('Error:', err);
        process.exit(1);
    }
}).catch(err => {
    console.error("MongoDB connection error:", err);
    process.exit(1);
});
