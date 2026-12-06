const express = require('express');
const { uploadDocuments } = require('../controllers/providerController');
const { protect } = require('../middleware/authMiddleware');
const { upload } = require('../config/cloudinary');
const router = express.Router();

router.post('/upload-docs', protect, upload.single('document'), uploadDocuments);

module.exports = router;