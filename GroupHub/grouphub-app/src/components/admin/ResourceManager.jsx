import { useState } from 'react'
import FormRow from '../ui/FormRow'
import ItemList from './ItemList'
import { useGroupData } from '../../data/GroupDataContext'

const empty = () => ({ category: 'templates', title: '', format: 'PDF', url: '' })

export default function ResourceManager() {
  const { resources, add, remove, isLoading } = useGroupData()
  const [form, setForm] = useState(empty)
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value })
  const save = async () => {
    if (await add('resources', form)) setForm(empty())
  }

  return (
    <>
      <div className="section-title">Новий матеріал</div>
      <div className="group">
        <FormRow label="Розділ">
          <select className="ios-select" value={form.category} onChange={set('category')}>
            <option value="templates">Шаблони</option><option value="literature">Література</option>
          </select>
        </FormRow>
        <FormRow label="Назва"><input className="input" value={form.title} onChange={set('title')} placeholder="Назва документа" /></FormRow>
        <FormRow label="Формат"><input className="input" value={form.format} onChange={set('format')} placeholder="PDF, Word…" /></FormRow>
        <FormRow label="Посилання"><input className="input" type="url" value={form.url} onChange={set('url')} placeholder="https://" /></FormRow>
      </div>
      <button className="btn btn--small" disabled={isLoading || !form.title.trim()} onClick={save}>Додати матеріал</button>
      <ItemList
        title="Матеріали групи"
        items={resources}
        describe={(r) => ({ primary: r.title, secondary: `${r.category === 'templates' ? 'Шаблон' : 'Література'} · ${r.format}` })}
        onDelete={(id) => remove('resources', id)}
      />
    </>
  )
}
