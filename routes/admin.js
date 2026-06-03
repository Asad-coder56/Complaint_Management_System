const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const roleCheck = require('../middleware/roleCheck');
const adminController = require('../controllers/adminController');

router.use(auth, roleCheck('admin'));

// Dashboard
router.get('/dashboard', adminController.getDashboard);

// Complaints
router.get('/complaints', adminController.getAllComplaints);
router.get('/complaints/:id', adminController.getComplaintById);
router.patch('/complaints/:id', adminController.updateComplaint);
router.delete('/complaints/:id', adminController.deleteComplaint);
router.post('/complaints', adminController.addComplaint); // ✅ new
router.post('/duplicates/merge', adminController.mergeDuplicates);   // ✅ NEW
router.post('/duplicates/ignore', adminController.ignoreDuplicates); 
// Users
router.get('/users', adminController.getAllUsers);
router.post('/users', adminController.createUser);
router.patch('/users/:id', adminController.updateUser);
router.delete('/users/:id', adminController.deleteUser);

// Departments
router.get('/departments', adminController.getAllDepartments);
router.post('/departments', adminController.createDepartment);
router.patch('/departments/:id', adminController.updateDepartment);
router.delete('/departments/:id', adminController.deleteDepartment);

// Reports & Analytics
router.get('/reports', adminController.getReports);
router.get('/hotspots', adminController.getHotspots);
router.get('/duplicates', adminController.getDuplicates);

// Feedback
router.get('/feedback', adminController.getAllFeedback);

module.exports = router;