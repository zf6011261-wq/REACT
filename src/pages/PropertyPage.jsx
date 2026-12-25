import { useMemo } from 'react'
import { Link, useParams } from 'react-router'
import FavoriteButton from '../components/FavoriteButton.jsx'
import Gallery from '../components/Gallery.jsx'
import Icon from '../components/Icon.jsx'
import MortgageCalculator from '../components/MortgageCalculator.jsx'
import PropertyGrid from '../components/PropertyGrid.jsx'
import PropertyMap from '../components/PropertyMap.jsx'
import ViewingForm from '../components/ViewingForm.jsx'
import { findProperty, properties, TYPES } from '../data/properties.js'
import { usePageTitle } from '../hooks/usePageTitle.js'
import { formatArea, formatPrice } from '../lib/format.js'
import { calculateMortgage, DEFAULT_TERMS } from '../lib/mortgage.js'
import NotFoundPage from './NotFoundPage.jsx'

export default function PropertyPage() {
  const property = findProperty(useParams().id)
  if (!property) return <NotFoundPage />
  // key сбрасывает галерею и формы при переходе к другому объекту
  return <PropertyDetails key={property.id} property={property} />
}

function PropertyDetails({ property }) {
  usePageTitle(property.title)
  const mapItems = useMemo(() => [property], [property])
  const type = TYPES[property.type]
  const { monthly } = calculateMortgage({ price: property.price, ...DEFAULT_TERMS })

  const similar = properties
    .filter((item) => item.id !== property.id && item.type === property.type)
    .sort((a, b) => Math.abs(a.price - property.price) - Math.abs(b.price - property.price))
    .slice(0, 3)

  const specs = [
    ['Комнаты', property.rooms],
    ['Площадь', formatArea(property.area)],
    ['Санузлы', property.baths],
    property.land && ['Участок', `${property.land} сот.`],
    property.floor && ['Этаж', property.floor],
    ['Год постройки', property.year],
    ['Цена за м²', formatPrice(property.price / property.area)],
  ].filter(Boolean)

  return (
    <div className="container page">
      <nav className="breadcrumbs" aria-label="Навигация">
        <Link to="/catalog" viewTransition>Каталог</Link>
        <span aria-hidden="true">/</span>
        <Link to={`/catalog?type=${property.type}`} viewTransition>{type.many}</Link>
      </nav>

      <Gallery photos={property.photos} title={property.title} />

      <div className="property">
        <div className="property-main">
          <h1>{property.title}</h1>
          <p className="property-place"><Icon name="pin" /> {property.city}, {property.district}</p>

          <dl className="specs">
            {specs.map(([label, value]) => (
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>

          <h2>Об объекте</h2>
          <p className="property-text">{property.description}</p>
          <ul className="features">
            {property.features.map((feature) => <li key={feature}><Icon name="check" size={18} /> {feature}</li>)}
          </ul>
        </div>

        <aside className="property-side">
          <p className="property-price">{formatPrice(property.price)}</p>
          <p className="muted">
            В ипотеку около {formatPrice(monthly)} в месяц при взносе {DEFAULT_TERMS.downPercent}%
          </p>
          <ViewingForm propertyId={property.id} />
          <FavoriteButton property={property} withLabel />
        </aside>
      </div>

      <section className="section">
        <h2>Расположение</h2>
        <PropertyMap items={mapItems} popups={false} scrollWheelZoom={false} />
      </section>

      <section className="section">
        <h2>Расчёт ипотеки</h2>
        <MortgageCalculator price={property.price} />
      </section>

      <section className="section">
        <h2>Похожие предложения</h2>
        <PropertyGrid items={similar} morph={false} />
      </section>
    </div>
  )
}
