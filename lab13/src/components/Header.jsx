import ThemeToggle from './ThemeToggle';

function Header() {
  return (
    <header className="app-header">
      <div>
        <h1 className="brand">Study Planner</h1>
        <p className="tagline">Lab 13 · Fatima Akbar · 242717</p>
      </div>
      <ThemeToggle />
    </header>
  );
}

export default Header;
