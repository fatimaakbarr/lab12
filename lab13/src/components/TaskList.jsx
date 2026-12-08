import { useTasks } from '../context/tasksContext';
import { useToast } from '../context/toastContext';
import { useLocalStorage } from '../hooks/useLocalStorage';
import Button from './ui/Button';
import Card from './ui/Card';
import TaskItem from './TaskItem';

const FILTERS = ['all', 'active', 'done'];

function TaskList() {
  const { tasks, toggleTask, removeTask, editTask, clearCompleted } = useTasks();
  const { showToast } = useToast();
  // The last filter the user chose is remembered across reloads.
  const [filter, setFilter] = useLocalStorage('planner-filter', 'all');

  const visible = tasks.filter((task) => {
    if (filter === 'active') return !task.done;
    if (filter === 'done') return task.done;
    return true;
  });
  const doneCount = tasks.filter((task) => task.done).length;

  function handleClear() {
    clearCompleted();
    showToast(`Cleared ${doneCount} completed task(s)`);
  }

  return (
    <Card
      title="My tasks"
      actions={
        <div className="segmented" role="group" aria-label="Filter tasks">
          {FILTERS.map((f) => (
            <Button
              key={f}
              size="sm"
              variant={filter === f ? 'primary' : 'ghost'}
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
            >
              {f}
            </Button>
          ))}
        </div>
      }
    >
      {visible.length === 0 ? (
        <p className="empty">No tasks here.</p>
      ) : (
        <ul className="task-list">
          {visible.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={toggleTask}
              onRemove={removeTask}
              onEdit={editTask}
            />
          ))}
        </ul>
      )}
      <div className="list-footer">
        <span className="muted small">{visible.length} shown</span>
        <Button variant="danger" size="sm" onClick={handleClear} disabled={doneCount === 0}>
          Clear completed
        </Button>
      </div>
    </Card>
  );
}

export default TaskList;
