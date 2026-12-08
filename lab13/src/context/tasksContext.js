import { createContext, useContext } from 'react';

export const TasksContext = createContext(null);

/** Read the tasks context. Throws a clear error outside <TasksProvider>. */
export function useTasks() {
  const context = useContext(TasksContext);
  if (context === null) {
    throw new Error('useTasks() must be used inside <TasksProvider>.');
  }
  return context;
}
