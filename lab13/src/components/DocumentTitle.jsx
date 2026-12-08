import { useEffect } from 'react';
import { useTasks } from '../context/tasksContext';

/** Keeps the browser tab title in sync: "Planner (n)" or "Planner". */
function DocumentTitle() {
  const { tasks } = useTasks();
  const pending = tasks.filter((task) => !task.done).length;

  useEffect(() => {
    document.title = pending > 0 ? `Planner (${pending})` : 'Planner';
  }, [pending]);

  return null;
}

export default DocumentTitle;
