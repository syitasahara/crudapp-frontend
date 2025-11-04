const API_BASE_URL = 'http://localhost:3000';

export const API_ENDPOINTS = {
  // Auth
  REGISTER: `${API_BASE_URL}/user/register`,
  LOGIN: `${API_BASE_URL}/user/login`,

  // Products
  PRODUCTS: `${API_BASE_URL}/products`,
  PRODUCT_DETAIL: (id) => `${API_BASE_URL}/products/${id}`,
  CREATE_PRODUCT: `${API_BASE_URL}/products`,
  UPDATE_PRODUCT: (id) => `${API_BASE_URL}/products/${id}`,
  DELETE_PRODUCT: (id) => `${API_BASE_URL}/products/${id}`,
};

export const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    ...(token && { 'Authorization': `Bearer ${token}` }),
  };
};
