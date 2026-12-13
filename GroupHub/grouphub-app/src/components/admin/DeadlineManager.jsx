import { useState } from 'react'
import FormRow from '../ui/FormRow'
import ItemList from './ItemList'
import { useGroupData } from '../../data/GroupDataContext'
import { toISO } from '../../utils/dates'

const empty = () => ({ title: '', subject: '', due: toISO(new Date()) })

export default function DeadlineManager() {
  const { deadlines, add, remove, isLoading } = useGroupData()
  const [form, setForm] = useState(empty)
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value })
  const save = async () => {
    if (await add('deadlines', form)) setForm(empty())
  }

  return (
    <>
      <div className="section-title">Новий дедлайн</div>
      <div className="group">
        <FormRow label="Завдання"><input className="input" value={form.title} onChange={set('title')} placeholder="Лабораторна №3" /></FormRow>
        <FormRow label="Предмет"><input className="input" value={form.subject} onChange={set('subject')} placeholder="Назва" /></FormRow>
        <FormRow label="Здати до"><input className="input" type="date" value={form.due} onChange={set('due')} /></FormRow>
      </div>
      <button className="btn btn--small" disabled={isLoading || !form.title.trim()} onClick={save}>Опублікувати дедлайн</button>
      <ItemList
        title="Активні дедлайни"
        items={[...deadlines].sort((a, b) => a.due.localeCompare(b.due))}
        describe={(d) => ({ primary: d.title, secondary: `${d.due} · ${d.subject}` })}
        onDelete={(id) => remove('deadlines', id)}
      />
    </>
  )
}
