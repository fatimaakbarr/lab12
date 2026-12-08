import { createContext, useContext } from 'react';

export const ThemeContext = createContext(null);

/** Read the theme context: { theme, toggleTheme }. */
export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === null) {
    throw new Error('useTheme() must be used inside <ThemeProvider>.');
  }
  return context;
}
