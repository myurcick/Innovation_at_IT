const pad = (n) => String(n).padStart(2, '0')
export const toISO = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
export const toHHMM = (d) => `${pad(d.getHours())}:${pad(d.getMinutes())}`
export const addDays = (d, n) => { const r = new Date(d); r.setDate(r.getDate() + n); return r }
export const dayDiff = (iso, now) =>
  Math.round((new Date(`${iso}T00:00:00`) - new Date(`${toISO(now)}T00:00:00`)) / 864e5)
export const formatDay = (iso) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString('uk-UA', { weekday: 'long', day: 'numeric', month: 'long' })
