import axios from 'axios';

const api = axios.create({
  baseURL: 'https://fm-moneyball-fm-moneyball-scout-api.6v8shu.easypanel.host/api/v1',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  try {
    const token = localStorage.getItem('firebaseIdToken');
    if (token) {
      config.headers = {
        ...(config.headers || {}),
        Authorization: `Bearer ${token}`,
      } as typeof config.headers;
    }
  } catch (e) {
  }

  return config;
});

export default api;