import axios from 'axios';

const api = axios.create({
  baseURL: 'https://zomato-clone-api-5e4m.onrender.com/api',
});


const getToken = () => {

  const directToken = localStorage.getItem('token');
  if (directToken) return directToken;
  try {
    const persisted = localStorage.getItem('persist:zomato');
    if (persisted) {
      const parsed = JSON.parse(persisted);
      const auth = JSON.parse(parsed.auth);
      return auth?.token || null;
    }
  } catch {
    return null;
  }
  return null;
};

api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    const msg = err.response?.data?.message || 'Something went wrong';
    if (err.response?.status === 401) {
      localStorage.removeItem('token');
      const isAuthRequest = err.config?.url?.includes('auth/login') || err.config?.url?.includes('auth/register');
      if (!isAuthRequest && window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(new Error(msg));
  }
);

export default api;