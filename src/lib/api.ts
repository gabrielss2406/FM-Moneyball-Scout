import axios from 'axios';
import { auth } from './firebase';
import { useLanguageStore } from '@/store/languageStore';

const api = axios.create({
  baseURL: 'https://fm-moneyball-fm-moneyball-scout-api.6v8shu.easypanel.host/api/v1',
  timeout: 60000,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('firebase_id_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    const { language } = useLanguageStore.getState();
    if (language) {
      config.headers['Accept-Language'] = language;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const user = auth.currentUser;
        if (user) {
          const newToken = await user.getIdToken(true);
          localStorage.setItem('firebase_id_token', newToken);
          api.defaults.headers.common['Authorization'] = `Bearer ${newToken}`;
          originalRequest.headers['Authorization'] = `Bearer ${newToken}`;
          return api(originalRequest);
        } else {
          localStorage.removeItem('firebase_id_token');
          window.location.href = '/login';
          return Promise.reject(error);
        }
      } catch (refreshError) {
        localStorage.removeItem('firebase_id_token');
        window.location.href = '/login';
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export default api;