import { useState } from 'react'
import { TYPES } from '../data/properties.js'
import DebouncedInput from './DebouncedInput.jsx'
import Icon from './Icon.jsx'

const TYPE_OPTIONS = [
  { value: '', label: 'Все' },
  ...Object.entries(TYPES).map(([value, { many }]) => ({ value, label: many })),
]
const ROOM_OPTIONS = [
  { value: '', label: 'Любое' },
  ...[2, 3, 4, 5].map((n) => ({ value: String(n), label: `${n}+` })),
]

function Segmented({ legend, name, options, value, onChange }) {
  return (
    <fieldset className="field">
      <legend>{legend}</legend>
      <div className="segmented">
        {options.map((option) => (
          <label key={option.value}>
            <input
              type="radio"
              name={name}
              checked={value === option.value}
              onChange={() => onChange(option.value)}
            />
            <span>{option.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}

function Range({ legend, minKey, maxKey, filters, setFilter, from, to }) {
  return (
    <fieldset className="field">
      <legend>{legend}</legend>
      <div className="range">
        <DebouncedInput
          digitsOnly
          className="input"
          placeholder={from}
          aria-label={`${legend}, от`}
          value={filters[minKey]}
          onCommit={(value) => setFilter(minKey, value)}
        />
        <DebouncedInput
          digitsOnly
          className="input"
          placeholder={to}
          aria-label={`${legend}, до`}
          value={filters[maxKey]}
          onCommit={(value) => setFilter(maxKey, value)}
        />
      </div>
    </fieldset>
  )
}

export default function Filters({ filters, setFilter, reset, activeCount }) {
  const [open, setOpen] = useState(false)

  return (
    <section className="filters" aria-label="Поиск и фильтры">
      <div className="filters-top">
        <label className="search">
          <Icon name="search" />
          <DebouncedInput
            type="search"
            placeholder="Название или город"
            aria-label="Поиск по названию и городу"
            value={filters.q}
            onCommit={(value) => setFilter('q', value)}
          />
        </label>
        <button
          type="button"
          className="button button-outline filters-toggle"
          aria-expanded={open}
          aria-controls="filters-panel"
          onClick={() => setOpen(!open)}
        >
          <Icon name="filter" />
          Фильтры{activeCount > 0 && ` (${activeCount})`}
        </button>
      </div>

      <div className="filters-panel" id="filters-panel" data-open={open}>
        <div className="filters-inner">
          <Segmented legend="Тип жилья" name="type" options={TYPE_OPTIONS} value={filters.type} onChange={(v) => setFilter('type', v)} />
          <Segmented legend="Комнат" name="rooms" options={ROOM_OPTIONS} value={filters.rooms} onChange={(v) => setFilter('rooms', v)} />
          <Range legend="Цена, TJS" minKey="priceMin" maxKey="priceMax" from="от 480 тыс." to="до 15 млн" filters={filters} setFilter={setFilter} />
          <Range legend="Площадь, м²" minKey="areaMin" maxKey="areaMax" from="от 38" to="до 820" filters={filters} setFilter={setFilter} />
          <button type="button" className="button button-text" onClick={reset} disabled={activeCount === 0}>
            Сбросить
          </button>
        </div>
      </div>
    </section>
  )
}
