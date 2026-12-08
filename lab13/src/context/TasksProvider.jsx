import { useCallback, useEffect, useMemo, useReducer } from 'react';
import { tasksReducer } from '../utils/tasksReducer';
import * as actions from '../utils/taskActions';
import { TasksContext } from './tasksContext';

const STORAGE_KEY = 'planner-tasks';

const STARTER_TASKS = [
  { id: 'starter-1', title: 'Revise useEffect cleanup', priority: 'high', done: false, createdAt: 1767254400000 },
  { id: 'starter-2', title: 'Read about the Context API', priority: 'medium', done: true, createdAt: 1767258000000 },
  { id: 'starter-3', title: 'Practise useReducer', priority: 'low', done: false, createdAt: 1767261600000 },
];

// Lazy initialiser of useReducer: runs once, reads the saved tasks.
function loadTasks() {
  try {
    const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : STARTER_TASKS;
  } catch {
    return STARTER_TASKS;
  }
}

export function TasksProvider({ children }) {
  const [tasks, dispatch] = useReducer(tasksReducer, undefined, loadTasks);

  // Save every change.
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch {
      // storage blocked: the app still works for this session
    }
  }, [tasks]);

  // dispatch never changes, so these functions are created only once.
  const addTask = useCallback((title, priority) => dispatch(actions.addTask(title, priority)), []);
  const toggleTask = useCallback((id) => dispatch(actions.toggleTask(id)), []);
  const removeTask = useCallback((id) => dispatch(actions.removeTask(id)), []);
  const editTask = useCallback((id, title, priority) => dispatch(actions.editTask(id, title, priority)), []);
  const clearCompleted = useCallback(() => dispatch(actions.clearCompleted()), []);

  const value = useMemo(
    () => ({ tasks, addTask, toggleTask, removeTask, editTask, clearCompleted }),
    [tasks, addTask, toggleTask, removeTask, editTask, clearCompleted]
  );

  return <TasksContext.Provider value={value}>{children}</TasksContext.Provider>;
}
