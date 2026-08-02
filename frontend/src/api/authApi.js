import api from './axiosInstance';

export const registerRequest = (name, email, password) =>
  api.post('/auth/register', { name, email, password });

export const loginRequest = (email, password) =>
  api.post('/auth/login', { email, password });

export const getProfileRequest = () => api.get('/auth/profile');
