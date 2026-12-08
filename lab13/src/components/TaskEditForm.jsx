import { useState } from 'react';
import { PRIORITIES } from '../utils/taskActions';
import Button from './ui/Button';

/** In-place edit form shown inside a TaskItem. */
function TaskEditForm({ task, onSave, onCancel }) {
  const [title, setTitle] = useState(task.title);
  const [priority, setPriority] = useState(task.priority);

  function handleSubmit(event) {
    event.preventDefault();
    if (title.trim()) onSave(title, priority);
  }

  return (
    <form className="edit-form" onSubmit={handleSubmit}>
      <input
        className="input grow"
        aria-label="Task title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        autoFocus
      />
      <select
        className="input"
        aria-label="Task priority"
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
      >
        {PRIORITIES.map((p) => (
          <option key={p} value={p}>
            {p}
          </option>
        ))}
      </select>
      <Button type="submit" size="sm" disabled={!title.trim()}>
        Save
      </Button>
      <Button variant="ghost" size="sm" onClick={onCancel}>
        Cancel
      </Button>
    </form>
  );
}

export default TaskEditForm;
