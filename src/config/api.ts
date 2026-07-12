import axios from 'axios';

const BASE_URL = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({
  baseURL: BASE_URL,
  headers: { Accept: 'application/json' },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Treat non-JSON responses as errors so HTML 404 pages never reach callers
api.interceptors.response.use(
  (response) => {
    const ct = response.headers['content-type'] || '';
    if (!ct.includes('application/json')) {
      return Promise.reject(new Error('Non-JSON response from API'));
    }
    return response;
  },
  (error) => Promise.reject(error)
);

export default api;


export default api