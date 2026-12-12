import { useEffect, useState } from 'react'
import '../../styles/Sheet.css'

// Нижня панель у стилі iOS: виїжджає знизу, закривається тапом по затемненню.
export default function Sheet({ open, onClose, title, children }) {
  const [mounted, setMounted] = useState(open)

  useEffect(() => {
    if (open) { setMounted(true); return }
    const t = setTimeout(() => setMounted(false), 300)
    return () => clearTimeout(t)
  }, [open])

  if (!mounted) return null
  return (
    <div className={`sheet-scrim ${open ? '' : 'is-out'}`} onClick={onClose}>
      <div className="sheet" role="dialog" aria-modal="true" aria-label={title} onClick={(e) => e.stopPropagation()}>
        <div className="sheet-grabber" />
        <div className="sheet-head">
          <h2 className="sheet-title">{title}</h2>
          <button className="sheet-done" onClick={onClose}>Готово</button>
        </div>
        {children}
      </div>
    </div>
  )
}
