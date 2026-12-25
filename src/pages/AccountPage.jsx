import { useState } from 'react'
import { Link } from 'react-router'
import Photo from '../components/Photo.jsx'
import { useUserData } from '../context/UserDataContext.jsx'
import { demoApplication } from '../data/account.js'
import { findProperty } from '../data/properties.js'
import { usePageTitle } from '../hooks/usePageTitle.js'
import { formatDate, formatPrice } from '../lib/format.js'

function Viewings() {
  const { viewings, cancelViewing } = useUserData()
  const sorted = [...viewings].sort((a, b) => `${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`))

  return (
    <section className="panel account-viewings">
      <h2>Просмотры</h2>
      {sorted.length === 0 && (
        <p className="muted">Записей нет. Выберите время на странице любого объекта.</p>
      )}
      <ul className="viewings">
        {sorted.map((viewing) => {
          const property = findProperty(viewing.propertyId)
          if (!property) return null
          return (
            <li key={viewing.id}>
              <Photo id={property.photos[0]} sizes="96px" />
              <div>
                <Link to={`/property/${property.id}`} viewTransition><strong>{property.title}</strong></Link>
                <p className="muted">{formatDate(viewing.date)}, {viewing.time}</p>
              </div>
              <button
                type="button"
                className="button button-text"
                onClick={() => cancelViewing(viewing.id)}
                aria-label={`Отменить просмотр: ${property.title}`}
              >
                Отменить
              </button>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

function Application() {
  const property = findProperty(demoApplication.propertyId)
  return (
    <section className="panel">
      <h2>Заявка на ипотеку</h2>
      <p className="muted">{demoApplication.bank}, {property.title}, {formatPrice(property.price)}</p>
      <ol className="steps">
        {demoApplication.steps.map((step, i) => (
          <li
            key={step}
            data-state={i < demoApplication.done ? 'done' : i === demoApplication.done ? 'current' : 'next'}
            aria-current={i === demoApplication.done ? 'step' : undefined}
          >
            {step}
          </li>
        ))}
      </ol>
    </section>
  )
}

const PROFILE_FIELDS = [
  { name: 'name', label: 'Имя', type: 'text', autoComplete: 'name' },
  { name: 'phone', label: 'Телефон', type: 'tel', autoComplete: 'tel' },
  { name: 'email', label: 'Эл. почта', type: 'email', autoComplete: 'email' },
  { name: 'city', label: 'Город', type: 'text', autoComplete: 'address-level2' },
]

function Profile() {
  const { profile, setProfile } = useUserData()
  const [saved, setSaved] = useState(false)

  const onSubmit = (event) => {
    event.preventDefault()
    setProfile(Object.fromEntries(new FormData(event.currentTarget)))
    setSaved(true)
  }

  return (
    <section className="panel">
      <h2>Личные данные</h2>
      <form className="profile" onSubmit={onSubmit} onChange={() => setSaved(false)}>
        {PROFILE_FIELDS.map(({ label, ...field }) => (
          <label key={field.name} className="field">
            <span>{label}</span>
            <input className="input" required defaultValue={profile[field.name]} {...field} />
          </label>
        ))}
        <button type="submit" className="button button-primary">Сохранить</button>
        <p className="muted" role="status">{saved && 'Сохранено в этом браузере'}</p>
      </form>
    </section>
  )
}

export default function AccountPage() {
  usePageTitle('Личный кабинет')
  const { profile, favorites, viewings } = useUserData()

  return (
    <div className="container page">
      <h1>Здравствуйте, {profile.name.split(' ')[0]}</h1>
      <p className="lead">
        Это демонстрационный кабинет: данные хранятся только в вашем браузере и никуда не отправляются.
      </p>

      <div className="stats">
        <Link to="/favorites" viewTransition><strong>{favorites.length}</strong> в избранном</Link>
        <p><strong>{viewings.length}</strong> назначено просмотров</p>
        <p><strong>{demoApplication.done} из {demoApplication.steps.length}</strong> шагов по ипотеке</p>
      </div>

      <div className="account">
        <Viewings />
        <Application />
        <Profile />
      </div>
    </div>
  )
}
