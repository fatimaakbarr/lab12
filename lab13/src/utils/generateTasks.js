const SUBJECTS = ['Math', 'Physics', 'Databases', 'Web Dev', 'Networks', 'English', 'Statistics', 'OOP', 'DSA', 'AI'];
const ACTIONS = ['Revise', 'Read chapter on', 'Practice', 'Summarise notes for', 'Solve past paper of', 'Watch lecture on', 'Quiz yourself on', 'Plan project for'];
const PRIORITIES = ['low', 'medium', 'high'];

/**
 * Returns `count` fake study tasks. Deterministic (no Math.random),
 * so the list looks the same on every reload.
 */
export function generateTasks(count) {
  const start = new Date('2026-01-01T08:00:00').getTime();
  return Array.from({ length: count }, (_, i) => ({
    id: `fake-${i + 1}`,
    title: `${ACTIONS[(i * 7) % ACTIONS.length]} ${SUBJECTS[(i * 3) % SUBJECTS.length]} #${i + 1}`,
    priority: PRIORITIES[(i * 5) % PRIORITIES.length],
    done: i % 4 === 0,
    createdAt: start + i * 3_600_000,
  }));
}
