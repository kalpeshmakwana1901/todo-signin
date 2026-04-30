import { useRef, useState } from 'react';

const TodoForm = ({ onAdd }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [expanded, setExpanded] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const titleRef = useRef(null);

  const reset = () => {
    setTitle('');
    setDescription('');
    setExpanded(false);
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Title is required');
      return;
    }
    setLoading(true);
    setError('');
    try {
      await onAdd({ title: title.trim(), description: description.trim() });
      reset();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add task');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm hover:shadow-md transition-shadow duration-200"
    >
      <div className="flex gap-3 items-center">
        <div className="w-5 h-5 rounded-full border-2 border-dashed border-indigo-300 flex-shrink-0" />
        <input
          ref={titleRef}
          type="text"
          value={title}
          onChange={(e) => { setTitle(e.target.value); setError(''); }}
          onFocus={() => setExpanded(true)}
          placeholder="Add a new task..."
          className="flex-1 text-sm text-gray-800 placeholder-gray-400 focus:outline-none bg-transparent"
        />
        {title.trim() && (
          <button
            type="submit"
            disabled={loading}
            className="flex-shrink-0 bg-indigo-600 text-white text-xs font-semibold px-3.5 py-1.5 rounded-lg hover:bg-indigo-700 active:scale-95 transition-all disabled:opacity-50"
          >
            {loading ? 'Adding…' : 'Add task'}
          </button>
        )}
      </div>

      {expanded && (
        <div className="mt-3 ml-8 space-y-2 animate-in slide-in-from-top-1 duration-150">
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Add a description (optional)"
            className="w-full text-xs text-gray-500 placeholder-gray-400 focus:outline-none border-b border-gray-100 pb-1.5 bg-transparent"
          />
          {error && <p className="text-xs text-red-500 font-medium">{error}</p>}
        </div>
      )}
    </form>
  );
};

export default TodoForm;
