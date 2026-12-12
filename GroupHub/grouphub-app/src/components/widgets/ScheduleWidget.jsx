import { useState } from 'react'
import { useGroupData } from '../../data/GroupDataContext'
import useNow from '../../hooks/useNow'
import { formatDay } from '../../utils/dates'
import { lessonsInRange } from '../../utils/lessons'

const PERIODS = { 1: 'На сьогодні', 3: 'На 3 дні', 7: 'На тиждень' }

export default function ScheduleWidget() {
  const { schedule } = useGroupData()
  const now = useNow()
  const [days, setDays] = useState(1)
  const lessons = lessonsInRange(schedule, now, days)
  const dates = [...new Set(lessons.map((l) => l.date))]

  return (
    <>
      <div className="w-head">
        <select className="ios-select" value={days} onChange={(e) => setDays(Number(e.target.value))} aria-label="Період розкладу">
          {Object.entries(PERIODS).map(([v, label]) => <option key={v} value={v}>{label}</option>)}
        </select>
      </div>
      {dates.length === 0 && <div className="w-meta">Пар на цей період немає</div>}
      {dates.map((date) => (
        <div key={date}>
          {days > 1 && <div className="day-title">{formatDay(date)}</div>}
          {lessons.filter((l) => l.date === date).map((l) => (
            <div className="lesson" key={l.id}>
              <span className="lesson-time">{l.start}</span>
              <div>
                <div>{l.subject}</div>
                <div className="lesson-sub">{l.type} · {l.teacher}</div>
              </div>
            </div>
          ))}
        </div>
      ))}
    </>
  )
}
