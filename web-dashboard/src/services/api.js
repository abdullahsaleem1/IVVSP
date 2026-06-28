import axios from 'axios';
import useAuthStore from '../store/authStore';

const api = axios.create({
  baseURL: 'http://localhost:5000/api',
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().accessToken;
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// 🔧 TOGGLE THIS: true = fake login (no backend needed), false = real backend
const USE_MOCK_AUTH = true;

const mockUsers = {
  'super@test.com': { name: 'Super Admin', role: 'super_admin' },
  'zone@test.com': { name: 'Zone Admin', role: 'zone_admin' },
  'officer@test.com': { name: 'Officer User', role: 'officer' },
};

export const authAPI = {
  login: async (credentials) => {
    if (USE_MOCK_AUTH) {
      const mockUser = mockUsers[credentials.email];
      if (!mockUser || credentials.password !== '123456') {
        return Promise.reject({ response: { data: { message: 'Invalid email or password' } } });
      }
      return {
        data: {
          data: {
            user: mockUser,
            accessToken: 'fake-access-token',
            refreshToken: 'fake-refresh-token',
          },
        },
      };
    }
    return api.post('/auth/login', credentials);
  },
  register: (data) => api.post('/auth/register', data),
  logout: (refreshToken) => {
    if (USE_MOCK_AUTH) return Promise.resolve({ data: { success: true } });
    return api.post('/auth/logout', { refreshToken });
  },
};

export default api;