// Початок семестру: понеділок першого навчального тижня (він — чисельник).
// Змініть дату на початку кожного семестру.
export const SEMESTER_START = '2026-08-31';

export const DAY_NAMES = {
  1: 'Понеділок',
  2: 'Вівторок',
  3: 'Середа',
  4: 'Четвер',
  5: 'П’ятниця',
  6: 'Субота',
  0: 'Неділя',
};

export const DAY_SHORT = { 1: 'Пн', 2: 'Вт', 3: 'Ср', 4: 'Чт', 5: 'Пт', 6: 'Сб', 0: 'Нд' };

export const PARITY_LABEL = { num: 'чисельник', den: 'знаменник' };

const DAY_MS = 86400000;

export function startOfDay(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

export function addDays(date, n) {
  const d = new Date(date);
  d.setDate(d.getDate() + n);
  return d;
}

export function toISODate(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

// 'HH:MM' -> хвилини від початку доби
export function parseTime(hhmm) {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
}

// Чисельник / знаменник для тижня, у якому лежить `date`
export function weekParity(date = new Date()) {
  const start = new Date(`${SEMESTER_START}T00:00:00`);
  const diffDays = Math.round((startOfDay(date) - start) / DAY_MS);
  const weekIndex = Math.floor(diffDays / 7);
  return ((weekIndex % 2) + 2) % 2 === 0 ? 'num' : 'den';
}

export function daysUntil(isoDate, now = new Date()) {
  const target = new Date(`${isoDate}T00:00:00`);
  return Math.round((target - startOfDay(now)) / DAY_MS);
}

function pluralDays(n) {
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return 'день';
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return 'дні';
  return 'днів';
}

// Рівень терміновості дедлайну + підпис для картки
export function deadlineInfo(isoDate, now = new Date()) {
  const n = daysUntil(isoDate, now);
  if (n < 0) return { level: 'overdue', label: 'Прострочено' };
  if (n === 0) return { level: 'critical', label: 'Сьогодні до 23:59' };
  if (n === 1) return { level: 'soon', label: 'Завтра' };
  if (n <= 3) return { level: 'soon', label: `Через ${n} ${pluralDays(n)}` };
  return { level: 'normal', label: `Через ${n} ${pluralDays(n)}` };
}
