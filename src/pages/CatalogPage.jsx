import { useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import EmptyState from '../components/EmptyState.jsx'
import Filters from '../components/Filters.jsx'
import PropertyGrid from '../components/PropertyGrid.jsx'
import { properties } from '../data/properties.js'
import { usePageTitle } from '../hooks/usePageTitle.js'
import { applyFilters, FILTER_KEYS, readFilters, SORT_OPTIONS } from '../lib/filters.js'
import { formatObjects } from '../lib/format.js'

export default function CatalogPage() {
  usePageTitle('Каталог')
  const [params, setParams] = useSearchParams()
  const [resetCount, setResetCount] = useState(0)

  const filters = readFilters(params)
  const items = applyFilters(properties, filters)
  const activeCount = FILTER_KEYS.filter((key) => filters[key]).length
  const options = { replace: true, preventScrollReset: true }

  const setFilter = (key, value) => {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, options)
  }

  const reset = () => {
    setParams(filters.sort ? { sort: filters.sort } : {}, options)
    setResetCount((n) => n + 1)
  }

  return (
    <div className="container page">
      <h1>Каталог недвижимости</h1>
      <Filters key={resetCount} filters={filters} setFilter={setFilter} reset={reset} activeCount={activeCount} />

      <div className="results-bar">
        <p role="status">Найдено: {formatObjects(items.length)}</p>
        <div className="results-actions">
          {items.length > 0 && <Link to={`/map?${params}`} className="text-link" viewTransition>Показать на карте</Link>}
          <select
            className="input"
            aria-label="Сортировка"
            value={filters.sort}
            onChange={(event) => setFilter('sort', event.target.value)}
          >
            {SORT_OPTIONS.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
          </select>
        </div>
      </div>

      {items.length > 0 ? (
        <PropertyGrid items={items} />
      ) : (
        <EmptyState title="Ничего не нашлось" text="Попробуйте расширить диапазон цены или убрать часть фильтров.">
          <button type="button" className="button button-primary" onClick={reset}>Сбросить фильтры</button>
        </EmptyState>
      )}
    </div>
  )
}
