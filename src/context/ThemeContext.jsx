import { createContext, use, useEffect, useSyncExternalStore } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage.js'

const ThemeContext = createContext(null)
const query = window.matchMedia('(prefers-color-scheme: dark)')

function subscribe(callback) {
  query.addEventListener('change', callback)
  return () => query.removeEventListener('change', callback)
}

export function ThemeProvider({ children }) {
  // null — пользователь ещё не выбирал, следуем настройке системы
  const [choice, setChoice] = useLocalStorage('theme', null)
  const systemDark = useSyncExternalStore(subscribe, () => query.matches)
  const theme = choice ?? (systemDark ? 'dark' : 'light')

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  const toggleTheme = () => setChoice(theme === 'dark' ? 'light' : 'dark')

  return <ThemeContext value={{ theme, toggleTheme }}>{children}</ThemeContext>
}

export const useTheme = () => use(ThemeContext)
