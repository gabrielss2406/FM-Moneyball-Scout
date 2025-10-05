import axios from 'axios';

const api = axios.create({
  baseURL: 'https://fm-moneyball-fm-moneyball-scout-api.6v8shu.easypanel.host/api/v1',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;