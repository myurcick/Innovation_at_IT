import { useCallback, useEffect, useState } from 'react'
import { WIDGET_TYPES } from '../components/widgets/registry'

const KEY = 'grouphub.widgets.v1'
const GAP = 16
const load = () => {
  try { return JSON.parse(localStorage.getItem(KEY)) || [] } catch { return [] }
}
const topZ = (list) => list.reduce((m, w) => Math.max(m, w.z), 0) + 1

// Стан конструктора: які віджети додано, де вони стоять і яких вони розмірів.
export default function useWidgets() {
  const [items, setItems] = useState(load)

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(items)) } catch { /* сховище недоступне */ }
  }, [items])

  const add = useCallback((type, maxW) => setItems((list) => {
    if (list.some((w) => w.type === type)) return list
    const d = WIDGET_TYPES[type]
    const y = list.reduce((m, w) => Math.max(m, w.y + w.h + GAP), 0)
    return [...list, { id: type, type, x: 0, y, w: Math.min(d.w, maxW || d.w), h: d.h, z: topZ(list) }]
  }), [])
  const update = useCallback((id, patch) =>
    setItems((list) => list.map((w) => (w.id === id ? { ...w, ...patch } : w))), [])
  const raise = useCallback((id) =>
    setItems((list) => list.map((w) => (w.id === id ? { ...w, z: topZ(list) } : w))), [])
  const remove = useCallback((id) => setItems((list) => list.filter((w) => w.id !== id)), [])

  return { items, add, update, raise, remove }
}
