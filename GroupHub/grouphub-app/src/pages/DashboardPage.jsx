import { useState } from 'react'
import AddButton from '../components/AddButton'
import WidgetPicker from '../components/WidgetPicker'
import WidgetFrame from '../components/widgets/WidgetFrame'
import { WIDGET_TYPES } from '../components/widgets/registry'
import useElementWidth from '../hooks/useElementWidth'
import useWidgets from '../hooks/useWidgets'
import '../styles/Dashboard.css'

export default function DashboardPage() {
  const { items, add, update, raise, remove } = useWidgets()
  const [pickerOpen, setPickerOpen] = useState(false)
  const [areaRef, areaWidth] = useElementWidth()
  const isEmpty = items.length === 0
  const height = items.reduce((m, w) => Math.max(m, w.y + w.h), 0)

  const pick = (type) => {
    add(type, areaWidth)
    setPickerOpen(false)
  }

  return (
    <div className="canvas">
      <div className="canvas-inner" ref={areaRef} style={{ height }}>
        {items.map((w) => {
          const { title, Component } = WIDGET_TYPES[w.type]
          return (
            <WidgetFrame
              key={w.id}
              widget={w}
              title={title}
              maxW={areaWidth}
              onChange={(rect) => update(w.id, rect)}
              onRaise={() => raise(w.id)}
              onRemove={() => remove(w.id)}
            >
              <Component />
            </WidgetFrame>
          )
        })}
      </div>

      <p className={`empty-hint ${isEmpty ? '' : 'is-hidden'}`}>
        <strong>Створіть свій дашборд</strong>
        Натисніть «+» і оберіть перший віджет
      </p>
      <AddButton compact={!isEmpty} onClick={() => setPickerOpen(true)} />
      <WidgetPicker open={pickerOpen} onClose={() => setPickerOpen(false)} added={items.map((w) => w.type)} onPick={pick} />
    </div>
  )
}
