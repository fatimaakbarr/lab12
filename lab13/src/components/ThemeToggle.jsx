import { useTheme } from '../context/themeContext';
import Button from './ui/Button';

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const next = theme === 'light' ? 'dark' : 'light';

  return (
    <Button variant="secondary" onClick={toggleTheme} aria-label={`Switch to ${next} theme`}>
      {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
    </Button>
  );
}

export default ThemeToggle;
