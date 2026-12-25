import { Link } from 'react-router'
import { TYPES } from '../data/properties.js'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-row">
        <div>
          <p className="footer-title">Dream Home</p>
          <p className="muted">
            Демонстрационный проект. Объекты и цены вымышлены, фотографии взяты с Unsplash.
          </p>
        </div>
        <nav aria-label="Разделы каталога" className="footer-links">
          {Object.entries(TYPES).map(([type, { many }]) => (
            <Link key={type} to={`/catalog?type=${type}`}>{many}</Link>
          ))}
          <Link to="/map">Карта</Link>
          <Link to="/mortgage">Ипотека</Link>
        </nav>
      </div>
    </footer>
  )
}
