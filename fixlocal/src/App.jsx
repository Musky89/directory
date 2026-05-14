import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import HomePage from "./pages/HomePage.jsx";
import SearchPage from "./pages/SearchPage.jsx";
import ProviderPage from "./pages/ProviderPage.jsx";
import ForProsPage from "./pages/ForProsPage.jsx";
import DashboardPage from "./pages/DashboardPage.jsx";
import HowItWorksPage from "./pages/HowItWorksPage.jsx";
import TrustPage from "./pages/TrustPage.jsx";
import QuoteFlowPage from "./pages/QuoteFlowPage.jsx";
import OnboardingPage from "./pages/OnboardingPage.jsx";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/provider/:id" element={<ProviderPage />} />
        <Route path="/for-pros" element={<ForProsPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/how-it-works" element={<HowItWorksPage />} />
        <Route path="/trust" element={<TrustPage />} />
        <Route path="/quote" element={<QuoteFlowPage />} />
        <Route path="/onboarding" element={<OnboardingPage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
    </>
  );
}
