import api from './axiosInstance';

const BASE = '/api/v1/products';

export const getProducts = (search) =>
  api.get(BASE, { params: search ? { search } : {} });

export const getProduct = (id) => api.get(`${BASE}/${id}`);

export const createProduct = (payload) => api.post(BASE, payload);

export const updateProduct = (id, payload) => api.put(`${BASE}/${id}`, payload);

export const deleteProduct = (id) => api.delete(`${BASE}/${id}`);
