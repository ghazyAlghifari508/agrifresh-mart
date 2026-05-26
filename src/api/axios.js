import axios from 'axios';

// Create axios instance
const api = axios.create({
  baseURL: '/api/v1',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add a request interceptor to inject JWT token
api.interceptors.request.use(
  (config) => {
    // We will get token from localStorage (managed by Redux later)
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Add a response interceptor to handle global errors (like 401 Unauthorized)
api.interceptors.response.use(
  (response) => {
    return response.data; // Return the 'data' part directly if backend uses standard response wrapper
  },
  (error) => {
    // Token expired or not valid
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('token');
      // Redirect to login could be handled here or at the UI layer
    }
    return Promise.reject(error);
  }
);

export default api;
