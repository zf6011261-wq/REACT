import { useId, useState } from 'react'
import { formatNumber, formatPrice, pluralize } from '../lib/format.js'
import { calculateMortgage, DEFAULT_TERMS } from '../lib/mortgage.js'

function Slider({ label, value, display, onChange, min, max, step }) {
  const id = useId()
  const fill = ((value - min) / (max - min)) * 100
  return (
    <div className="slider">
      <label htmlFor={id}>{label}</label>
      <output htmlFor={id}>{display}</output>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={display}
        style={{ '--fill': `${fill}%` }}
        onChange={(event) => onChange(Number(event.target.value))}
      />
    </div>
  )
}

/** Если передана цена объекта, она фиксирована и ползунок цены не нужен. */
export default function MortgageCalculator({ price: fixedPrice }) {
  const [price, setPrice] = useState(1_500_000)
  const [terms, setTerms] = useState(DEFAULT_TERMS)
  const set = (key) => (value) => setTerms((prev) => ({ ...prev, [key]: value }))

  const result = calculateMortgage({ price: fixedPrice ?? price, ...terms })
  const loanShare = (result.loan / result.total) * 100

  return (
    <div className="mortgage">
      <div className="mortgage-inputs">
        {fixedPrice === undefined && (
          <Slider label="Стоимость жилья" value={price} display={formatPrice(price)} min={200_000} max={15_000_000} step={50_000} onChange={setPrice} />
        )}
        <Slider
          label="Первоначальный взнос"
          value={terms.downPercent}
          display={`${formatPrice(result.downPayment)} (${terms.downPercent}%)`}
          min={10}
          max={90}
          step={5}
          onChange={set('downPercent')}
        />
        <Slider label="Срок" value={terms.years} display={pluralize(terms.years, ['год', 'года', 'лет'])} min={1} max={30} step={1} onChange={set('years')} />
        <Slider label="Ставка, годовых" value={terms.rate} display={`${terms.rate.toLocaleString('ru-RU')}%`} min={0} max={36} step={0.5} onChange={set('rate')} />
      </div>

      <div className="mortgage-result">
        <p>Ежемесячный платёж</p>
        <p className="mortgage-monthly">{formatNumber(result.monthly)} <small>TJS</small></p>
        <div className="mortgage-bar" aria-hidden="true">
          <span style={{ inlineSize: `${loanShare}%` }} />
        </div>
        <dl>
          <div><dt><i className="dot dot-loan" />Сумма кредита</dt><dd>{formatPrice(result.loan)}</dd></div>
          <div><dt><i className="dot" />Переплата</dt><dd>{formatPrice(result.overpayment)}</dd></div>
          <div><dt>Всего банку</dt><dd>{formatPrice(result.total)}</dd></div>
        </dl>
        <p className="mortgage-note">Предварительный расчёт. Точные условия назовёт банк.</p>
      </div>
    </div>
  )
}
