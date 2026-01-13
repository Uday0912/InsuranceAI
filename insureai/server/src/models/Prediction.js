import mongoose from 'mongoose';

const predictionSchema = new mongoose.Schema(
  {
    customer: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer' },
    probability: Number,
    priority: String,
    explanations: Object,
    rawPayload: Object
  },
  { timestamps: true }
);

export const Prediction = mongoose.model('Prediction', predictionSchema);





