import { Link, useViewTransitionState } from 'react-router'
import { TYPES } from '../data/properties.js'
import { formatArea, formatPrice, formatRooms } from '../lib/format.js'
import FavoriteButton from './FavoriteButton.jsx'
import Photo from './Photo.jsx'

/** morph — фото плавно «перелетает» из карточки на страницу объекта. */
export default function PropertyCard({ property, large = false, morph = true }) {
  const to = `/property/${property.id}`
  const isTransitioning = useViewTransitionState(to)

  return (
    <article className={large ? 'card card-large' : 'card'}>
      <Photo
        id={property.photos[0]}
        alt={property.title}
        sizes={large ? '(min-width: 900px) 66vw, 100vw' : '(min-width: 1100px) 33vw, (min-width: 640px) 50vw, 100vw'}
        className="card-photo"
        style={morph && isTransitioning ? { viewTransitionName: 'property-photo' } : undefined}
      />
      <FavoriteButton property={property} />
      <div className="card-body">
        <p className="card-price">{formatPrice(property.price)}</p>
        <h3 className="card-title">
          <Link to={to} viewTransition>{property.title}</Link>
        </h3>
        <p className="muted">{TYPES[property.type].one}, {property.city}</p>
        <p className="card-specs">
          <span>{formatRooms(property.rooms)}</span>
          <span>{formatArea(property.area)}</span>
          {property.land && <span>{property.land} сот.</span>}
        </p>
      </div>
    </article>
  )
}
