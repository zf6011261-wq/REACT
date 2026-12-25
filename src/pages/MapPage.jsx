import { useMemo } from 'react'
import { Link, useSearchParams } from 'react-router'
import PropertyMap from '../components/PropertyMap.jsx'
import { properties, TYPES } from '../data/properties.js'
import { usePageTitle } from '../hooks/usePageTitle.js'
import { applyFilters, FILTER_KEYS, readFilters } from '../lib/filters.js'
import { formatObjects, formatPrice } from '../lib/format.js'

export default function MapPage() {
  usePageTitle('Карта')
  const [params] = useSearchParams()
  const items = useMemo(() => applyFilters(properties, readFilters(params)), [params])
  const isFiltered = FILTER_KEYS.some((key) => params.get(key))

  return (
    <div className="map-page">
      <aside className="map-list">
        <h1>Объекты на карте</h1>
        <p className="muted">
          {formatObjects(items.length)}
          {isFiltered && <> по вашим фильтрам. <Link to="/map" className="text-link">Показать все</Link></>}
        </p>
        <ul>
          {items.map((item) => (
            <li key={item.id}>
              <Link to={`/property/${item.id}`} viewTransition>
                <strong>{item.title}</strong>
                <span className="muted">{TYPES[item.type].one}, {item.city}</span>
                <span>{formatPrice(item.price)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </aside>
      <PropertyMap items={items} />
    </div>
  )
}
