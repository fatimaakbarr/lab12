import Button from './ui/Button';
import styles from './TaskManager.module.css';

function TaskItem({ task, onToggle, onDelete }) {
  return (
    <li className={styles.item}>
      <label className={styles.itemLabel}>
        <input type="checkbox" checked={task.done} onChange={() => onToggle(task.id)} />
        <span className={task.done ? styles.done : undefined}>{task.text}</span>
      </label>
      <Button variant="danger" size="sm" onClick={() => onDelete(task.id)}>
        Delete
      </Button>
    </li>
  );
}

export default TaskItem;
