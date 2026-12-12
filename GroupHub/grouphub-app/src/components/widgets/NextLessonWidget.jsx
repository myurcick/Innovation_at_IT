import { useGroupData } from '../../data/GroupDataContext'
import useNow from '../../hooks/useNow'
import { dayDiff, formatDay } from '../../utils/dates'
import { getNext, minutesUntil } from '../../utils/lessons'

const when = (lesson, now) => {
  const days = dayDiff(lesson.date, now)
  if (days > 0) return days === 1 ? `Завтра о ${lesson.start}` : `${formatDay(lesson.date)}, ${lesson.start}`
  const m = minutesUntil(lesson, now)
  return m < 60 ? `Починається через ${m} хв` : `Сьогодні о ${lesson.start}`
}

export default function NextLessonWidget() {
  const { schedule } = useGroupData()
  const now = useNow()
  const lesson = getNext(schedule, now)

  if (!lesson) return <div className="w-empty"><strong>Далі пар немає</strong>У розкладі порожньо</div>
  return (
    <>
      <div className="w-big" style={{ fontSize: 24 }}>{lesson.subject}</div>
      <p className="w-meta">{when(lesson, now)}<br />{lesson.type} · {lesson.teacher}</p>
    </>
  )
}
