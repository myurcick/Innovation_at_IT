import { useGroupData } from '../../data/GroupDataContext'
import useNow from '../../hooks/useNow'
import { getCurrent, lessonProgress } from '../../utils/lessons'

export default function CurrentLessonWidget() {
  const { schedule } = useGroupData()
  const now = useNow()
  const lesson = getCurrent(schedule, now)

  if (!lesson) {
    return <div className="w-empty"><strong>Зараз пар немає</strong>Час перепочити</div>
  }
  return (
    <>
      <div className="live">Триває</div>
      <div className="w-big">{lesson.subject}</div>
      <p className="w-meta">{lesson.start}–{lesson.end} · {lesson.type}<br />{lesson.teacher}</p>
      <div className="progress"><i style={{ width: `${lessonProgress(lesson, now) * 100}%` }} /></div>
      {lesson.link && (
        <a className="btn btn--small" href={lesson.link} target="_blank" rel="noreferrer">Відкрити Zoom</a>
      )}
    </>
  )
}
