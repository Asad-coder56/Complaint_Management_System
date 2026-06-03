const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const roleCheck = require('../middleware/roleCheck');
const upload = require('../middleware/upload');
const staffController = require('../controllers/staffController');

router.use(auth, roleCheck('staff'));

router.get('/dashboard', staffController.getStaffDashboard);
router.get('/complaints', staffController.getDepartmentComplaints);
router.get('/complaints/:id', staffController.getComplaintById);
router.get('/complaints/:id/suggest', staffController.getAISuggestion);
router.patch('/complaints/:id', staffController.updateComplaint);
router.post('/complaints/:id/comments', staffController.addComment);
router.post('/complaints/:id/escalate', staffController.escalateComplaint);
router.post('/complaints/:id/accept', staffController.acceptComplaint);
router.post('/complaints/:id/reject', staffController.rejectComplaint);
router.post('/complaints/:id/resolve', upload.single('resolutionImage'), staffController.resolveComplaint);
router.post('/complaints/:id/internal-notes', staffController.addInternalNote);
router.get('/profile', staffController.getProfile);
router.put('/profile', staffController.updateProfile);
router.post('/change-password', staffController.changePassword);
router.put('/preferences', staffController.updatePreferences);

module.exports = router;