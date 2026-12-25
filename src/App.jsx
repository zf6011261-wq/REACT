import { createBrowserRouter, RouterProvider } from 'react-router'
import { ThemeProvider } from './context/ThemeContext.jsx'
import { UserDataProvider } from './context/UserDataContext.jsx'
import Layout from './components/Layout.jsx'
import HomePage from './pages/HomePage.jsx'
import CatalogPage from './pages/CatalogPage.jsx'
import MapPage from './pages/MapPage.jsx'
import PropertyPage from './pages/PropertyPage.jsx'
import FavoritesPage from './pages/FavoritesPage.jsx'
import MortgagePage from './pages/MortgagePage.jsx'
import AccountPage from './pages/AccountPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/catalog', element: <CatalogPage /> },
      { path: '/map', element: <MapPage /> },
      { path: '/property/:id', element: <PropertyPage /> },
      { path: '/favorites', element: <FavoritesPage /> },
      { path: '/mortgage', element: <MortgagePage /> },
      { path: '/account', element: <AccountPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])

export default function App() {
  return (
    <ThemeProvider>
      <UserDataProvider>
        <RouterProvider router={router} />
      </UserDataProvider>
    </ThemeProvider>
  )
}
