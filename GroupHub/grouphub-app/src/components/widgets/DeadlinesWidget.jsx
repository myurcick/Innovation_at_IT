import { useGroupData } from '../../data/GroupDataContext'
import useNow from '../../hooks/useNow'
import { dayDiff } from '../../utils/dates'

const label = (d) => (d < 0 ? 'Прострочено' : d === 0 ? 'Сьогодні' : d === 1 ? 'Завтра' : `Через ${d} дн.`)

export default function DeadlinesWidget() {
  const { deadlines } = useGroupData()
  const now = useNow(60000)
  const list = [...deadlines].sort((a, b) => a.due.localeCompare(b.due))

  if (!list.length) return <div className="w-empty"><strong>Дедлайнів немає</strong>Можна видихнути</div>
  return list.map((d) => {
    const diff = dayDiff(d.due, now)
    return (
      <div key={d.id} className={`deadline ${diff <= 1 ? 'deadline--urgent' : ''}`}>
        <div className="deadline-when">{label(diff)}</div>
        <div>{d.title}</div>
        <div className="lesson-sub">{d.subject}</div>
      </div>
    )
  })
}
