import axios from 'axios';

const mlBase = process.env.ML_SERVICE_URL || 'http://127.0.0.1:8000';

export async function callMlService(payload) {
  const res = await axios.post(`${mlBase}/predict`, payload, { timeout: 5000 });
  return res.data;
}





