import { daysFromToday } from '../lib/format.js'

export const demoUser = {
  name: 'Фаррух Назаров',
  phone: '+992 00 000 00 00',
  email: 'farrukh@example.com',
  city: 'Душанбе',
}

export const demoViewings = [
  { id: 'demo-1', propertyId: 'villa-lazurit', date: daysFromToday(2), time: '11:00' },
  { id: 'demo-2', propertyId: 'kvartira-panorama', date: daysFromToday(5), time: '16:00' },
]

export const demoApplication = {
  bank: 'Демо-банк',
  propertyId: 'kvartira-panorama',
  steps: ['Анкета отправлена', 'Документы проверены', 'Оценка объекта', 'Решение банка'],
  done: 2,
}
