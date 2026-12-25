import { Link } from 'react-router'
import EmptyState from '../components/EmptyState.jsx'
import PropertyGrid from '../components/PropertyGrid.jsx'
import { useUserData } from '../context/UserDataContext.jsx'
import { findProperty } from '../data/properties.js'
import { usePageTitle } from '../hooks/usePageTitle.js'

export default function FavoritesPage() {
  usePageTitle('Избранное')
  const { favorites } = useUserData()
  const items = favorites.map(findProperty).filter(Boolean)

  return (
    <div className="container page">
      <h1>Избранное</h1>
      {items.length > 0 ? (
        <PropertyGrid items={items} />
      ) : (
        <EmptyState title="Здесь пока пусто" text="Нажмите на сердечко на фото, и объект появится в этом списке.">
          <Link to="/catalog" className="button button-primary" viewTransition>Открыть каталог</Link>
        </EmptyState>
      )}
    </div>
  )
}
