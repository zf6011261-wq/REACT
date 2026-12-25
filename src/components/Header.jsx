import { Link, NavLink } from 'react-router'
import { useTheme } from '../context/ThemeContext.jsx'
import { useUserData } from '../context/UserDataContext.jsx'
import Icon from './Icon.jsx'

const LINKS = [
  { to: '/catalog', label: 'Каталог', icon: 'grid' },
  { to: '/map', label: 'Карта', icon: 'map' },
  { to: '/mortgage', label: 'Ипотека', icon: 'calculator' },
  { to: '/favorites', label: 'Избранное', icon: 'heart' },
  { to: '/account', label: 'Кабинет', icon: 'user' },
]

export default function Header() {
  const { theme, toggleTheme } = useTheme()
  const { favorites } = useUserData()

  return (
    <header className="header">
      <div className="container header-row">
        <Link to="/" className="logo" viewTransition aria-label="Dream Home, на главную">
          <img src="/favicon.svg" width="32" height="32" alt="" />
          Dream Home
        </Link>

        {/* На компьютере — меню в шапке, на телефоне — панель внизу экрана */}
        <nav className="nav" aria-label="Основное меню">
          {LINKS.map((link) => (
            <NavLink key={link.to} to={link.to} className="nav-link" viewTransition>
              <span className="nav-icon"><Icon name={link.icon} size={22} /></span>
              {link.label}
              {link.to === '/favorites' && favorites.length > 0 && (
                <span className="badge" key={favorites.length}>
                  {favorites.length}
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        <button
          type="button"
          className="icon-button"
          onClick={toggleTheme}
          aria-label={theme === 'dark' ? 'Включить светлую тему' : 'Включить тёмную тему'}
        >
          <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
        </button>
      </div>
    </header>
  )
}
