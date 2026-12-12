import { useState } from 'react';
import { useAppData } from '../context/appData';
import { DAY_NAMES, DAY_SHORT, deadlineInfo, toISODate } from '../utils/dates';

const DAY_OPTIONS = [1, 2, 3, 4, 5, 6];
const WEEK_LABEL = { all: 'щотижня', num: 'чисельник', den: 'знаменник' };

const emptyLesson = { subject: '', type: 'Лекція', teacher: '', day: 1, start: '08:30', end: '09:50', link: '', subgroup: 0, week: 'all' };

function LessonForm() {
  const { addLesson } = useAppData();
  const [f, setF] = useState(emptyLesson);
  const [error, setError] = useState('');
  const set = (key) => (e) => setF((s) => ({ ...s, [key]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    if (!f.subject.trim()) return setError('Вкажіть предмет');
    if (f.start >= f.end) return setError('Час завершення має бути пізніше початку');
    addLesson({ ...f, subject: f.subject.trim(), day: Number(f.day), subgroup: Number(f.subgroup), link: f.link.trim() });
    setF(emptyLesson);
    setError('');
  };

  return (
    <form className="panel" onSubmit={submit}>
      <h3 className="panel-title">Додати пару</h3>
      <input className="ios-input" placeholder="Предмет" aria-label="Предмет" value={f.subject} onChange={set('subject')} />
      <div className="field-row">
        <select className="ios-input" aria-label="Тип" value={f.type} onChange={set('type')}>
          <option>Лекція</option>
          <option>Практика</option>
          <option>Лабораторна</option>
        </select>
        <input className="ios-input" placeholder="Викладач" aria-label="Викладач" value={f.teacher} onChange={set('teacher')} />
      </div>
      <div className="field-row">
        <select className="ios-input" aria-label="День" value={f.day} onChange={set('day')}>
          {DAY_OPTIONS.map((d) => <option key={d} value={d}>{DAY_NAMES[d]}</option>)}
        </select>
        <input type="time" className="ios-input" aria-label="Початок" value={f.start} onChange={set('start')} />
        <input type="time" className="ios-input" aria-label="Кінець" value={f.end} onChange={set('end')} />
      </div>
      <div className="field-row">
        <select className="ios-input" aria-label="Підгрупа" value={f.subgroup} onChange={set('subgroup')}>
          <option value={0}>Уся група</option>
          <option value={1}>Підгрупа 1</option>
          <option value={2}>Підгрупа 2</option>
        </select>
        <select className="ios-input" aria-label="Тижні" value={f.week} onChange={set('week')}>
          <option value="all">Щотижня</option>
          <option value="num">Чисельник</option>
          <option value="den">Знаменник</option>
        </select>
      </div>
      <input type="url" className="ios-input" placeholder="Лінк Zoom / Teams" aria-label="Лінк Zoom або Teams" value={f.link} onChange={set('link')} />
      {error && <p className="form-error" role="alert">{error}</p>}
      <button type="submit" className="ios-btn secondary">Зберегти</button>
    </form>
  );
}

function DeadlineForm() {
  const { addDeadline } = useAppData();
  const [f, setF] = useState({ title: '', subject: '', dueDate: toISODate(new Date()), methodUrl: '' });
  const [error, setError] = useState('');
  const set = (key) => (e) => setF((s) => ({ ...s, [key]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    if (!f.title.trim()) return setError('Вкажіть опис дедлайну');
    if (!f.dueDate) return setError('Вкажіть дату');
    addDeadline({ ...f, title: f.title.trim(), subject: f.subject.trim(), methodUrl: f.methodUrl.trim() });
    setF((s) => ({ ...s, title: '', subject: '', methodUrl: '' }));
    setError('');
  };

  return (
    <form className="panel" onSubmit={submit}>
      <h3 className="panel-title">Додати дедлайн</h3>
      <input className="ios-input" placeholder="Опис (напр. Лабораторна №4)" aria-label="Опис" value={f.title} onChange={set('title')} />
      <input className="ios-input" placeholder="Предмет" aria-label="Предмет" value={f.subject} onChange={set('subject')} />
      <input type="date" className="ios-input" aria-label="Дата здачі" value={f.dueDate} onChange={set('dueDate')} />
      <input type="url" className="ios-input" placeholder="Посилання на методичку (необов’язково)" aria-label="Посилання на методичку" value={f.methodUrl} onChange={set('methodUrl')} />
      {error && <p className="form-error" role="alert">{error}</p>}
      <button type="submit" className="ios-btn secondary">Опублікувати</button>
    </form>
  );
}

export default function AdminPage() {
  const { schedule, deadlines, removeLesson, removeDeadline, resetDemoData } = useAppData();
  const sortedLessons = [...schedule].sort((a, b) => a.day - b.day || a.start.localeCompare(b.start));
  const sortedDeadlines = [...deadlines].sort((a, b) => a.dueDate.localeCompare(b.dueDate));

  return (
    <div className="fade-in admin">
      <div className="admin-forms">
        <LessonForm />
        <DeadlineForm />
      </div>

      <div className="admin-forms">
        <section className="panel">
          <h3 className="panel-title">Розклад ({sortedLessons.length})</h3>
          <ul className="admin-list">
            {sortedLessons.map((l) => (
              <li key={l.id}>
                <span>
                  <strong>{DAY_SHORT[l.day]} {l.start}</strong> · {l.subject}
                  <small> {l.type}{l.subgroup ? ` · підгр. ${l.subgroup}` : ''} · {WEEK_LABEL[l.week]}</small>
                </span>
                <button type="button" className="icon-btn" onClick={() => removeLesson(l.id)} aria-label={`Видалити ${l.subject}`}>×</button>
              </li>
            ))}
          </ul>
        </section>

        <section className="panel">
          <h3 className="panel-title">Дедлайни ({sortedDeadlines.length})</h3>
          <ul className="admin-list">
            {sortedDeadlines.map((d) => (
              <li key={d.id}>
                <span>
                  <strong>{d.title}</strong>
                  <small> {d.subject} · {deadlineInfo(d.dueDate).label}</small>
                </span>
                <button type="button" className="icon-btn" onClick={() => removeDeadline(d.id)} aria-label={`Видалити ${d.title}`}>×</button>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <p className="hint">Зміни зберігаються лише у вашому браузері — до підключення бекенда студенти їх не побачать.</p>
      <button type="button" className="link-quiet" onClick={resetDemoData}>Скинути до демо-даних</button>
    </div>
  );
}
