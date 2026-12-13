import { addDays, toHHMM, toISO } from '../utils/dates.js'

// Демо-дані: перші пари прив'язані до поточного часу, щоб віджети одразу були «живими».
export function createSeed() {
  const now = new Date()
  const at = (min) => toHHMM(new Date(now.getTime() + min * 60000))
  const day = (n) => toISO(addDays(now, n))
  return {
    schedule: [
      { id: 's1', date: day(0), start: at(-30), end: at(50), subject: 'Веб-технології', type: 'Лекція', teacher: 'Коваленко О.І.', link: 'https://zoom.us' },
      { id: 's2', date: day(0), start: at(70), end: at(150), subject: 'Бази даних', type: 'Практика', teacher: 'Петренко І.В.', link: 'https://teams.microsoft.com' },
      { id: 's3', date: day(1), start: '09:00', end: '10:20', subject: 'Алгоритми', type: 'Лекція', teacher: 'Мельник Т.С.', link: '' },
      { id: 's4', date: day(1), start: '10:40', end: '12:00', subject: 'Англійська мова', type: 'Практика', teacher: 'Шевченко Н.П.', link: '' },
      { id: 's5', date: day(2), start: '11:50', end: '13:10', subject: 'Веб-технології', type: 'Лабораторна', teacher: 'Коваленко О.І.', link: '' },
      { id: 's6', date: day(4), start: '13:30', end: '14:50', subject: 'Бази даних', type: 'Лекція', teacher: 'Петренко І.В.', link: '' },
    ],
    deadlines: [
      { id: 'd1', title: 'Лабораторна робота №2', subject: 'Веб-технології', due: day(0) },
      { id: 'd2', title: 'Звіт з практики', subject: 'Бази даних', due: day(3) },
      { id: 'd3', title: 'Курсова: вступ і план', subject: 'Алгоритми', due: day(6) },
    ],
    resources: [
      { id: 'r1', category: 'templates', title: 'Титульна сторінка', format: 'Word', url: '#' },
      { id: 'r2', category: 'templates', title: 'Бланк звіту з лабораторної', format: 'Word', url: '#' },
      { id: 'r3', category: 'literature', title: 'Методичка з баз даних', format: 'PDF', url: '#' },
      { id: 'r4', category: 'literature', title: 'Основи веб-розробки', format: 'PDF', url: '#' },
    ],
  }
}
