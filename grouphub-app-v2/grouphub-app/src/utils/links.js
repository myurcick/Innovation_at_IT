// Підпис кнопки підключення залежно від сервісу відеозв’язку
export function joinLabel(url = '') {
  if (/zoom\./i.test(url)) return 'Підключитися (Zoom)';
  if (/teams\./i.test(url)) return 'Підключитися (Teams)';
  if (/meet\.google/i.test(url)) return 'Підключитися (Meet)';
  return 'Підключитися';
}

export function uid() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID();
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}
