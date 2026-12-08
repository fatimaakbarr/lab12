// Action creators. The impure parts (random id, current time) live here,
// so that the reducer itself stays pure.

export const PRIORITIES = ['low', 'medium', 'high'];

export function addTask(title, priority) {
  return {
    type: 'add',
    task: {
      id: crypto.randomUUID(),
      title: title.trim(),
      priority,
      done: false,
      createdAt: Date.now(),
    },
  };
}

export const toggleTask = (id) => ({ type: 'toggle', id });
export const removeTask = (id) => ({ type: 'remove', id });
export const editTask = (id, title, priority) => ({ type: 'edit', id, title: title.trim(), priority });
export const clearCompleted = () => ({ type: 'clearCompleted' });
