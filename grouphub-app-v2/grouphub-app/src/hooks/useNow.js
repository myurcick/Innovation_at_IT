import { useEffect, useState } from 'react';

// Поточний час, що оновлюється раз на `intervalMs` (для індикатора «Зараз триває»)
export default function useNow(intervalMs = 30000) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), intervalMs);
    return () => clearInterval(id);
  }, [intervalMs]);
  return now;
}
