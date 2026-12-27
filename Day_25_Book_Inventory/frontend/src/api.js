import axios from 'axios';

const api = axios.create();
let adminToken = '';

api.interceptors.request.use((config) => {
  const method = String(config.method || 'get').toLowerCase();
  if (!['get', 'head', 'options'].includes(method)) {
    if (!adminToken) {
      adminToken = window.prompt('Enter the Book Inventory administrator token')?.trim() || '';
    }
    if (!adminToken) throw new Error('Administrator token is required');
    config.headers.Authorization = `Bearer ${adminToken}`;
  }
  return config;
});

export default api;
