import { createContext, use } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import { demoUser, demoViewings } from '../data/account.js'

const UserDataContext = createContext(null)

export function UserDataProvider({ children }) {
  const [favorites, setFavorites] = useLocalStorage('favorites', [])
  const [viewings, setViewings] = useLocalStorage('viewings', demoViewings)
  const [profile, setProfile] = useLocalStorage('profile', demoUser)

  const value = {
    favorites,
    isFavorite: (id) => favorites.includes(id),
    toggleFavorite: (id) =>
      setFavorites((list) => (list.includes(id) ? list.filter((x) => x !== id) : [id, ...list])),
    viewings,
    addViewing: (viewing) =>
      setViewings((list) => [...list, { ...viewing, id: String(Date.now()) }]),
    cancelViewing: (id) => setViewings((list) => list.filter((v) => v.id !== id)),
    profile,
    setProfile,
  }

  return <UserDataContext value={value}>{children}</UserDataContext>
}

export const useUserData = () => use(UserDataContext)
