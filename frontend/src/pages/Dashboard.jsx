import { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useTodos } from '../hooks/useTodos';
import Navbar from '../components/Navbar';
import TodoForm from '../components/TodoForm';
import TodoItem from '../components/TodoItem';

const FILTERS = [
  { label: 'All', value: 'all' },
  { label: 'Active', value: 'active' },
  { label: 'Completed', value: 'completed' },
];

const getGreeting = () => {
  const h = new Date().getHours();
  if (h < 12) return 'morning';
  if (h < 17) return 'afternoon';
  return 'evening';
};

const Dashboard = () => {
  const { user } = useAuth();
  const { todos, loading, error, addTodo, toggleTodo, updateTodo, deleteTodo, completedCount, pendingCount } =
    useTodos();
  const [filter, setFilter] = useState('all');

  const filteredTodos = todos.filter((t) => {
    if (filter === 'active') return !t.completed;
    if (filter === 'completed') return t.completed;
    return true;
  });

  const progress = todos.length > 0 ? Math.round((completedCount / todos.length) * 100) : 0;
  const firstName = user?.name?.split(' ')[0] || 'there';

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Good {getGreeting()}, {firstName}!
          </h1>
          <p className="text-gray-400 text-sm mt-0.5">
            {pendingCount === 0 && todos.length > 0
              ? "You're all caught up — great work!"
              : pendingCount === 0
              ? 'Add your first task to get started.'
              : `You have ${pendingCount} pending task${pendingCount !== 1 ? 's' : ''} today.`}
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3">
          <StatCard label="Total" value={todos.length} colorClass="text-gray-700 bg-white border-gray-200" />
          <StatCard label="Pending" value={pendingCount} colorClass="text-amber-700 bg-amber-50 border-amber-200" />
          <StatCard label="Completed" value={completedCount} colorClass="text-emerald-700 bg-emerald-50 border-emerald-200" />
        </div>

        {/* Progress */}
        {todos.length > 0 && (
          <div className="bg-white rounded-xl border border-gray-200 px-5 py-4 shadow-sm">
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-sm font-semibold text-gray-700">Overall progress</span>
              <span className="text-sm font-bold text-indigo-600">{progress}%</span>
            </div>
            <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full transition-all duration-700 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}

        {/* Add task */}
        <TodoForm onAdd={addTodo} />

        {/* Filter tabs */}
        <div className="flex gap-1 bg-white rounded-xl border border-gray-200 p-1 shadow-sm">
          {FILTERS.map((f) => (
            <button
              key={f.value}
              onClick={() => setFilter(f.value)}
              className={`flex-1 text-sm font-medium py-1.5 rounded-lg transition-all duration-150 ${
                filter === f.value
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
              }`}
            >
              {f.label}
              {f.value === 'active' && pendingCount > 0 && (
                <span className={`ml-1.5 text-xs px-1.5 py-0.5 rounded-full font-semibold ${
                  filter === 'active' ? 'bg-white/20 text-white' : 'bg-amber-100 text-amber-600'
                }`}>
                  {pendingCount}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Todo list */}
        {loading ? (
          <div className="flex justify-center py-16">
            <div className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : error ? (
          <div className="text-center py-12">
            <p className="text-red-500 text-sm font-medium">{error}</p>
          </div>
        ) : filteredTodos.length === 0 ? (
          <EmptyState filter={filter} />
        ) : (
          <div className="space-y-2">
            {filteredTodos.map((todo) => (
              <TodoItem
                key={todo._id}
                todo={todo}
                onToggle={toggleTodo}
                onDelete={deleteTodo}
                onUpdate={updateTodo}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

const StatCard = ({ label, value, colorClass }) => (
  <div className={`rounded-xl border p-4 text-center shadow-sm ${colorClass}`}>
    <div className="text-3xl font-bold tabular-nums">{value}</div>
    <div className="text-xs font-semibold mt-1 opacity-60 uppercase tracking-wide">{label}</div>
  </div>
);

const EmptyState = ({ filter }) => (
  <div className="text-center py-16">
    <div className="w-16 h-16 bg-indigo-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
      <svg className="w-8 h-8 text-indigo-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
      </svg>
    </div>
    <p className="text-gray-500 font-semibold text-sm">
      {filter === 'completed' ? 'No completed tasks yet' : filter === 'active' ? 'No active tasks' : 'No tasks yet'}
    </p>
    <p className="text-gray-400 text-xs mt-1">
      {filter === 'all' ? 'Add your first task above to get started' : 'Switch to All to see everything'}
    </p>
  </div>
);

export default Dashboard;
