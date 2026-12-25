import { Link } from 'react-router'
import EmptyState from '../components/EmptyState.jsx'
import { usePageTitle } from '../hooks/usePageTitle.js'

export default function NotFoundPage() {
  usePageTitle('Страница не найдена')

  return (
    <div className="container page">
      <EmptyState title="Такой страницы нет" text="Возможно, объект сняли с публикации или в адресе опечатка.">
        <Link to="/catalog" className="button button-primary" viewTransition>Перейти в каталог</Link>
      </EmptyState>
    </div>
  )
}
