import { useCallback, useEffect, useMemo, useState } from 'react';
import { THEME_KEY, ThemeContext } from './theme';

const THEME_COLORS = { dark: '#000000', light: '#F2F2F7' };

// Початкова тема вже виставлена inline-скриптом в index.html (щоб не було «спалаху»)
function readInitialTheme() {
  return document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
}

export default function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(readInitialTheme);

  // Застосовуємо тему до <html> і до кольору рядка стану PWA
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', THEME_COLORS[theme]);
  }, [theme]);

  // Синхронізація між вкладками
  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === THEME_KEY && (e.newValue === 'light' || e.newValue === 'dark')) {
        setThemeState(e.newValue);
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const setTheme = useCallback((next) => {
    setThemeState(next);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      /* сховище недоступне — тема діє лише до перезавантаження */
    }
  }, []);

  const toggleTheme = useCallback(
    () => setTheme(theme === 'dark' ? 'light' : 'dark'),
    [theme, setTheme],
  );

  const value = useMemo(() => ({ theme, setTheme, toggleTheme }), [theme, setTheme, toggleTheme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
