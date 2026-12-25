import { lazy, Suspense } from 'react'

// Leaflet загружается отдельно и только на страницах с картой
const LeafletMap = lazy(() => import('./LeafletMap.jsx'))

export default function PropertyMap(props) {
  return (
    <div className="map">
      <Suspense fallback={<p className="map-loading">Загружаем карту…</p>}>
        <LeafletMap {...props} />
      </Suspense>
    </div>
  )
}
