import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { MainLayout } from './layouts/MainLayout'
import { DashboardPage } from './pages/DashboardPage'
import { HomePage } from './pages/HomePage'
import { HowItWorksPage } from './pages/HowItWorksPage'
import { OnboardingPage } from './pages/OnboardingPage'
import { ProviderLandingPage } from './pages/ProviderLandingPage'
import { ProviderProfilePage } from './pages/ProviderProfilePage'
import { QuoteFlowPage } from './pages/QuoteFlowPage'
import { SearchResultsPage } from './pages/SearchResultsPage'
import { TrustPage } from './pages/TrustPage'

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
          <Route path="onboarding" element={<OnboardingPage />} />
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="how-it-works" element={<HowItWorksPage />} />
          <Route path="trust" element={<TrustPage />} />
          <Route path="quote" element={<QuoteFlowPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
