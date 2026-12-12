import { useEffect, useState } from 'react';

// useState, що зберігає значення в localStorage (звіт: «Persistence» дашборду).
// Усі звернення обгорнуті в try/catch: у приватному режимі сховище може бути недоступним.
export default function useLocalStorage(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      const raw = localStorage.getItem(key);
      if (raw !== null) return JSON.parse(raw);
    } catch {
      /* сховище недоступне або значення пошкоджене — беремо початкове */
    }
    return typeof initial === 'function' ? initial() : initial;
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* сховище недоступне — працюємо лише в пам’яті */
    }
  }, [key, value]);

  return [value, setValue];
}
