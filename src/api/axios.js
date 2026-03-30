import axios from 'axios';

// Gamitin ang IP address para mas match sa Django dev server mo
const BASE_URL = 'http://127.0.0.1:8000/api/';

const api = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' }
});

const getAccess = () => localStorage.getItem('access');
const getRefresh = () => localStorage.getItem('refresh');
const setTokens = ({ access, refresh }) => {
  if (access) localStorage.setItem('access', access);
  if (refresh) localStorage.setItem('refresh', refresh);
};

api.interceptors.request.use(config => {
  const token = getAccess();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

let isRefreshing = false;
let failedQueue = [];

const processQueue = (error, token = null) => {
  failedQueue.forEach(prom => {
    if (error) prom.reject(error);
    else prom.resolve(token);
  });
  failedQueue = [];
};

api.interceptors.response.use(
  response => response,
  async error => {
    const originalRequest = error.config;
    
    if (error.response && error.response.status === 401 && !originalRequest._retry) {
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        }).then(token => {
          originalRequest.headers.Authorization = 'Bearer ' + token;
          return api(originalRequest);
        }).catch(err => Promise.reject(err));
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        const refresh = getRefresh();
        // Gumamit ng normal axios dito (hindi yung 'api' instance) 
        // para maiwasan ang infinite loop kung expired din ang refresh token
        const { data } = await axios.post(`${BASE_URL}auth/refresh/`, { refresh });
        
        const newAccess = data.access;
        setTokens({ access: newAccess });
        
        api.defaults.headers.common['Authorization'] = 'Bearer ' + newAccess;
        processQueue(null, newAccess);
        
        return api(originalRequest);
      } catch (err) {
        processQueue(err, null);
        // Opsyonal: I-clear ang storage at i-redirect sa login
        // localStorage.clear();
        // window.location.href = '/login';
        return Promise.reject(err);
      } finally {
        isRefreshing = false;
      }
    }
    return Promise.reject(error);
  }
);

export default api;