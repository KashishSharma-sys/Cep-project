const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { protect, authorize } = require('../middleware/auth');

// @route GET /api/donors/profile
router.get('/profile', protect, authorize('donor'), async (req, res) => {
  try {
    const donor = await User.findById(req.user._id).select('-password');
    res.json(donor);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route PUT /api/donors/profile
router.put('/profile', protect, authorize('donor'), async (req, res) => {
  try {
    const { lastDonationDate, status, phone, city } = req.body;
    const donor = await User.findById(req.user._id);

    if (lastDonationDate !== undefined) {
      donor.lastDonationDate = lastDonationDate ? new Date(lastDonationDate) : null;
      donor.status = donor.calculateStatus();
    }

    // Allow manual override if not setting a date
    if (status && !lastDonationDate) {
      donor.status = status;
    }

    if (phone) donor.phone = phone;
    if (city) donor.city = city;

    await donor.save();

    const updated = await User.findById(donor._id).select('-password');
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route GET /api/donors/search
router.get('/search', async (req, res) => {
  try {
    const { bloodGroup, city } = req.query;

    if (!bloodGroup || !city) {
      return res.status(400).json({ message: 'Please provide bloodGroup and city' });
    }

    const donors = await User.find({
      role: 'donor',
      bloodGroup,
      city: { $regex: new RegExp(city, 'i') },
      status: 'available',
    }).select('name phone bloodGroup city status');

    if (donors.length > 0) {
      return res.json({ type: 'donors', results: donors });
    }

    // Fallback: search blood banks
    const bloodBanks = await User.find({
      role: 'bloodBank',
      city: { $regex: new RegExp(city, 'i') },
      [`bloodStock.${bloodGroup}`]: { $gt: 0 },
    }).select(`name phone city bloodStock`);

    const mapped = bloodBanks.map((bb) => ({
      _id: bb._id,
      name: bb.name,
      phone: bb.phone,
      city: bb.city,
      availableUnits: bb.bloodStock[bloodGroup] || 0,
    }));

    return res.json({ type: 'bloodBanks', results: mapped });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
