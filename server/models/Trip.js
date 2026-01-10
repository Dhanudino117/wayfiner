import mongoose from 'mongoose';

const TripSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  destination: { type: String, required: true },
  startDate: { type: String, required: true },
  endDate: { type: String, required: true },
  plan: { type: Object, required: true }, // Stores the entire JSON plan from Gemini
}, { timestamps: true });

export default mongoose.model('Trip', TripSchema);
