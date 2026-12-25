import { useUserData } from '../context/UserDataContext.jsx'
import Icon from './Icon.jsx'

export default function FavoriteButton({ property, withLabel = false }) {
  const { isFavorite, toggleFavorite } = useUserData()
  const active = isFavorite(property.id)

  return (
    <button
      type="button"
      className={withLabel ? 'button button-outline favorite' : 'icon-button favorite favorite-float'}
      aria-pressed={active}
      aria-label={withLabel ? undefined : `В избранное: ${property.title}`}
      onClick={() => toggleFavorite(property.id)}
    >
      <Icon name="heart" />
      {withLabel && (active ? 'В избранном' : 'В избранное')}
    </button>
  )
}
