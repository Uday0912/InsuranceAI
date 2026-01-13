import mongoose from 'mongoose';

const customerSchema = new mongoose.Schema(
  {
    name: String,
    email: String,
    phone: String,
    policyType: String,
    age: Number,
    job: String,
    marital: String,
    education_qual: String,
    call_type: String,
    day: Number,
    mon: String,
    dur: Number,
    num_calls: Number,
    prev_outcome: String
  },
  { timestamps: true }
);

export const Customer = mongoose.model('Customer', customerSchema);





