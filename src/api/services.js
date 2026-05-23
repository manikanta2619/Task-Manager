import http from './http';

export const authApi = {
  login: (payload) => http.post('/auth/login', payload),
};

export const userApi = {
  list: () => http.get('/users'),
  create: (payload) => http.post('/users', payload),
  remove: (id) => http.delete(`/users/${id}`),
};

export const taskApi = {
  list: () => http.get('/tasks'),
  create: (payload) => http.post('/tasks', payload),
  update: (id, payload) => http.put(`/tasks/${id}`, payload),
  remove: (id) => http.delete(`/tasks/${id}`),
};
