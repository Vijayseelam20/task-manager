import { useState } from 'react';

export default function TaskItem({ task, onToggle, onEdit, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState('');
  const [error, setError] = useState('');

  const today = new Date().toLocaleDateString('en-CA');
  const isOverdue = !task.completed && task.dueDate !== null && task.dueDate < today;

  function startEditing() {
    setDraft(task.title);
    setError('');
    setIsEditing(true);
  }

  function handleSave(e) {
    e.preventDefault();
    if (!draft.trim()) {
      setError('Title is required');
      return;
    }
    onEdit(task.id, draft.trim());
    setIsEditing(false);
  }

  function handleKeyDown(e) {
    if (e.key === 'Escape') setIsEditing(false);
  }

  return (
    <li>
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id)}
        aria-label={`Mark ${task.title} as completed`}
      />
      {isEditing ? (
        <form onSubmit={handleSave}>
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={handleKeyDown}
            aria-label="Edit title"
            autoFocus
          />
          {error && <span role="alert">{error}</span>}
        </form>
      ) : (
        <span className={task.completed ? 'title done' : 'title'}>{task.title}</span>
      )}
      <span className={`badge ${task.priority.toLowerCase()}`}>{task.priority}</span>
      <span>{task.dueDate ?? 'No date'}</span>
      {isOverdue && <span className="overdue">Overdue</span>}
      <button onClick={startEditing}>Edit</button>
      <button onClick={() => onDelete(task.id)}>Delete</button>
    </li>
  );
}