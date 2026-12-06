const User = require('../models/User');

const uploadDocuments = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'No file uploaded' });

    const provider = await User.findById(req.user.id);
    provider.documentsUrl = req.file.path;
    provider.verificationStatus = 'pending';
    await provider.save();

    res.json({ message: 'Documents uploaded successfully', documentsUrl: provider.documentsUrl });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { uploadDocuments };