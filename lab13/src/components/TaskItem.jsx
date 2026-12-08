import { memo, useState } from 'react';
import { useToast } from '../context/toastContext';
import Button from './ui/Button';
import PriorityBadge from './ui/PriorityBadge';
import TaskEditForm from './TaskEditForm';

/**
 * One task. Wrapped in React.memo: it re-renders only when `task` or one of the
 * handlers changes. The handlers come from TasksProvider (useCallback) and
 * showToast from ToastProvider, so they are always the same functions.
 */
function TaskItem({ task, onToggle, onRemove, onEdit }) {
  const { showToast } = useToast();
  const [editing, setEditing] = useState(false);

  function handleToggle() {
    onToggle(task.id);
    showToast(task.done ? `Marked “${task.title}” as not done` : `Completed “${task.title}” 🎉`);
  }

  function handleRemove() {
    onRemove(task.id);
    showToast(`Deleted “${task.title}”`);
  }

  function handleSave(title, priority) {
    onEdit(task.id, title, priority);
    setEditing(false);
    showToast(`Saved “${title.trim()}”`);
  }

  if (editing) {
    return (
      <li className="task-item editing">
        <TaskEditForm task={task} onSave={handleSave} onCancel={() => setEditing(false)} />
      </li>
    );
  }

  return (
    <li className={`task-item ${task.done ? 'done' : ''}`}>
      <label className="task-main">
        <input type="checkbox" checked={task.done} onChange={handleToggle} />
        <span className="task-title">{task.title}</span>
      </label>
      <PriorityBadge priority={task.priority} />
      <div className="task-actions">
        <Button variant="ghost" size="sm" onClick={() => setEditing(true)}>
          Edit
        </Button>
        <Button variant="danger" size="sm" onClick={handleRemove}>
          Delete
        </Button>
      </div>
    </li>
  );
}

export default memo(TaskItem);
