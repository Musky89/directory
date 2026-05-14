import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { MainLayout } from './layouts/MainLayout'
import { DashboardPage } from './pages/DashboardPage'
import { HomePage } from './pages/HomePage'
import { ProviderLandingPage } from './pages/ProviderLandingPage'
import { ProviderProfilePage } from './pages/ProviderProfilePage'
import { SearchResultsPage } from './pages/SearchResultsPage'

function SearchResultsRoute() {
  const { search } = useLocation()
  return <SearchResultsPage key={search} />
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<HomePage />} />
          <Route path="search" element={<SearchResultsRoute />} />
          <Route path="p/:slug" element={<ProviderProfilePage />} />
          <Route path="for-providers" element={<ProviderLandingPage />} />
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
