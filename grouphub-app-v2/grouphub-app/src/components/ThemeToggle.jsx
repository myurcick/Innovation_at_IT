import { useTheme } from '../context/theme';
import { MoonIcon, SunIcon } from './icons';

// Перемикач світлої / темної теми (у шапці)
export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const toLight = theme === 'dark';
  const label = toLight ? 'Увімкнути світлу тему' : 'Увімкнути темну тему';

  return (
    <button
      type="button"
      className="icon-btn theme-toggle"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
    >
      {toLight ? <SunIcon /> : <MoonIcon />}
    </button>
  );
}
