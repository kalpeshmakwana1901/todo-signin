import axios from 'axios';
import api from './axiosInstance';

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const register = async (data) => {
  const { data: res } = await api.post('/auth/register', data);
  return res;
};

export const login = async (credentials) => {
  const { data: res } = await api.post('/auth/login', credentials);
  return res;
};

export const logout = async () => {
  const { data: res } = await api.post('/auth/logout');
  return res;
};

// Plain axios — bypasses interceptors to avoid refresh loops on app load
export const refresh = async () => {
  const { data: res } = await axios.post(
    `${BASE_URL}/auth/refresh`,
    {},
    { withCredentials: true }
  );
  return res;
};

export const getMe = async () => {
  const { data: res } = await api.get('/auth/me');
  return res;
};
