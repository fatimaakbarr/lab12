import { useTasks } from '../context/tasksContext';
import { PRIORITIES } from '../utils/taskActions';
import Card from './ui/Card';

function TaskStats() {
  const { tasks } = useTasks();

  // All derived from the tasks, nothing is stored.
  const total = tasks.length;
  const done = tasks.filter((task) => task.done).length;
  const pending = total - done;
  const perPriority = PRIORITIES.map((p) => ({
    priority: p,
    count: tasks.filter((task) => task.priority === p).length,
  }));
  const percent = total === 0 ? 0 : Math.round((done / total) * 100);

  return (
    <Card title="Statistics">
      <div className="stats">
        <div className="stat"><span className="stat-value">{total}</span><span className="stat-label">Total</span></div>
        <div className="stat"><span className="stat-value">{done}</span><span className="stat-label">Done</span></div>
        <div className="stat"><span className="stat-value">{pending}</span><span className="stat-label">Pending</span></div>
        {perPriority.map(({ priority, count }) => (
          <div key={priority} className={`stat stat-${priority}`}>
            <span className="stat-value">{count}</span>
            <span className="stat-label">{priority}</span>
          </div>
        ))}
      </div>
      <div className="progress" aria-label={`${percent}% done`}>
        <div className="progress-bar" style={{ width: `${percent}%` }} />
      </div>
      <p className="muted small">{percent}% of your tasks are done</p>
    </Card>
  );
}

export default TaskStats;
