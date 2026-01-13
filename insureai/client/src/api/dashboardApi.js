import axiosInstance from './axiosInstance.js';

export const dashboardApi = {
  getStats: () => axiosInstance.get('/dashboard/stats'),
  getTrends: () => axiosInstance.get('/dashboard/trends'),
  getTopCustomers: () => axiosInstance.get('/dashboard/top-customers')
};





