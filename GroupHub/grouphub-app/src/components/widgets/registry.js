import CurrentLessonWidget from './CurrentLessonWidget'
import NextLessonWidget from './NextLessonWidget'
import ScheduleWidget from './ScheduleWidget'
import DeadlinesWidget from './DeadlinesWidget'
import ResourcesWidget from './ResourcesWidget'

// Каталог віджетів: назва, підказка, іконка, стартовий розмір і сам компонент.
export const WIDGET_TYPES = {
  current: { title: 'Поточна пара', hint: 'Що триває просто зараз', icon: '🔴', color: '#ff453a', w: 340, h: 200, Component: CurrentLessonWidget },
  next: { title: 'Наступна пара', hint: 'Коли і де наступне заняття', icon: '⏭', color: '#0a84ff', w: 340, h: 150, Component: NextLessonWidget },
  schedule: { title: 'Розклад', hint: 'На сьогодні, 3 дні або тиждень', icon: '🗓', color: '#30d158', w: 340, h: 320, Component: ScheduleWidget },
  deadlines: { title: 'Дедлайни', hint: 'Що і коли здавати', icon: '⏰', color: '#ff9f0a', w: 340, h: 280, Component: DeadlinesWidget },
  resources: { title: 'Шаблони та література', hint: 'Документи й методички групи', icon: '📚', color: '#5e5ce6', w: 340, h: 280, Component: ResourcesWidget },
}
