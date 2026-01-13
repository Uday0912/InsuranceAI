import mongoose from 'mongoose';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { Customer } from '../models/Customer.js';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function seedCustomers() {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/insureai');
    console.log('Connected to MongoDB');

    // Clear existing customers
    await Customer.deleteMany({});
    console.log('Cleared existing customers');

    // Read CSV file
    const csvPath = path.join(__dirname, '../../dataset/train.csv');
    const csvContent = fs.readFileSync(csvPath, 'utf-8');
    const lines = csvContent.split('\n').filter(line => line.trim());

    // Skip header
    const dataLines = lines.slice(1);

    const customers = [];
    let count = 0;
    const maxCustomers = 1000; // Limit to first 1000 for performance

    for (const line of dataLines) {
      if (count >= maxCustomers) break;

      const values = line.split(',');
      if (values.length < 11) continue;

      const [age, job, marital, education_qual, call_type, day, mon, dur, num_calls, prev_outcome, yes_no] = values;

      // Generate name and email from data
      const name = `${job || 'Customer'} ${count + 1}`;
      const email = `customer${count + 1}@example.com`;

      customers.push({
        name,
        email,
        age: parseInt(age) || 30,
        job: job || 'unknown',
        marital: marital || 'unknown',
        education_qual: education_qual || 'unknown',
        call_type: call_type || 'unknown',
        day: parseInt(day) || 1,
        mon: mon || 'jan',
        dur: parseInt(dur) || 0,
        num_calls: parseInt(num_calls) || 1,
        prev_outcome: prev_outcome || 'unknown',
        policyType: yes_no === 'yes' ? 'life' : 'health'
      });

      count++;
    }

    // Insert in batches
    const batchSize = 100;
    for (let i = 0; i < customers.length; i += batchSize) {
      const batch = customers.slice(i, i + batchSize);
      await Customer.insertMany(batch);
      console.log(`Inserted batch ${Math.floor(i / batchSize) + 1} (${batch.length} customers)`);
    }

    console.log(`✅ Successfully seeded ${customers.length} customers`);
    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('Error seeding customers:', error);
    process.exit(1);
  }
}

seedCustomers();





