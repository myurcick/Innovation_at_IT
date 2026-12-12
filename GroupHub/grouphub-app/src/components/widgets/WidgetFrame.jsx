import useDragResize from '../../hooks/useDragResize'
import '../../styles/Dashboard.css'

// Оболонка віджета: заголовок-«ручка» для переміщення, кут для розтягування, кнопка видалення.
export default function WidgetFrame({ widget, title, maxW, onChange, onRaise, onRemove, children }) {
  const { x, y, w, h, z } = widget
  const { mode, begin, handlers } = useDragResize({ rect: { x, y, w, h }, maxW, onChange })
  const down = (m) => (e) => { onRaise(); begin(m)(e) }
  const width = Math.min(w, maxW)

  return (
    <section
      className={`widget ${mode ? 'is-active' : ''}`}
      style={{ width, height: h, zIndex: mode ? 999 : z, transform: `translate(${x}px, ${y}px)${mode === 'drag' ? ' scale(1.02)' : ''}` }}
    >
      <div className="widget-bar" onPointerDown={down('drag')} {...handlers}>
        <span className="widget-title">{title}</span>
        <button className="widget-remove" onClick={onRemove} aria-label={`Прибрати віджет «${title}»`}>×</button>
      </div>
      <div className="widget-body">{children}</div>
      <div className="widget-resize" onPointerDown={down('resize')} {...handlers} aria-hidden="true" />
    </section>
  )
}
