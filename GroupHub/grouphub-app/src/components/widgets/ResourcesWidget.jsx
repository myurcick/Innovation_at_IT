import { useState } from 'react'
import { useGroupData } from '../../data/GroupDataContext'

const CATEGORIES = { templates: 'Шаблони', literature: 'Література' }

export default function ResourcesWidget() {
  const { resources } = useGroupData()
  const [category, setCategory] = useState('templates')
  const list = resources.filter((r) => r.category === category)

  return (
    <>
      <div className="w-head">
        <select className="ios-select" value={category} onChange={(e) => setCategory(e.target.value)} aria-label="Категорія матеріалів">
          {Object.entries(CATEGORIES).map(([v, label]) => <option key={v} value={v}>{label}</option>)}
        </select>
      </div>
      {list.length === 0 && <div className="w-meta">Тут поки порожньо</div>}
      {list.map((r) => (
        <a key={r.id} className="res" href={r.url} target="_blank" rel="noreferrer">
          <span className="res-ico" style={{ background: category === 'templates' ? 'var(--blue)' : 'var(--orange)' }}>
            {category === 'templates' ? '📄' : '📘'}
          </span>
          <span className="row-main">
            <div className="row-title">{r.title}</div>
            <div className="row-sub">{r.format}</div>
          </span>
        </a>
      ))}
    </>
  )
}
