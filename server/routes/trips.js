import express from 'express';
import Trip from '../models/Trip.js';
import jwt from 'jsonwebtoken';

const router = express.Router();

// Middleware to check token
const verifyToken = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Unauthorized' });

  jwt.verify(token, process.env.JWT_SECRET || 'fallback_dev_secret', (err, decoded) => {
    if (err) return res.status(403).json({ error: 'Invalid token' });
    req.userId = decoded.id;
    next();
  });
};

// Create Trip
router.post('/', verifyToken, async (req, res) => {
  try {
    const { destination, startDate, endDate, plan } = req.body;
    const trip = await Trip.create({
      userId: req.userId,
      destination,
      startDate,
      endDate,
      plan
    });
    res.status(201).json(trip);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get User's Trips
router.get('/', verifyToken, async (req, res) => {
  try {
    const trips = await Trip.find({ userId: req.userId }).sort({ createdAt: -1 });
    res.json(trips);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get Single Trip
router.get('/:id', verifyToken, async (req, res) => {
  try {
    const trip = await Trip.findOne({ _id: req.params.id, userId: req.userId });
    if (!trip) return res.status(404).json({ error: 'Trip not found' });
    res.json(trip);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
