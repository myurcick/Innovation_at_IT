import Sheet from './ui/Sheet'
import { WIDGET_TYPES } from './widgets/registry'

export default function WidgetPicker({ open, onClose, added, onPick }) {
  return (
    <Sheet open={open} onClose={onClose} title="Додати віджет">
      <div className="group">
        {Object.entries(WIDGET_TYPES).map(([type, w]) => {
          const isAdded = added.includes(type)
          return (
            <button key={type} className="row picker-row" disabled={isAdded} onClick={() => onPick(type)}>
              <span className="picker-ico" style={{ background: w.color }}>{w.icon}</span>
              <span className="row-main">
                <div className="row-title">{w.title}</div>
                <div className="row-sub">{w.hint}</div>
              </span>
              <span className="picker-action">{isAdded ? '✓' : '+'}</span>
            </button>
          )
        })}
      </div>
    </Sheet>
  )
}
