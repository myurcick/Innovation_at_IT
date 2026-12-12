import useLocalStorage from '../hooks/useLocalStorage';
import { mockSchedule, seedDeadlines } from '../data/mockData';
import { uid } from '../utils/links';
import { AppDataContext } from './appData';

// Zero-Config Onboarding: одразу готовий пресет «Гарячі дедлайни» + «Розклад занять»
const DEFAULT_WIDGETS = ['deadlines', 'schedule'];

const K = (name) => `grouphub:${name}`;

export default function AppDataProvider({ children }) {
  const [widgets, setWidgets] = useLocalStorage(K('widgets'), DEFAULT_WIDGETS);
  const [layout, setLayout] = useLocalStorage(K('layout'), {});
  const [subgroup, setSubgroup] = useLocalStorage(K('subgroup'), 1);
  const [schedule, setSchedule] = useLocalStorage(K('schedule'), mockSchedule);
  const [deadlines, setDeadlines] = useLocalStorage(K('deadlines'), seedDeadlines);
  const [dvvs, setDvvs] = useLocalStorage(K('dvvs'), []);
  const [checklist, setChecklist] = useLocalStorage(K('checklist'), []);
  const [note, setNote] = useLocalStorage(K('note'), '');
  const [proInterest, setProInterest] = useLocalStorage(K('pro-interest'), false);

  const value = {
    // віджети дашборду
    widgets,
    addWidget: (id) => setWidgets((w) => (w.includes(id) ? w : [...w, id])),
    removeWidget: (id) => setWidgets((w) => w.filter((x) => x !== id)),
    resetWidgets: () => {
      setWidgets(DEFAULT_WIDGETS);
      setLayout({});
    },

    // розміри віджетів: { [id]: { w: кількість колонок, h: висота в px } }
    layout,
    setWidgetSize: (id, size) => setLayout((l) => ({ ...l, [id]: { ...l[id], ...size } })),

    // порядок віджетів (перетягування мишкою / стрілками з клавіатури)
    moveWidget: (id, targetId) =>
      setWidgets((w) => {
        const from = w.indexOf(id);
        const to = w.indexOf(targetId);
        if (from < 0 || to < 0 || from === to) return w;
        const next = [...w];
        next.splice(from, 1);
        next.splice(to, 0, id);
        return next;
      }),
    moveWidgetBy: (id, delta) =>
      setWidgets((w) => {
        const i = w.indexOf(id);
        const j = i + delta;
        if (i < 0 || j < 0 || j >= w.length) return w;
        const next = [...w];
        [next[i], next[j]] = [next[j], next[i]];
        return next;
      }),

    // підгрупа
    subgroup,
    setSubgroup,

    // розклад (редагує староста)
    schedule,
    addLesson: (lesson) => setSchedule((s) => [...s, { ...lesson, id: uid() }]),
    removeLesson: (id) => setSchedule((s) => s.filter((l) => l.id !== id)),

    // дедлайни (редагує староста)
    deadlines,
    addDeadline: (d) => setDeadlines((list) => [...list, { ...d, id: uid() }]),
    removeDeadline: (id) => setDeadlines((list) => list.filter((d) => d.id !== id)),

    // особисті ДВВС студента
    dvvs,
    addDvvs: (course) => setDvvs((list) => [...list, { ...course, id: uid(), isDvvs: true, subgroup: 0 }]),
    removeDvvs: (id) => setDvvs((list) => list.filter((c) => c.id !== id)),

    // особисті нотатки / чек-лист
    checklist,
    addTask: (text) => setChecklist((list) => [...list, { id: uid(), text, done: false }]),
    toggleTask: (id) => setChecklist((list) => list.map((t) => (t.id === id ? { ...t, done: !t.done } : t))),
    removeTask: (id) => setChecklist((list) => list.filter((t) => t.id !== id)),
    note,
    setNote,

    // інтерес до Pro (smoke-тест гіпотези BH1)
    proInterest,
    markProInterest: () => setProInterest(true),

    // скидання демо-даних розкладу й дедлайнів
    resetDemoData: () => {
      setSchedule(mockSchedule);
      setDeadlines(seedDeadlines());
    },
  };

  return <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>;
}
