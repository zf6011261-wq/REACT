const number = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 0 })
const compact = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 2 })
const plural = new Intl.PluralRules('ru-RU')

export const formatNumber = (value) => number.format(value)

/** 1 250 000 TJS */
export const formatPrice = (value) => `${number.format(value)}\u00A0TJS`

/** 1,25 млн — для подписей на карте */
export const formatShortPrice = (value) =>
  value >= 1_000_000
    ? `${compact.format(value / 1_000_000)}\u00A0млн`
    : `${number.format(value / 1000)}\u00A0тыс.`

export const formatArea = (value) => `${number.format(value)}\u00A0м²`

/** pluralize(3, ['дом', 'дома', 'домов']) → «3 дома» */
export function pluralize(count, [one, few, many]) {
  const form = { one, few }[plural.select(count)] ?? many
  return `${number.format(count)}\u00A0${form}`
}

export const formatRooms = (count) => pluralize(count, ['комната', 'комнаты', 'комнат'])
export const formatObjects = (count) => pluralize(count, ['объект', 'объекта', 'объектов'])

/** Дата в формате ГГГГ-ММ-ДД по местному времени */
export function toISODate(date) {
  const pad = (n) => String(n).padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

export function daysFromToday(days) {
  const date = new Date()
  date.setDate(date.getDate() + days)
  return toISODate(date)
}

export const formatDate = (iso) =>
  new Date(`${iso}T00:00`).toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'long',
    weekday: 'short',
  })
