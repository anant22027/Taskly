import axios from 'axios';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:8000';

const api = axios.create({ baseURL: API_BASE });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/';
    }
    return Promise.reject(err);
  }
);

export interface User {
  id: number;
  username: string;
  email: string;
  created_at: string;
}

export interface Task {
  id: number;
  title: string;
  description?: string;
  stage: 'todo' | 'in_progress' | 'done';
  priority: 'low' | 'medium' | 'high';
  created_at: string;
  updated_at: string;
  owner_id: number;
}

export const authApi = {
  register: async (username: string, email: string, password: string) => {
    const { data } = await api.post('/auth/register', { username, email, password });
    return data;
  },
  login: async (username: string, password: string) => {
    const form = new URLSearchParams();
    form.append('username', username);
    form.append('password', password);
    const { data } = await api.post('/auth/login', form, {
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    });
    return data;
  },
  me: async () => {
    const { data } = await api.get('/auth/me');
    return data as User;
  },
};

export const taskApi = {
  list: async (stage?: string) => {
    const { data } = await api.get('/tasks', { params: stage ? { stage } : {} });
    return data as Task[];
  },
  create: async (payload: { title: string; description?: string; stage?: string; priority?: string }) => {
    const { data } = await api.post('/tasks', payload);
    return data as Task;
  },
  update: async (id: number, payload: Partial<Task>) => {
    const { data } = await api.patch(`/tasks/${id}`, payload);
    return data as Task;
  },
  delete: async (id: number) => {
    await api.delete(`/tasks/${id}`);
  },
};
