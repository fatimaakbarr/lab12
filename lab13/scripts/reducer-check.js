// Run with: node scripts/reducer-check.js
// Shows that tasksReducer returns new state and never changes the old one.
import { tasksReducer } from '../src/utils/tasksReducer.js';

const before = Object.freeze([]); // frozen: any mutation would throw
const afterAdd = tasksReducer(before, {
  type: 'add',
  task: { id: 1, title: 'Read', priority: 'high', done: false, createdAt: 0 },
});

console.log('--- add ---');
console.log('before  :', before); // must still print []
console.log('afterAdd:', afterAdd); // must print one task
console.log('same object?', before === afterAdd); // false

Object.freeze(afterAdd[0]);
const afterToggle = tasksReducer(afterAdd, { type: 'toggle', id: 1 });

console.log('\n--- toggle ---');
console.log('before (afterAdd):', afterAdd); // done is still false
console.log('afterToggle     :', afterToggle); // done is true
console.log('same object?', afterAdd === afterToggle); // false
console.log('old task unchanged?', afterAdd[0].done === false); // true

try {
  tasksReducer(afterToggle, { type: 'oops' });
} catch (error) {
  console.log('\nunknown action ->', error.message);
}
