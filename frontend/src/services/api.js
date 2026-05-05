import axios from 'axios'
const api = axios.create({ baseURL: 'http://localhost:8080/api' });
export const shopService = {
  request: (data) => api.post('/shops/request', data),
  getPending: () => api.get('/shops/pending'),
  updateStatus: (id, status) => api.put(`/shops/${id}/status?status=${status}`),
  getApproved: () => api.get('/shops/approved'),
  getByOwner: (ownerId) => api.get(`/shops/owner/${ownerId}`),
  update: (id, data) => api.put(`/shops/${id}`, data),
  delete: (id) => api.delete(`/shops/${id}`),
};
export const productService = {
  add: (data) => api.post('/products', data),
  getByShop: (id) => api.get(`/products/shop/${id}`),
  delete: (id) => api.delete(`/products/${id}`),
  update: (id, data) => api.put(`/products/${id}`, data),
};
export const employeeService = {
  add: (data) => api.post('/employees', data),
  getByShop: (id) => api.get(`/employees/shop/${id}`),
  delete: (id) => api.delete(`/employees/${id}`),
  update: (id, data) => api.put(`/employees/${id}`, data),
};
export const customerService = {
  add: (data) => api.post('/shop-customers', data),
  getByShop: (id) => api.get(`/shop-customers/shop/${id}`),
  delete: (id) => api.delete(`/shop-customers/${id}`),
};
