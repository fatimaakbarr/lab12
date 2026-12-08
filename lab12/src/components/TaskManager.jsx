import { useState } from 'react';
import Button from './ui/Button';
import ButtonGroup from './ui/ButtonGroup';
import Card from './ui/Card';
import SearchInput from './ui/SearchInput';
import TaskItem from './TaskItem';
import styles from './TaskManager.module.css';

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'active', label: 'Active' },
  { id: 'done', label: 'Done' },
];

const STARTER_TASKS = [
  { id: 1, text: 'Read the Lab 12 manual', done: true },
  { id: 2, text: 'Build the reusable UI components', done: false },
  { id: 3, text: 'Write the useFetch hook', done: false },
];

function TaskManager() {
  const [tasks, setTasks] = useState(STARTER_TASKS);
  const [text, setText] = useState('');
  const [filter, setFilter] = useState('all');

  // ---- derived values (never stored in state) ----
  const visibleTasks = tasks.filter((task) => {
    if (filter === 'active') return !task.done;
    if (filter === 'done') return task.done;
    return true;
  });
  const completedCount = tasks.filter((task) => task.done).length;
  const remainingCount = tasks.length - completedCount;

  // ---- event handlers (all immutable updates) ----
  function handleSubmit(event) {
    event.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;

    const newTask = { id: crypto.randomUUID(), text: trimmed, done: false };
    setTasks((current) => [...current, newTask]);
    setText('');
  }

  function toggleTask(id) {
    setTasks((current) =>
      current.map((task) => (task.id === id ? { ...task, done: !task.done } : task))
    );
  }

  function deleteTask(id) {
    setTasks((current) => current.filter((task) => task.id !== id));
  }

  function clearCompleted() {
    setTasks((current) => current.filter((task) => !task.done));
  }

  return (
    <Card
      title="Task Manager"
      footer={
        <>
          <span>
            <strong>{remainingCount}</strong> tasks remaining and{' '}
            <strong>{completedCount}</strong> completed
          </span>
          <Button
            variant="danger"
            size="sm"
            onClick={clearCompleted}
            disabled={completedCount === 0}
          >
            Clear completed
          </Button>
        </>
      }
    >
      <form className={styles.form} onSubmit={handleSubmit}>
        <SearchInput
          type="text"
          label="New task"
          placeholder="What needs to be done?"
          value={text}
          onChange={setText}
        />
        <Button type="submit">Add</Button>
      </form>

      <div className={styles.filters}>
        <ButtonGroup size="sm" label="Filter tasks">
          {FILTERS.map((item) => (
            <Button
              key={item.id}
              variant={filter === item.id ? 'primary' : 'secondary'}
              aria-pressed={filter === item.id}
              onClick={() => setFilter(item.id)}
            >
              {item.label}
            </Button>
          ))}
        </ButtonGroup>
      </div>

      {visibleTasks.length === 0 ? (
        <p className={styles.empty}>No tasks to show</p>
      ) : (
        <ul className={styles.list}>
          {visibleTasks.map((task) => (
            <TaskItem key={task.id} task={task} onToggle={toggleTask} onDelete={deleteTask} />
          ))}
        </ul>
      )}
    </Card>
  );
}

export default TaskManager;
