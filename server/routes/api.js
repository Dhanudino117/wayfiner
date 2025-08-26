const express = require('express');
const { planTrip } = require('../services/openService.js');
const router = express.Router();

router.post('/trip', async (req, res) => {
  const { destination, duration, budget, preferences } = req.body;

  if (!destination || !duration) {
    return res.status(400).json({ error: 'Destination and duration are required.' });
  }

  try {
    const itinerary = await planTrip(destination, duration, budget, preferences);
    res.json({ itinerary });
  } catch (error) {
    console.error('Error planning trip:', error);
    res.status(500).json({ error: 'Failed to generate itinerary. Please try again.' });
  }
});

module.exports = router;