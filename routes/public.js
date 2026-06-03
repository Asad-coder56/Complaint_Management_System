const express = require('express');
const router = express.Router();
const publicController = require('../controllers/publicController');

// Public routes (no authentication required)
router.get('/stats', publicController.getPublicStats);
router.get('/departments', publicController.getPublicDepartments);

module.exports = router;
