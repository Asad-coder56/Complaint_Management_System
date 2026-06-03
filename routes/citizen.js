const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const roleCheck = require('../middleware/roleCheck');
const upload = require('../middleware/upload');
const citizenController = require('../controllers/citizenController');

// ✅ Public tracking route (no auth)
router.get('/track/:complaintId', citizenController.trackComplaint);

// All citizen routes below require authentication and citizen role
router.use(auth, roleCheck('citizen'));

router.get('/dashboard-stats', citizenController.getDashboardStats);
router.get('/complaints', citizenController.getMyComplaints);
router.get('/complaints/:id', citizenController.getComplaintById);
router.post('/complaints', upload.single('issueImage'), citizenController.submitComplaint);
router.post('/feedback/:complaintId', citizenController.submitFeedback);
router.put('/profile', citizenController.updateProfile); // ✅ new
router.post('/change-password', citizenController.changePassword);

module.exports = router;