import { useEffect } from 'react'

export function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} — Dream Home` : 'Dream Home — Каталог недвижимости'
  }, [title])
}
