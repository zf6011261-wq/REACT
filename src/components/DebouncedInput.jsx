import { useEffect, useEffectEvent, useRef, useState } from 'react'

/**
 * Поле с собственным черновиком: набор текста не тормозит и не теряет символы,
 * а наружу значение уходит через короткую паузу.
 */
export default function DebouncedInput({ value, onCommit, digitsOnly = false, ...props }) {
  const [draft, setDraft] = useState(value)
  const committed = useRef(value)

  const commit = useEffectEvent((next) => {
    committed.current = next
    onCommit(next)
  })

  // Значение изменилось снаружи (сброс фильтров, кнопка «Назад»)
  useEffect(() => {
    if (value !== committed.current) {
      committed.current = value
      setDraft(value)
    }
  }, [value])

  useEffect(() => {
    if (draft === committed.current) return
    const timer = setTimeout(() => commit(draft), 250)
    return () => clearTimeout(timer)
  }, [draft])

  // Числа показываем с пробелами между разрядами: 1 500 000
  const shown = digitsOnly ? draft.replace(/\B(?=(\d{3})+$)/g, ' ') : draft

  return (
    <input
      {...props}
      inputMode={digitsOnly ? 'numeric' : undefined}
      value={shown}
      onChange={(event) =>
        setDraft(digitsOnly ? event.target.value.replace(/\D/g, '').slice(0, 10) : event.target.value)
      }
    />
  )
}
