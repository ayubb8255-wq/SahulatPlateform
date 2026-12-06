const Booking = require('../models/Booking');
const User = require('../models/User');

const createBooking = async (req, res) => {
  try {
    const { serviceName, amount } = req.body;
    const customer = await User.findById(req.user.id);

    if (customer.walletBalance < amount) {
      return res.status(400).json({ message: 'Insufficient wallet balance' });
    }

    customer.walletBalance -= amount;
    await customer.save();

    const trackingId = 'SH-' + Math.floor(100000 + Math.random() * 900000);

    const booking = await Booking.create({
      customer: req.user.id,
      serviceName,
      amount,
      trackingId,
    });

    // Notify via Socket.io if io instance is attached to app
    const io = req.app.get('io');
    if (io) io.emit('newBooking', booking);

    res.status(201).json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getBookings = async (req, res) => {
  try {
    let filter = {};
    if (req.user.role === 'customer') filter.customer = req.user.id;
    if (req.user.role === 'provider') filter.provider = { $in: [null, req.user.id] };

    const bookings = await Booking.find(filter).populate('customer', 'name email');
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const booking = await Booking.findById(req.params.id);

    if (!booking) return res.status(404).json({ message: 'Booking not found' });

    booking.status = status;
    if (req.user.role === 'provider') booking.provider = req.user.id;
    await booking.save();

    res.json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createBooking, getBookings, updateBookingStatus };