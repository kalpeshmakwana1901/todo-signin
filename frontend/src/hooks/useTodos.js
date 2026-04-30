import { useCallback, useEffect, useState } from 'react';
import * as todoApi from '../api/todoApi';

export const useTodos = () => {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchTodos = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const { todos } = await todoApi.getTodos();
      setTodos(todos);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load todos');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  const addTodo = async (data) => {
    const { todo } = await todoApi.createTodo(data);
    setTodos((prev) => [todo, ...prev]);
    return todo;
  };

  const toggleTodo = async (id) => {
    const { todo } = await todoApi.toggleTodo(id);
    setTodos((prev) => prev.map((t) => (t._id === id ? todo : t)));
    return todo;
  };

  const updateTodo = async (id, updates) => {
    const { todo } = await todoApi.updateTodo(id, updates);
    setTodos((prev) => prev.map((t) => (t._id === id ? todo : t)));
    return todo;
  };

  const deleteTodo = async (id) => {
    await todoApi.deleteTodo(id);
    setTodos((prev) => prev.filter((t) => t._id !== id));
  };

  const completedCount = todos.filter((t) => t.completed).length;
  const pendingCount = todos.filter((t) => !t.completed).length;

  return {
    todos,
    loading,
    error,
    fetchTodos,
    addTodo,
    toggleTodo,
    updateTodo,
    deleteTodo,
    completedCount,
    pendingCount,
  };
};
