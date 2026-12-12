import { useRef, useState } from 'react'

const MIN_W = 220
const MIN_H = 120
const GRID = 10
const snap = (v) => Math.round(v / GRID) * GRID

// Перетягування та зміна розміру віджета (Pointer Events, 1:1 з пальцем/курсором).
// Під час жесту рух вільний, при відпусканні позиція прилипає до сітки.
export default function useDragResize({ rect, maxW, onChange }) {
  const start = useRef(null)
  const [mode, setMode] = useState(null)

  const begin = (m) => (e) => {
    if (e.button > 0 || e.target.closest('button')) return
    e.currentTarget.setPointerCapture(e.pointerId)
    start.current = { m, px: e.clientX, py: e.clientY, rect }
    setMode(m)
  }
  const move = (e) => {
    const s = start.current
    if (!s) return
    const dx = e.clientX - s.px
    const dy = e.clientY - s.py
    const r = { ...s.rect }
    if (s.m === 'drag') {
      r.x = Math.min(Math.max(0, s.rect.x + dx), Math.max(0, maxW - r.w))
      r.y = Math.max(0, s.rect.y + dy)
    } else {
      r.w = Math.min(Math.max(MIN_W, s.rect.w + dx), maxW - r.x)
      r.h = Math.max(MIN_H, s.rect.h + dy)
    }
    start.current.last = r
    onChange(r)
  }
  const end = () => {
    const s = start.current
    start.current = null
    setMode(null)
    if (!s?.last) return
    const { x, y, w, h } = s.last
    onChange({ x: Math.min(snap(x), Math.max(0, maxW - w)), y: snap(y), w: Math.min(snap(w), maxW - x), h: snap(h) })
  }
  const handlers = { onPointerMove: move, onPointerUp: end, onPointerCancel: end }
  return { mode, begin, handlers }
}
