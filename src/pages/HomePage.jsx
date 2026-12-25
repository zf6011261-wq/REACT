import { Link, useNavigate } from 'react-router'
import Icon from '../components/Icon.jsx'
import MortgageCalculator from '../components/MortgageCalculator.jsx'
import Photo from '../components/Photo.jsx'
import PropertyCard from '../components/PropertyCard.jsx'
import { photos } from '../data/photos.js'
import { cities, findProperty, properties, TYPES } from '../data/properties.js'
import { usePageTitle } from '../hooks/usePageTitle.js'
import { formatObjects } from '../lib/format.js'

const CATEGORY_PHOTOS = { house: photos.timberHouse, apartment: photos.glassFlats, villa: photos.villaBrick }
const FEATURED = ['villa-lazurit', 'dom-chinor', 'kvartira-rudaki', 'villa-kayrakkum', 'dom-gissar'].map(findProperty)

export default function HomePage() {
  usePageTitle()
  const navigate = useNavigate()

  const onSearch = (event) => {
    event.preventDefault()
    const params = new URLSearchParams()
    for (const [key, value] of new FormData(event.currentTarget)) {
      if (value.trim()) params.set(key, value.trim())
    }
    navigate(`/catalog?${params}`, { viewTransition: true })
  }

  return (
    <>
      <section className="hero">
        <Photo id={photos.duskHouse} eager className="hero-photo" />
        <div className="container hero-content">
          <h1>Дом, в который хочется возвращаться</h1>
          <p>Дома, квартиры и виллы от Худжанда до Хорога с ценами в сомони.</p>
          <form className="hero-search" role="search" onSubmit={onSearch}>
            <label>
              <span>Название или город</span>
              <input name="q" type="search" list="cities" placeholder="Например, Душанбе" />
              <datalist id="cities">
                {cities.map((city) => <option key={city} value={city} />)}
              </datalist>
            </label>
            <label>
              <span>Тип жилья</span>
              <select name="type">
                <option value="">Любой</option>
                {Object.entries(TYPES).map(([value, { one }]) => <option key={value} value={value}>{one}</option>)}
              </select>
            </label>
            <button type="submit" className="button button-primary">
              <Icon name="search" /> Найти
            </button>
          </form>
        </div>
      </section>

      <section className="container section">
        <h2>Что вы ищете?</h2>
        <div className="categories">
          {Object.entries(TYPES).map(([type, { many }]) => (
            <Link key={type} to={`/catalog?type=${type}`} className="category" viewTransition>
              <Photo id={CATEGORY_PHOTOS[type]} sizes="(min-width: 720px) 33vw, 100vw" />
              <span className="category-label">
                <strong>{many}</strong>
                {formatObjects(properties.filter((item) => item.type === type).length)}
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="container section">
        <div className="section-head">
          <h2>Рекомендуем посмотреть</h2>
          <Link to="/catalog" className="text-link" viewTransition>Весь каталог</Link>
        </div>
        <div className="featured">
          {FEATURED.map((item, i) => <PropertyCard key={item.id} property={item} large={i === 0} />)}
        </div>
      </section>

      <section className="container section">
        <div className="section-head">
          <div>
            <h2>Сколько платить в месяц?</h2>
            <p className="muted">Подвигайте ползунки, расчёт обновится сразу.</p>
          </div>
        </div>
        <MortgageCalculator />
      </section>
    </>
  )
}
