const express = require('express');
const { getDashboardStats, verifyProvider } = require('../controllers/adminController');
const { protect, adminOnly } = require('../middleware/authMiddleware');
const router = express.Router();

router.get('/stats', protect, adminOnly, getDashboardStats);
router.put('/verify-provider/:id', protect, adminOnly, verifyProvider);

module.exports = router;