import axiosInstance from './axiosInstance.js';

export const predictionApi = {
  predict: (customerData) => axiosInstance.post('/predictions', customerData),
  getHistory: () => axiosInstance.get('/predictions'),
  getById: (id) => axiosInstance.get(`/predictions/by-id/${id}`)
};





