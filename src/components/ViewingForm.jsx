import { useState } from 'react'
import { Link } from 'react-router'
import { useUserData } from '../context/UserDataContext.jsx'
import { daysFromToday, formatDate } from '../lib/format.js'

const TIMES = ['10:00', '11:00', '13:00', '14:00', '16:00', '18:00']

export default function ViewingForm({ propertyId }) {
  const { addViewing } = useUserData()
  const [saved, setSaved] = useState(null)

  const onSubmit = (event) => {
    event.preventDefault()
    const viewing = Object.fromEntries(new FormData(event.currentTarget))
    addViewing({ propertyId, ...viewing })
    setSaved(viewing)
  }

  if (saved) {
    return (
      <p className="viewing-done" role="status">
        Просмотр записан: {formatDate(saved.date)}, {saved.time}. Он сохранён в{' '}
        <Link to="/account" viewTransition>личном кабинете</Link>.
      </p>
    )
  }

  return (
    <form className="viewing" onSubmit={onSubmit}>
      <label className="field">
        <span>Дата</span>
        <input className="input" type="date" name="date" required min={daysFromToday(0)} defaultValue={daysFromToday(1)} />
      </label>
      <label className="field">
        <span>Время</span>
        <select className="input" name="time">
          {TIMES.map((time) => <option key={time}>{time}</option>)}
        </select>
      </label>
      <button type="submit" className="button button-primary">Записаться на просмотр</button>
    </form>
  )
}
