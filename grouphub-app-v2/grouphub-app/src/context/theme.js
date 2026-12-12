import { createContext, useContext } from 'react';

export const THEME_KEY = 'grouphub:theme';

export const ThemeContext = createContext({
  theme: 'dark',
  setTheme: () => {},
  toggleTheme: () => {},
});

export function useTheme() {
  return useContext(ThemeContext);
}
