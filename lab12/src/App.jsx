import { useState } from 'react';
import Button from './components/ui/Button';
import ButtonGroup from './components/ui/ButtonGroup';
import TaskManager from './components/TaskManager';
import PostsPage from './components/PostsPage';
import UsersSection from './components/UsersSection';
import ComponentsDemo from './components/ComponentsDemo';
import styles from './App.module.css';

const SECTIONS = [
  { id: 'tasks', label: 'Tasks' },
  { id: 'posts', label: 'Posts' },
  { id: 'users', label: 'Users' },
  { id: 'components', label: 'UI Components' },
];

function App() {
  const [section, setSection] = useState('tasks');

  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.brand}>Post Explorer</h1>
          <p className={styles.tagline}>Lab 12 · Fatima Akbar · 242717</p>
        </div>
        <nav aria-label="Sections">
          <ButtonGroup size="md" label="Sections">
            {SECTIONS.map((item) => (
              <Button
                key={item.id}
                variant={section === item.id ? 'primary' : 'secondary'}
                aria-current={section === item.id ? 'page' : undefined}
                onClick={() => setSection(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </ButtonGroup>
        </nav>
      </header>

      <main className={styles.main}>
        {section === 'tasks' && <TaskManager />}
        {section === 'posts' && <PostsPage />}
        {section === 'users' && <UsersSection />}
        {section === 'components' && <ComponentsDemo />}
      </main>
    </div>
  );
}

export default App;
