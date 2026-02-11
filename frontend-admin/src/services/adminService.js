import apiClient from './apiClient';

export const adminLogin = async (payload) => {
  const { data } = await apiClient.post('/admin/login', payload);
  return data;
};

export const fetchOrders = async (params) => {
  const { data } = await apiClient.get('/admin/orders', { params });
  return data;
};

export const fetchOrderDetail = async (orderId) => {
  const { data } = await apiClient.get(`/admin/orders/${orderId}`);
  return data;
};

export const updateOrderStatus = async (orderId, status) => {
  const { data } = await apiClient.patch(`/admin/orders/${orderId}/status`, { status });
  return data;
};

export const fetchProducts = async (params) => {
  const { data } = await apiClient.get('/admin/products', { params });
  return data;
};

export const updateProduct = async (productId, payload) => {
  const { data } = await apiClient.patch(`/admin/products/${productId}`, payload);
  return data;
};

export const fetchSalesSummary = async (params) => {
  const { data } = await apiClient.get('/reports/sales-summary', { params });
  return data;
};
