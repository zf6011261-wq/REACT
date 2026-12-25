export const SORT_OPTIONS = [
  { value: '', label: 'Сначала рекомендуемые' },
  { value: 'price-asc', label: 'Сначала дешевле' },
  { value: 'price-desc', label: 'Сначала дороже' },
]

export const FILTER_KEYS = ['q', 'type', 'rooms', 'priceMin', 'priceMax', 'areaMin', 'areaMax']

const normalize = (text) => text.toLowerCase().replaceAll('ё', 'е').trim()

/** Фильтры живут в адресной строке: ссылкой на подборку можно поделиться. */
export function readFilters(params) {
  return Object.fromEntries([...FILTER_KEYS, 'sort'].map((key) => [key, params.get(key) ?? '']))
}

export function applyFilters(items, filters) {
  const words = normalize(filters.q).split(/\s+/).filter(Boolean)
  const min = (value) => Number(value) || 0
  const max = (value) => Number(value) || Infinity

  const result = items.filter((item) => {
    const haystack = normalize(`${item.title} ${item.city}`)
    return (
      words.every((word) => haystack.includes(word)) &&
      (!filters.type || item.type === filters.type) &&
      item.rooms >= min(filters.rooms) &&
      item.price >= min(filters.priceMin) &&
      item.price <= max(filters.priceMax) &&
      item.area >= min(filters.areaMin) &&
      item.area <= max(filters.areaMax)
    )
  })

  if (filters.sort === 'price-asc') result.sort((a, b) => a.price - b.price)
  if (filters.sort === 'price-desc') result.sort((a, b) => b.price - a.price)
  return result
}
