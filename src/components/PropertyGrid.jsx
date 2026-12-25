import PropertyCard from './PropertyCard.jsx'

export default function PropertyGrid({ items, morph }) {
  return (
    <div className="grid">
      {items.map((item) => (
        <PropertyCard key={item.id} property={item} morph={morph} />
      ))}
    </div>
  )
}
