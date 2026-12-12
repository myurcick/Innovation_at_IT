import { useEffect, useRef, useState } from 'react';
import { useAppData } from '../context/appData';
import { GROUP_NAME } from '../data/mockData';
import { DAY_NAMES } from '../utils/dates';
import { WIDGET_CATALOG } from '../components/widgets/catalog';
import Modal from '../components/Modal';

const DAY_OPTIONS = [1, 2, 3, 4, 5, 6];

// «+ Додати ДВВС»: власні вибіркові дисципліни, видимі лише цьому студенту
function AddDvvsModal({ onClose }) {
  const { addDvvs } = useAppData();
  const [form, setForm] = useState({ subject: '', day: 1, start: '10:10', end: '11:30', week: 'all', link: '' });
  const [error, setError] = useState('');

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    if (!form.subject.trim()) return setError('Вкажіть назву дисципліни');
    if (form.start >= form.end) return setError('Час завершення має бути пізніше початку');
    addDvvs({
      subject: form.subject.trim(),
      day: Number(form.day),
      start: form.start,
      end: form.end,
      week: form.week,
      link: form.link.trim(),
      type: 'ДВВС',
      teacher: '',
    });
    onClose();
  };

  return (
    <Modal title="Додати ДВВС" onClose={onClose}>
      <form onSubmit={submit}>
        <label className="field">
          <span>Назва дисципліни</span>
          <input className="ios-input" value={form.subject} onChange={set('subject')} autoFocus placeholder="Напр. Основи UX-дизайну" />
        </label>
        <label className="field">
          <span>День тижня</span>
          <select className="ios-input" value={form.day} onChange={set('day')}>
            {DAY_OPTIONS.map((d) => <option key={d} value={d}>{DAY_NAMES[d]}</option>)}
          </select>
        </label>
        <div className="field-row">
          <label className="field">
            <span>Початок</span>
            <input type="time" className="ios-input" value={form.start} onChange={set('start')} />
          </label>
          <label className="field">
            <span>Кінець</span>
            <input type="time" className="ios-input" value={form.end} onChange={set('end')} />
          </label>
        </div>
        <label className="field">
          <span>Тижні</span>
          <select className="ios-input" value={form.week} onChange={set('week')}>
            <option value="all">Щотижня</option>
            <option value="num">Чисельник</option>
            <option value="den">Знаменник</option>
          </select>
        </label>
        <label className="field">
          <span>Посилання на Zoom / Teams (необов’язково)</span>
          <input type="url" className="ios-input" value={form.link} onChange={set('link')} placeholder="https://…" />
        </label>
        {error && <p className="form-error" role="alert">{error}</p>}
        <button type="submit" className="ios-btn">Додати до розкладу</button>
        <p className="hint">ДВВС бачите лише ви — на цьому пристрої.</p>
      </form>
    </Modal>
  );
}

function WidgetMenuModal({ onClose }) {
  const { widgets, addWidget } = useAppData();
  return (
    <Modal title="Додати віджет" onClose={onClose}>
      {WIDGET_CATALOG.map((w) => {
        const added = widgets.includes(w.id);
        return (
          <button
            key={w.id}
            type="button"
            className="widget-option"
            disabled={added}
            onClick={() => {
              addWidget(w.id);
              onClose();
            }}
          >
            <span>
              <span className="option-title">{w.title}</span>
              <span className="option-desc">{w.description}</span>
            </span>
            <span className="option-mark" aria-hidden="true">{added ? '✓' : '+'}</span>
          </button>
        );
      })}
    </Modal>
  );
}

export default function DashboardPage() {
  const { widgets, layout, subgroup, setSubgroup } = useAppData();
  const gridRef = useRef(null);
  const [cols, setCols] = useState(3);
  const hasWidgets = widgets.length > 0;

  // Кількість колонок сітки (залежить від ширини екрана) — щоб обмежити ширину віджета
  useEffect(() => {
    const el = gridRef.current;
    if (!el) return undefined;
    const calc = () => setCols(Math.max(1, getComputedStyle(el).gridTemplateColumns.split(' ').length));
    calc();
    const ro = new ResizeObserver(calc);
    ro.observe(el);
    return () => ro.disconnect();
  }, [hasWidgets]);

  const [menuOpen, setMenuOpen] = useState(false);
  const [dvvsOpen, setDvvsOpen] = useState(false);

  return (
    <div className="fade-in">
      {/* Верхня панель: група, підгрупа, ДВВС і «+» */}
      <div className="dash-toolbar">
        <div className="group-info">
          <h1>{GROUP_NAME}</h1>
          <span>Дашборд групи</span>
        </div>
        <div className="toolbar-controls">
          <div className="seg" role="group" aria-label="Підгрупа">
            {[1, 2].map((n) => (
              <button
                key={n}
                type="button"
                aria-pressed={subgroup === n}
                className={subgroup === n ? 'active' : ''}
                onClick={() => setSubgroup(n)}
              >
                Підгрупа {n}
              </button>
            ))}
          </div>
          <button type="button" className="btn-chip" onClick={() => setDvvsOpen(true)}>
            + Додати ДВВС
          </button>
          <button
            type="button"
            className="btn-plus-header"
            onClick={() => setMenuOpen(true)}
            aria-label="Додати віджет"
            title="Додати віджет"
          >
            +
          </button>
        </div>
      </div>

      {widgets.length === 0 ? (
        <div className="empty-state">
          <p>Усі блоки приховано.</p>
          <button type="button" className="btn small" onClick={() => setMenuOpen(true)}>Додати блок</button>
        </div>
      ) : (
        <div className="dashboard-grid" ref={gridRef}>
          {widgets.map((id) => {
            const entry = WIDGET_CATALOG.find((w) => w.id === id);
            if (!entry) return null;
            const size = layout[id] || {};
            return (
              <div
                key={id}
                className="widget-slot"
                data-widget-id={id}
                style={{ gridColumn: `span ${Math.min(size.w || 1, cols)}`, height: size.h || undefined }}
              >
                <entry.Component />
              </div>
            );
          })}
        </div>
      )}

      {menuOpen && <WidgetMenuModal onClose={() => setMenuOpen(false)} />}
      {dvvsOpen && <AddDvvsModal onClose={() => setDvvsOpen(false)} />}
    </div>
  );
}
