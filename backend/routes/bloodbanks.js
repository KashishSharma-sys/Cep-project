const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { protect, authorize } = require('../middleware/auth');

// @route GET /api/bloodbanks/profile
router.get('/profile', protect, authorize('bloodBank'), async (req, res) => {
  try {
    const bank = await User.findById(req.user._id).select('-password');
    res.json(bank);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route PUT /api/bloodbanks/stock
router.put('/stock', protect, authorize('bloodBank'), async (req, res) => {
  try {
    const { bloodStock } = req.body;
    if (!bloodStock) {
      return res.status(400).json({ message: 'bloodStock is required' });
    }

    const validGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
    const updateObj = {};
    for (const group of validGroups) {
      if (bloodStock[group] !== undefined) {
        updateObj[`bloodStock.${group}`] = Math.max(0, parseInt(bloodStock[group]) || 0);
      }
    }

    const bank = await User.findByIdAndUpdate(
      req.user._id,
      { $set: updateObj },
      { new: true }
    ).select('-password');

    res.json(bank);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route GET /api/bloodbanks/all
router.get('/all', async (req, res) => {
  try {
    const banks = await User.find({ role: 'bloodBank' }).select('-password');
    res.json(banks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
