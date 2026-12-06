const User = require('../models/User');
const Booking = require('../models/Booking');

const getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalBookings = await Booking.countDocuments();
    const pendingProviders = await User.find({ role: 'provider', verificationStatus: 'pending' });

    res.json({ totalUsers, totalBookings, pendingProviders });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const verifyProvider = async (req, res) => {
  try {
    const { status } = req.body; // 'approved' or 'rejected'
    const provider = await User.findById(req.params.id);

    if (!provider || provider.role !== 'provider') {
      return res.status(404).json({ message: 'Provider not found' });
    }

    provider.verificationStatus = status;
    await provider.save();

    res.json({ message: `Provider status updated to ${status}`, provider });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getDashboardStats, verifyProvider };