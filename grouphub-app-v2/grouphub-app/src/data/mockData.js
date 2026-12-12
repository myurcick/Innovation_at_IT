import { addDays, toISODate } from '../utils/dates';

export const GROUP_NAME = 'ФЕІ-41с';

// Розклад. day: 1 = Пн … 6 = Сб. week: 'all' | 'num' (чисельник) | 'den' (знаменник).
// subgroup: 0 = для всієї групи, 1 / 2 = лише для підгрупи.
export const mockSchedule = [
  { id: 'l1', day: 1, start: '08:30', end: '09:50', subject: 'Алгоритми та структури даних', type: 'Лекція', teacher: 'Шевчук Н.П.', link: 'https://zoom.us/', week: 'all', subgroup: 0 },
  { id: 'l2', day: 1, start: '10:10', end: '11:30', subject: 'Бази даних', type: 'Лабораторна', teacher: 'Петренко І.В.', link: 'https://teams.microsoft.com/', week: 'all', subgroup: 1 },
  { id: 'l3', day: 1, start: '10:10', end: '11:30', subject: 'Веб-технології', type: 'Лабораторна', teacher: 'Коваленко О.І.', link: 'https://teams.microsoft.com/', week: 'all', subgroup: 2 },
  { id: 'l4', day: 2, start: '11:50', end: '13:10', subject: 'Веб-технології', type: 'Лекція', teacher: 'Коваленко О.І.', link: 'https://zoom.us/', week: 'all', subgroup: 0 },
  { id: 'l5', day: 2, start: '13:30', end: '14:50', subject: 'Бази даних', type: 'Практика', teacher: 'Петренко І.В.', link: 'https://teams.microsoft.com/', week: 'all', subgroup: 0 },
  { id: 'l6', day: 3, start: '10:10', end: '11:30', subject: 'Англійська мова', type: 'Практика', teacher: 'Мельник Т.Р.', link: 'https://meet.google.com/', week: 'num', subgroup: 0 },
  { id: 'l7', day: 3, start: '11:50', end: '13:10', subject: 'Операційні системи', type: 'Лекція', teacher: 'Бондар В.М.', link: 'https://zoom.us/', week: 'den', subgroup: 0 },
  { id: 'l8', day: 3, start: '13:30', end: '14:50', subject: 'Алгоритми та структури даних', type: 'Практика', teacher: 'Шевчук Н.П.', link: 'https://teams.microsoft.com/', week: 'all', subgroup: 0 },
  { id: 'l9', day: 4, start: '11:50', end: '13:10', subject: 'Бази даних', type: 'Лекція', teacher: 'Петренко І.В.', link: 'https://zoom.us/', week: 'all', subgroup: 0 },
  { id: 'l10', day: 4, start: '13:30', end: '14:50', subject: 'Веб-технології', type: 'Лабораторна', teacher: 'Коваленко О.І.', link: 'https://teams.microsoft.com/', week: 'all', subgroup: 1 },
  { id: 'l11', day: 4, start: '13:30', end: '14:50', subject: 'Бази даних', type: 'Лабораторна', teacher: 'Петренко І.В.', link: 'https://teams.microsoft.com/', week: 'all', subgroup: 2 },
  { id: 'l12', day: 5, start: '10:10', end: '11:30', subject: 'Операційні системи', type: 'Лабораторна', teacher: 'Бондар В.М.', link: 'https://teams.microsoft.com/', week: 'num', subgroup: 0 },
];

// Дедлайни задаються зсувом від сьогодні, щоб демо-дані не «застарівали».
const deadlineSeeds = [
  { id: 'd1', title: 'Лабораторна робота №2', subject: 'Веб-технології', offset: 0, methodUrl: 'https://example.com/methodichka/web-lab2.pdf' },
  { id: 'd2', title: 'Звіт з практики', subject: 'Бази даних', offset: 2, methodUrl: 'https://example.com/methodichka/db-practice.pdf' },
  { id: 'd3', title: 'Лабораторна робота №3', subject: 'Операційні системи', offset: 6, methodUrl: '' },
];

export function seedDeadlines() {
  const today = new Date();
  return deadlineSeeds.map(({ offset, ...rest }) => ({
    ...rest,
    dueDate: toISODate(addDays(today, offset)),
  }));
}

export const resources = {
  templates: [
    { id: 't1', title: 'Титулка (Word)', icon: '📄', url: 'https://example.com/templates/title-page.docx' },
    { id: 't2', title: 'Шаблон звіту до лабораторної (Word)', icon: '📄', url: 'https://example.com/templates/lab-report.docx' },
    { id: 't3', title: 'Шаблон курсової роботи (Word)', icon: '📄', url: 'https://example.com/templates/coursework.docx' },
  ],
  literature: [
    { id: 'b1', title: 'Методичка: бази даних (PDF)', icon: '📘', url: 'https://example.com/methodichka/db.pdf' },
    { id: 'b2', title: 'Методичка: веб-технології (PDF)', icon: '📘', url: 'https://example.com/methodichka/web.pdf' },
    { id: 'b3', title: 'Загальні посібники семестру', icon: '📚', url: 'https://example.com/books/' },
  ],
};

// «Обмін конспектами / Новини факультету» (опційний віджет)
export const sharedNotes = [
  { id: 's1', title: 'Конспект лекції: нормалізація БД', author: 'Софія', meta: 'Бази даних' },
  { id: 's2', title: 'Шпаргалка: HTTP та REST', author: 'Орест', meta: 'Веб-технології' },
  { id: 's3', title: 'Аудіозапис: алгоритми сортування', author: 'Діана', meta: 'Алгоритми та СД' },
];

export const facultyNews = [
  { id: 'n1', title: 'Зміни в розкладі: перенесення практики з ОС', meta: 'Деканат' },
  { id: 'n2', title: 'Відкрито запис на вибіркові дисципліни (ДВВС)', meta: 'Деканат' },
  { id: 'n3', title: 'Збори студради — п’ятниця, 15:00', meta: 'Студрада' },
];

// B2B Employer Branding: нативні картки партнерів (демо-вміст, без реальних компаній)
export const careerCards = [
  { id: 'c1', title: 'Стажування Junior Frontend', company: 'IT-компанія (приклад)', meta: 'Набір до 30 листопада' },
  { id: 'c2', title: 'Воркшоп: тестування веб-застосунків', company: 'IT-кластер (приклад)', meta: 'Онлайн • за реєстрацією' },
  { id: 'c3', title: 'Хакатон факультету', company: 'Партнери ФЕІ (приклад)', meta: 'Реєстрація команд відкрита' },
];
