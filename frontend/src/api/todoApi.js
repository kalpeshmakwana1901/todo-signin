import api from './axiosInstance';

export const getTodos = async (params = {}) => {
  const { data } = await api.get('/todos', { params });
  return data;
};

export const createTodo = async (todoData) => {
  const { data } = await api.post('/todos', todoData);
  return data;
};

export const updateTodo = async (id, updates) => {
  const { data } = await api.put(`/todos/${id}`, updates);
  return data;
};

export const toggleTodo = async (id) => {
  const { data } = await api.patch(`/todos/${id}/toggle`);
  return data;
};

export const deleteTodo = async (id) => {
  const { data } = await api.delete(`/todos/${id}`);
  return data;
};
