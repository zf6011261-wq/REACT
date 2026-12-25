import { useEffect, useState } from 'react'

const PREFIX = 'dream-home:'

function read(key, fallback) {
  try {
    const raw = localStorage.getItem(PREFIX + key)
    return raw === null ? fallback : JSON.parse(raw)
  } catch {
    return fallback
  }
}

/** Как useState, но значение хранится в localStorage и синхронизируется между вкладками. */
export function useLocalStorage(key, fallback) {
  const [value, setValue] = useState(() => read(key, fallback))

  useEffect(() => {
    try {
      localStorage.setItem(PREFIX + key, JSON.stringify(value))
    } catch {
      // Хранилище недоступно (например, приватный режим) — работаем без сохранения
    }
  }, [key, value])

  useEffect(() => {
    const onStorage = (event) => {
      if (event.key === PREFIX + key && event.newValue !== null) {
        setValue(JSON.parse(event.newValue))
      }
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [key])

  return [value, setValue]
}
