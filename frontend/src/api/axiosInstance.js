import axios from 'axios';
import { API_URL } from '../config';

const api = axios.create({
  baseURL: API_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor - Menambahkan token JWT secara otomatis ke setiap request
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('accessToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    console.log(`📤 Request: ${config.method?.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    console.error('❌ Request Error:', error);
    return Promise.reject(error);
  },
);

// Response Interceptor - Logging & auto-handle token expired/invalid (401)
api.interceptors.response.use(
  (response) => {
    console.log(`📥 Response: ${response.status} ${response.config.url}`);
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      console.error('❌ Unauthorized! Token tidak valid atau sudah kedaluwarsa.');
      // Jangan redirect kalau memang sedang di halaman login/register
      const isAuthRoute =
        window.location.pathname === '/login' ||
        window.location.pathname === '/register';
      localStorage.removeItem('accessToken');
      if (!isAuthRoute) {
        window.location.href = '/login';
      }
    } else if (error.response) {
      console.error(`❌ Server Error: ${error.response.status}`, error.response.data);
    } else if (error.request) {
      console.error('❌ No Response from Server:', error.request);
    } else {
      console.error('❌ Request Setup Error:', error.message);
    }
    return Promise.reject(error);
  },
);

export default api;
