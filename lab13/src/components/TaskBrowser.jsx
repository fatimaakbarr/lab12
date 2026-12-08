import { useMemo, useState } from 'react';
import { useDebounce } from '../hooks/useDebounce';
import { generateTasks } from '../utils/generateTasks';
import { PRIORITY_RANK } from '../utils/priority';
import Button from './ui/Button';
import Card from './ui/Card';
import PriorityBadge from './ui/PriorityBadge';

// Generated once, when the module loads (not on every render).
const ALL_TASKS = generateTasks(5000);
const LIMIT = 50;

function TaskBrowser() {
  const [search, setSearch] = useState('');
  const [priority, setPriority] = useState('all');
  const [sortBy, setSortBy] = useState('title');
  const [shaded, setShaded] = useState(false); // unrelated state for the useMemo test

  const debouncedSearch = useDebounce(search, 400);
  const isSearching = search !== debouncedSearch;

  const matches = useMemo(() => {
    console.log('filtering...');
    const query = debouncedSearch.trim().toLowerCase();
    const filtered = ALL_TASKS.filter(
      (task) =>
        task.title.toLowerCase().includes(query) &&
        (priority === 'all' || task.priority === priority)
    );
    return filtered.sort((a, b) =>
      sortBy === 'priority'
        ? PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority] || a.title.localeCompare(b.title)
        : a.title.localeCompare(b.title)
    );
  }, [debouncedSearch, priority, sortBy]);

  return (
    <Card
      title="Task browser (5,000 generated tasks)"
      className={shaded ? 'shaded' : ''}
      actions={
        <Button variant="secondary" size="sm" onClick={() => setShaded((s) => !s)}>
          {shaded ? 'Plain background' : 'Dark background'}
        </Button>
      }
    >
      <div className="toolbar">
        <input
          className="input grow"
          type="search"
          aria-label="Search generated tasks"
          placeholder="Search e.g. physics"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select className="input" aria-label="Priority filter" value={priority} onChange={(e) => setPriority(e.target.value)}>
          <option value="all">All priorities</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
        <select className="input" aria-label="Sort by" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="title">Sort by title</option>
          <option value="priority">Sort by priority</option>
        </select>
      </div>

      <p className="muted small" aria-live="polite">
        {isSearching ? (
          <strong className="searching">Searching...</strong>
        ) : (
          <>
            {matches.length.toLocaleString()} matches, showing the first {Math.min(LIMIT, matches.length)}
          </>
        )}
      </p>

      <ol className="browser-list">
        {matches.slice(0, LIMIT).map((task) => (
          <li key={task.id}>
            <span>{task.title}</span>
            <PriorityBadge priority={task.priority} />
          </li>
        ))}
      </ol>
    </Card>
  );
}

export default TaskBrowser;
