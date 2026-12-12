import { useRef, useState } from 'react';
import { useAppData } from '../../context/appData';
import useNow from '../../hooks/useNow';
import { DAY_NAMES, PARITY_LABEL, addDays, deadlineInfo, parseTime, weekParity } from '../../utils/dates';
import { joinLabel } from '../../utils/links';
import { careerCards, facultyNews, resources, sharedNotes } from '../../data/mockData';
import { DocIcon, GripIcon, ResizeIcon, VideoIcon } from '../icons';

/* =========================================
   Спільна «картка» віджета
========================================= */

// `title` може бути текстом або <select> (як у «Шаблонах і літературі»)
// Перетягування за «≡» (порядок) і куток ◢ (ширина в колонках + висота).
// З клавіатури: стрілки на «≡» міняють порядок.
function WidgetCard({ id, title, children }) {
  const { removeWidget, layout, setWidgetSize, moveWidget, moveWidgetBy } = useAppData();
  const [dragging, setDragging] = useState(false);
  const resizeRef = useRef(null);
  const cardRef = useRef(null);

  // --- порядок ---
  const onDragStart = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
  };
  const onDragMove = (e) => {
    if (!dragging) return;
    const target = document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-widget-id]');
    const targetId = target?.getAttribute('data-widget-id');
    if (targetId && targetId !== id) moveWidget(id, targetId);
  };
  const onDragEnd = () => setDragging(false);
  const onGripKey = (e) => {
    const delta = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 }[e.key];
    if (!delta) return;
    e.preventDefault();
    moveWidgetBy(id, delta);
  };

  // --- розмір ---
  const onResizeStart = (e) => {
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    const slot = cardRef.current.parentElement;
    const grid = slot.parentElement;
    const cs = getComputedStyle(grid);
    const tracks = cs.gridTemplateColumns.split(' ').map(parseFloat);
    resizeRef.current = {
      x: e.clientX,
      y: e.clientY,
      w: layout[id]?.w || 1,
      h: slot.getBoundingClientRect().height,
      cols: tracks.length,
      step: tracks[0] + (parseFloat(cs.columnGap) || 24),
    };
  };
  const onResizeMove = (e) => {
    const s = resizeRef.current;
    if (!s) return;
    const w = Math.min(s.cols, Math.max(1, Math.round(s.w + (e.clientX - s.x) / s.step)));
    const h = Math.max(160, Math.round(s.h + (e.clientY - s.y)));
    setWidgetSize(id, { w, h });
  };
  const onResizeEnd = () => {
    resizeRef.current = null;
  };

  return (
    <section ref={cardRef} className={`widget-card${dragging ? ' dragging' : ''}`}>
      <div className="widget-header">
        {typeof title === 'string' ? <div className="widget-title">{title}</div> : title}
        <div className="widget-actions">
          <button
            type="button"
            className="icon-btn drag-handle"
            onPointerDown={onDragStart}
            onPointerMove={onDragMove}
            onPointerUp={onDragEnd}
            onPointerCancel={onDragEnd}
            onKeyDown={onGripKey}
            aria-label="Перемістити блок (перетягніть мишкою або натисніть стрілки)"
            title="Перетягніть, щоб змінити порядок"
          >
            <GripIcon />
          </button>
          <button
            type="button"
            className="icon-btn"
            onClick={() => removeWidget(id)}
            aria-label="Приховати блок"
            title="Приховати блок (повернути можна через «+»)"
          >
            ×
          </button>
        </div>
      </div>
      <div className="widget-body">{children}</div>
      <div
        className="resize-handle"
        onPointerDown={onResizeStart}
        onPointerMove={onResizeMove}
        onPointerUp={onResizeEnd}
        onPointerCancel={onResizeEnd}
        onDoubleClick={() => setWidgetSize(id, { w: 1, h: null })}
        title="Потягніть, щоб змінити розмір (подвійний клік — скинути)"
        aria-hidden="true"
      >
        <ResizeIcon />
      </div>
    </section>
  );
}

const byStart = (a, b) => parseTime(a.start) - parseTime(b.start);

/* =========================================
   Розклад занять
   — перемикач Сьогодні / Тиждень / Наступний тиждень (чисельник/знаменник)
   — індикатор активної пари + кнопка Zoom/Teams прямо у віджеті
   — фільтр підгрупи та особисті ДВВС
========================================= */

function JoinLink({ lesson, className = 'icon-link' }) {
  if (!lesson.link) return null;
  const label = joinLabel(lesson.link);
  return (
    <a
      className={className}
      href={lesson.link}
      target="_blank"
      rel="noopener noreferrer"
      title={`${label} — ${lesson.subject}`}
      aria-label={`${label}: ${lesson.subject}`}
    >
      <VideoIcon />
      {className === 'join-btn' && <span>{label}</span>}
    </a>
  );
}

function LessonRow({ lesson, state, onRemove }) {
  return (
    <div className={`lesson-row ${state}`}>
      <div className="lesson-time">
        <span>{lesson.start}</span>
        <span className="lesson-end">{lesson.end}</span>
      </div>
      <div className="lesson-main">
        <div className="lesson-subject">
          {lesson.subject}
          {lesson.isDvvs && <span className="badge accent">ДВВС</span>}
          {lesson.subgroup > 0 && <span className="badge">підгр. {lesson.subgroup}</span>}
        </div>
        <div className="lesson-meta">{[lesson.type, lesson.teacher].filter(Boolean).join(' • ')}</div>
      </div>
      <JoinLink lesson={lesson} />
      {onRemove && (
        <button
          type="button"
          className="icon-btn"
          onClick={onRemove}
          aria-label={`Видалити ${lesson.subject}`}
          title="Видалити"
        >
          ×
        </button>
      )}
    </div>
  );
}

const VIEWS = [
  { id: 'today', label: 'Сьогодні' },
  { id: 'week', label: 'Тиждень' },
  { id: 'next', label: 'Наступний тиждень' },
];

export function ScheduleWidget() {
  const { schedule, dvvs, subgroup, removeDvvs } = useAppData();
  const now = useNow();
  const [view, setView] = useState('today');

  const parity = weekParity(now);
  const nextParity = weekParity(addDays(now, 7));

  const mine = [...schedule, ...dvvs].filter((l) => l.subgroup === 0 || l.subgroup === subgroup);
  const forWeek = (p) => mine.filter((l) => l.week === 'all' || l.week === p);

  const minutes = now.getHours() * 60 + now.getMinutes();
  const todayLessons = forWeek(parity).filter((l) => l.day === now.getDay()).sort(byStart);
  const current = todayLessons.find((l) => parseTime(l.start) <= minutes && minutes < parseTime(l.end));
  const upcoming = todayLessons.find((l) => parseTime(l.start) > minutes);

  const stateOf = (l) => {
    if (l === current) return 'live';
    return parseTime(l.end) <= minutes ? 'past' : '';
  };

  const groupByDay = (list) =>
    [1, 2, 3, 4, 5, 6]
      .map((day) => ({ day, items: list.filter((l) => l.day === day).sort(byStart) }))
      .filter((g) => g.items.length > 0);

  const removable = (l) => (l.isDvvs ? () => removeDvvs(l.id) : undefined);

  let body;
  if (view === 'today') {
    body = todayLessons.length === 0 ? (
      <p className="empty-note">Сьогодні пар немає</p>
    ) : (
      todayLessons.map((l) => <LessonRow key={l.id} lesson={l} state={stateOf(l)} onRemove={removable(l)} />)
    );
  } else {
    const list = view === 'week' ? forWeek(parity) : forWeek(nextParity);
    const groups = groupByDay(list);
    body = groups.length === 0 ? (
      <p className="empty-note">Пар немає</p>
    ) : (
      groups.map((g) => (
        <div key={g.day} className="day-group">
          <div className="day-label">{DAY_NAMES[g.day]}</div>
          {g.items.map((l) => (
            <LessonRow
              key={l.id}
              lesson={l}
              state={view === 'week' && g.day === now.getDay() ? stateOf(l) : ''}
              onRemove={removable(l)}
            />
          ))}
        </div>
      ))
    );
  }

  const shownParity = view === 'next' ? nextParity : parity;

  return (
    <WidgetCard id="schedule" title="Розклад занять">
      <div className="seg" role="group" aria-label="Період розкладу">
        {VIEWS.map((v) => (
          <button
            key={v.id}
            type="button"
            aria-pressed={view === v.id}
            className={view === v.id ? 'active' : ''}
            onClick={() => setView(v.id)}
          >
            {v.label}
          </button>
        ))}
      </div>
      <div className="parity-line">
        {view === 'next' ? 'Наступний тиждень' : 'Цей тиждень'}:{' '}
        <strong>{PARITY_LABEL[shownParity]}</strong>
      </div>

      {current ? (
        <div className="live-banner">
          <div className="live-text">
            <span className="live-dot" aria-hidden="true" />
            <div>
              <div className="live-label">Зараз триває</div>
              <div className="live-subject">{current.subject}</div>
              <div className="live-meta">до {current.end}</div>
            </div>
          </div>
          <JoinLink lesson={current} className="join-btn" />
        </div>
      ) : (
        upcoming && (
          <div className="live-banner idle">
            <div className="live-text">
              <div>
                <div className="live-label">Далі о {upcoming.start}</div>
                <div className="live-subject">{upcoming.subject}</div>
              </div>
            </div>
            <JoinLink lesson={upcoming} className="join-btn" />
          </div>
        )
      )}

      <div className="lesson-list">{body}</div>
    </WidgetCard>
  );
}

/* =========================================
   Гарячі дедлайни: колірна терміновість + посилання на методичку
========================================= */

export function DeadlinesWidget() {
  const { deadlines } = useAppData();
  const now = useNow(60000);
  const sorted = [...deadlines].sort((a, b) => a.dueDate.localeCompare(b.dueDate));

  return (
    <WidgetCard id="deadlines" title="Гарячі дедлайни">
      <div className="deadline-list">
        {sorted.length === 0 && <p className="empty-note">Дедлайнів немає 🎉</p>}
        {sorted.map((d) => {
          const { level, label } = deadlineInfo(d.dueDate, now);
          return (
            <div key={d.id} className={`deadline-card ${level}`}>
              <div className="deadline-body">
                <p className="deadline-due">{label}</p>
                <p className="deadline-title">{d.title}</p>
                {d.subject && <p className="deadline-subject">{d.subject}</p>}
              </div>
              {d.methodUrl && (
                <a
                  className="method-btn"
                  href={d.methodUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Методичні вказівки до роботи"
                  aria-label={`Методичка: ${d.title}`}
                >
                  <DocIcon />
                  <span>Методичка</span>
                </a>
              )}
            </div>
          );
        })}
      </div>
    </WidgetCard>
  );
}

/* =========================================
   Особисті нотатки / чек-лист (зберігається на пристрої)
========================================= */

export function NotesWidget() {
  const { checklist, addTask, toggleTask, removeTask, note, setNote } = useAppData();
  const [text, setText] = useState('');

  const submit = (e) => {
    e.preventDefault();
    const value = text.trim();
    if (!value) return;
    addTask(value);
    setText('');
  };

  return (
    <WidgetCard id="notes" title="Мої нотатки / Чек-лист">
      <form className="task-form" onSubmit={submit}>
        <input
          className="ios-input"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Що треба зробити? (напр. запитати про залік)"
          aria-label="Нове завдання"
        />
        <button type="submit" className="btn small">Додати</button>
      </form>
      <ul className="task-list">
        {checklist.map((t) => (
          <li key={t.id} className={t.done ? 'done' : ''}>
            <label>
              <input type="checkbox" checked={t.done} onChange={() => toggleTask(t.id)} />
              <span>{t.text}</span>
            </label>
            <button type="button" className="icon-btn" onClick={() => removeTask(t.id)} aria-label={`Видалити «${t.text}»`}>
              ×
            </button>
          </li>
        ))}
      </ul>
      <textarea
        className="ios-input note-area"
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="Швидка нотатка…"
        aria-label="Швидка нотатка"
        rows={3}
      />
      <p className="hint">Нотатки зберігаються лише на цьому пристрої.</p>
    </WidgetCard>
  );
}

/* =========================================
   Шаблони та література
========================================= */

export function ResourcesWidget() {
  const [cat, setCat] = useState('templates');
  const select = (
    <select className="styled-select" value={cat} onChange={(e) => setCat(e.target.value)} aria-label="Категорія">
      <option value="templates">Шаблони документів</option>
      <option value="literature">Література</option>
    </select>
  );

  return (
    <WidgetCard id="resources" title={select}>
      <div className="link-list">
        {resources[cat].map((r) => (
          <a key={r.id} className="link-row" href={r.url} target="_blank" rel="noopener noreferrer">
            <span aria-hidden="true">{r.icon}</span> {r.title}
          </a>
        ))}
      </div>
    </WidgetCard>
  );
}

/* =========================================
   Спільні конспекти / новини факультету (опційний віджет)
========================================= */

export function SharedWidget() {
  const [tab, setTab] = useState('notes');
  const select = (
    <select className="styled-select" value={tab} onChange={(e) => setTab(e.target.value)} aria-label="Розділ">
      <option value="notes">Спільні конспекти потоку</option>
      <option value="news">Новини факультету</option>
    </select>
  );
  const items = tab === 'notes' ? sharedNotes : facultyNews;

  return (
    <WidgetCard id="shared" title={select}>
      <div className="link-list">
        {items.map((it) => (
          <div key={it.id} className="link-row static">
            <div>
              <div className="row-title">{it.title}</div>
              <div className="row-meta">{[it.meta, it.author].filter(Boolean).join(' • ')}</div>
            </div>
          </div>
        ))}
      </div>
      <p className="hint">Демо-вміст: у повній версії матеріали додаватимуть студенти потоку.</p>
    </WidgetCard>
  );
}

/* =========================================
   Кар’єра та події факультету (B2B Employer Branding, нативні картки)
========================================= */

export function CareerWidget() {
  return (
    <WidgetCard id="career" title="Кар’єра та події факультету">
      <div className="link-list">
        {careerCards.map((c) => (
          <div key={c.id} className="link-row static">
            <div>
              <div className="row-title">{c.title}</div>
              <div className="row-meta">{c.company} • {c.meta}</div>
            </div>
            <span className="badge">Партнер</span>
          </div>
        ))}
      </div>
      <p className="hint">Партнерські картки завжди позначені. Демо-вміст.</p>
    </WidgetCard>
  );
}
