import { useEffect, useMemo } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { MapContainer, Marker, Popup, TileLayer, useMap } from 'react-leaflet'
import { Link } from 'react-router'
import { formatArea, formatPrice, formatRooms, formatShortPrice } from '../lib/format.js'
import Photo from './Photo.jsx'

const priceIcon = (price) =>
  L.divIcon({ className: 'price-marker', html: `<span>${formatShortPrice(price)}</span>`, iconSize: [0, 0] })

/** Подгоняет карту под текущий набор объектов. */
function FitBounds({ items }) {
  const map = useMap()
  useEffect(() => {
    if (items.length === 0) return
    map.fitBounds(items.map((item) => item.coords), { padding: [60, 60], maxZoom: 13 })
  }, [map, items])
  return null
}

export default function LeafletMap({ items, popups = true, scrollWheelZoom = true }) {
  const markers = useMemo(() => items.map((item) => ({ item, icon: priceIcon(item.price) })), [items])

  return (
    <MapContainer center={[38.9, 69.8]} zoom={7} minZoom={5} scrollWheelZoom={scrollWheelZoom}>
      <TileLayer
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        maxZoom={19}
      />
      <FitBounds items={items} />
      {markers.map(({ item, icon }) => (
        <Marker key={item.id} position={item.coords} icon={icon} title={item.title} alt={`${item.title}, ${formatPrice(item.price)}`}>
          {popups && (
            <Popup minWidth={230} maxWidth={230} autoPanPadding={[20, 20]}>
              <Link to={`/property/${item.id}`} className="map-popup" viewTransition>
                <Photo id={item.photos[0]} sizes="230px" />
                <strong>{formatPrice(item.price)}</strong>
                <span>{item.title}</span>
                <span className="muted">{formatRooms(item.rooms)}, {formatArea(item.area)}</span>
              </Link>
            </Popup>
          )}
        </Marker>
      ))}
    </MapContainer>
  )
}
