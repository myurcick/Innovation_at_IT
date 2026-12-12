import { addDays, toISO } from './dates'

const startOf = (l) => new Date(`${l.date}T${l.start}:00`)
const endOf = (l) => new Date(`${l.date}T${l.end}:00`)

export const sortLessons = (list) => [...list].sort((a, b) => startOf(a) - startOf(b))
export const getCurrent = (list, now) => list.find((l) => startOf(l) <= now && now < endOf(l))
export const getNext = (list, now) => sortLessons(list).find((l) => startOf(l) > now)
export const lessonProgress = (l, now) => Math.min(1, Math.max(0, (now - startOf(l)) / (endOf(l) - startOf(l))))
export const minutesUntil = (l, now) => Math.round((startOf(l) - now) / 60000)
export const lessonsInRange = (list, now, days) => {
  const from = toISO(now)
  const to = toISO(addDays(now, days - 1))
  return sortLessons(list).filter((l) => l.date >= from && l.date <= to)
}
