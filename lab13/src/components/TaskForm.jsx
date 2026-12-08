import { useCallback, useEffect, useRef, useState } from 'react';
import { useTasks } from '../context/tasksContext';
import { useToast } from '../context/toastContext';
import { useKeyPress } from '../hooks/useKeyPress';
import { PRIORITIES } from '../utils/taskActions';
import Button from './ui/Button';
import Card from './ui/Card';

function TaskForm() {
  const { addTask } = useTasks();
  const { showToast } = useToast();
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('medium');

  const inputRef = useRef(null); // the DOM input, for focus()
  const addCountRef = useRef(0); // a "box": changing it must not re-render

  // Focus the input when the page opens.
  useEffect(() => {
    inputRef.current.focus();
  }, []);

  // Own hook: press "n" anywhere to jump to the new-task input.
  const focusInput = useCallback((event) => {
    event.preventDefault();
    inputRef.current.focus();
  }, []);
  useKeyPress('n', focusInput);

  function handleSubmit(event) {
    event.preventDefault();
    addCountRef.current += 1;
    console.log(`Add clicked ${addCountRef.current} time(s)`);

    const trimmed = title.trim();
    if (trimmed) {
      addTask(trimmed, priority);
      showToast(`Added “${trimmed}”`);
      setTitle('');
    }
    inputRef.current.focus(); // focus again after adding
  }

  return (
    <Card title="New task" actions={<span className="hint">Press <kbd>N</kbd> to focus</span>}>
      <form className="task-form" onSubmit={handleSubmit}>
        <label className="visually-hidden" htmlFor="new-task">
          New task
        </label>
        <input
          id="new-task"
          ref={inputRef}
          className="input grow"
          placeholder="What do you need to study?"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <label className="visually-hidden" htmlFor="new-priority">
          Priority
        </label>
        <select
          id="new-priority"
          className="input"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          {PRIORITIES.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
        <Button type="submit">Add</Button>
      </form>
    </Card>
  );
}

export default TaskForm;
