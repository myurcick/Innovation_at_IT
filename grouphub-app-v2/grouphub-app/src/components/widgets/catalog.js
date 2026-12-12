import {
  CareerWidget,
  DeadlinesWidget,
  NotesWidget,
  ResourcesWidget,
  ScheduleWidget,
  SharedWidget,
} from './Widgets';

// Каталог віджетів для меню «+»
export const WIDGET_CATALOG = [
  { id: 'deadlines', title: 'Гарячі дедлайни', description: 'Терміновість за кольором + методички', Component: DeadlinesWidget },
  { id: 'schedule', title: 'Розклад занять', description: 'Сьогодні / тиждень / чисельник-знаменник', Component: ScheduleWidget },
  { id: 'notes', title: 'Мої нотатки / Чек-лист', description: 'Особисті записи на цьому пристрої', Component: NotesWidget },
  { id: 'resources', title: 'Шаблони та література', description: 'Титулки, шаблони звітів, методички', Component: ResourcesWidget },
  { id: 'shared', title: 'Спільні конспекти / Новини', description: 'Матеріали потоку та новини факультету', Component: SharedWidget },
  { id: 'career', title: 'Кар’єра та події факультету', description: 'Стажування, воркшопи, хакатони', Component: CareerWidget },
];
