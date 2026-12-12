import { useState } from 'react';
import { mockSchedule, mockDeadlines } from '../../data/mockData';

const DragHandle = () => (
  <svg className="drag-handle" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M5 9h14M5 15h14" strokeLinecap="round"/>
  </svg>
);

export const CurrentLessonWidget = () => (
  <div className="widget-card">
    <div className="widget-header">
      <div className="widget-title">
        <div style={{width: 8, height: 8, backgroundColor: 'var(--accent-red)', borderRadius: '50%'}}></div>
        Поточна пара
      </div>
      <DragHandle />
    </div>
    
    <div style={{ flex: 1 }}>
      <h2 style={{ fontSize: '28px', fontWeight: '800', marginBottom: '8px' }}>{mockSchedule[0].subject}</h2>
      <p style={{ color: 'var(--text-muted)', fontSize: '15px' }}>
        {mockSchedule[0].time} <br/> {mockSchedule[0].teacher}
      </p>
    </div>
    <button className="btn" style={{ marginTop: '24px' }}>Відкрити Zoom</button>
  </div>
);

export const NextLessonWidget = () => (
  <div className="widget-card">
    <div className="widget-header">
      <div className="widget-title">Наступна пара</div>
      <DragHandle />
    </div>
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
      <h2 style={{ fontSize: '22px', fontWeight: '700', marginBottom: '8px' }}>{mockSchedule[1].subject}</h2>
      <p style={{ color: 'var(--text-muted)', fontSize: '15px' }}>
        {mockSchedule[1].time} • {mockSchedule[1].teacher}
      </p>
    </div>
  </div>
);

export const ScheduleWidget = () => {
  const [period, setPeriod] = useState('1day');
  return (
    <div className="widget-card">
      <div className="widget-header">
        <select className="styled-select" value={period} onChange={e => setPeriod(e.target.value)}>
          <option value="1day">На сьогодні</option>
          <option value="3days">На 3 дні</option>
          <option value="week">На тиждень</option>
        </select>
        <DragHandle />
      </div>
      <div style={{ flex: 1 }}>
        {mockSchedule.map(item => (
          <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid var(--border-color)' }}>
            <span style={{ color: 'var(--text-muted)', fontSize: '14px', fontWeight: '600' }}>{item.time.split(' - ')[0]}</span>
            <span style={{ fontWeight: '500' }}>{item.subject}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export const DeadlinesWidget = () => (
  <div className="widget-card">
    <div className="widget-header">
      <div className="widget-title">Дедлайни</div>
      <DragHandle />
    </div>
    <div style={{ flex: 1 }}>
      {mockDeadlines.map(d => (
        <div key={d.id} style={{ background: d.urgent ? 'rgba(239, 68, 68, 0.1)' : 'var(--bg-hover)', border: d.urgent ? '1px solid rgba(239, 68, 68, 0.2)' : 'none', padding: '16px', borderRadius: '12px', marginBottom: '12px' }}>
          <p style={{ color: d.urgent ? 'var(--accent-red)' : 'var(--text-muted)', fontSize: '12px', fontWeight: '700', textTransform: 'uppercase', marginBottom: '4px' }}>
            {d.due}
          </p>
          <p style={{ fontSize: '16px', fontWeight: '500' }}>{d.title}</p>
        </div>
      ))}
    </div>
  </div>
);

export const ResourcesWidget = () => {
  const [cat, setCat] = useState('templates');
  return (
    <div className="widget-card">
      <div className="widget-header">
        <select className="styled-select" value={cat} onChange={e => setCat(e.target.value)}>
          <option value="templates">Шаблони документів</option>
          <option value="literature">Література</option>
        </select>
        <DragHandle />
      </div>
      <div style={{ flex: 1, paddingTop: '8px' }}>
        <div style={{ padding: '12px 16px', background: 'var(--bg-hover)', borderRadius: '12px', marginBottom: '8px', cursor: 'pointer' }}>
          📄 Титулка (Word)
        </div>
        <div style={{ padding: '12px 16px', background: 'var(--bg-hover)', borderRadius: '12px', cursor: 'pointer' }}>
          📘 Методичка бази даних (PDF)
        </div>
      </div>
    </div>
  );
};