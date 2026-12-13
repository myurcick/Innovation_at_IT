import { useState } from 'react'
import FormRow from '../ui/FormRow'
import ItemList from './ItemList'
import { useGroupData } from '../../data/GroupDataContext'
import { toISO } from '../../utils/dates'
import { sortLessons } from '../../utils/lessons'

const empty = () => ({ subject: '', type: 'Лекція', date: toISO(new Date()), start: '09:00', end: '10:20', teacher: '', link: '' })

export default function ScheduleManager() {
  const { schedule, add, remove, isLoading } = useGroupData()
  const [form, setForm] = useState(empty)
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value })
  const save = async () => {
    if (await add('schedule', form)) setForm(empty())
  }

  return (
    <>
      <div className="section-title">Нова пара</div>
      <div className="group">
        <FormRow label="Предмет"><input className="input" value={form.subject} onChange={set('subject')} placeholder="Назва" /></FormRow>
        <FormRow label="Тип">
          <select className="ios-select" value={form.type} onChange={set('type')}>
            <option>Лекція</option><option>Практика</option><option>Лабораторна</option>
          </select>
        </FormRow>
        <FormRow label="Дата"><input className="input" type="date" value={form.date} onChange={set('date')} /></FormRow>
        <FormRow label="Початок"><input className="input" type="time" value={form.start} onChange={set('start')} /></FormRow>
        <FormRow label="Кінець"><input className="input" type="time" value={form.end} onChange={set('end')} /></FormRow>
        <FormRow label="Викладач"><input className="input" value={form.teacher} onChange={set('teacher')} placeholder="Прізвище І.П." /></FormRow>
        <FormRow label="Посилання"><input className="input" type="url" value={form.link} onChange={set('link')} placeholder="Zoom / Teams" /></FormRow>
      </div>
      <button className="btn btn--small" disabled={isLoading || !form.subject.trim() || form.end <= form.start} onClick={save}>Додати пару</button>
      <ItemList
        title="У розкладі"
        items={sortLessons(schedule)}
        describe={(l) => ({ primary: l.subject, secondary: `${l.date} · ${l.start}–${l.end} · ${l.type}` })}
        onDelete={(id) => remove('schedule', id)}
      />
    </>
  )
}
