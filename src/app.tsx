// src/app.tsx
import { useEffect, useState } from 'react';
import { useLocation, Routes, Route } from 'react-router-dom';
import { LocaleProvider } from './context/LocaleContext';

// Layout components
import Navbar from './components/layout/navbar';
import Footer from './components/layout/footer';
import ChatWidget from './components/common/chat-widget';
import ErrorBoundary from './components/common/error-boundary';

// Pages
import Home from './pages/home';
import HowItWorks from './pages/howitworks';
import GetPaid from './pages/getpaid';
import SendPayments from './pages/sendpayments';
import FAQ from './pages/faq';
import PrivacyPolicy from './pages/privacy-policy';
import TermsOfService from './pages/terms-of-service';
import EndUserLicenseAgreement from './pages/end-user-license-agreement';
import DeleteAccount from './pages/delete-account';
import Ecommerce from './pages/ecommerce';
import Provision from './pages/provision';
import ApiDocs from './pages/api-docs';
import Marketplace from './pages/marketplace';
import SecurePayments from './pages/secure-payments';
import Nft from './pages/nft';
import Shariah from './pages/shariah';

// Declare gtag on window
declare global {
  interface Window {
    gtag?: (...args: any[]) => void;
  }
}

function App() {
  const location = useLocation();
  const [platform, setPlatform] = useState<'ios' | 'android' | 'telegram' | 'farcaster' | 'browser'>('browser');
  const isApiDocs = location.pathname === '/api-docs';

  // Reset scroll position when navigating between routes
  useEffect(() => {
    if (location.hash) {
      const elementId = location.hash.replace('#', '');
      const timer = setTimeout(() => {
        const element = document.getElementById(elementId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }

        window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      }, 100);
      return () => clearTimeout(timer);
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [location.pathname, location.hash]);

  // Track page views on route change
  useEffect(() => {
    if (typeof window.gtag !== 'undefined') {
      window.gtag('event', 'page_view', {
        page_path: location.pathname + location.search,
        page_location: window.location.href,
        page_title: document.title
      });
    }
  }, [location]);
  
  return (
    <LocaleProvider>
    <div className="flex flex-col min-h-screen bg-white">
      {!isApiDocs && <Navbar />}
      <main className="flex-grow">
        <ErrorBoundary key={location.pathname}>
          <Routes>
            <Route path="/" element={<Home platform={platform} onPlatformChange={setPlatform} />} />
            <Route path="/how-it-works" element={<HowItWorks />} />
            <Route path="/get-paid" element={<GetPaid />} />
            <Route path="/send-payments" element={<SendPayments />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/end-user-license-agreement" element={<EndUserLicenseAgreement />} />
            <Route path="/terms-of-service" element={<TermsOfService />} />
            <Route path="/delete-account" element={<DeleteAccount />} />
            <Route path="/e-commerce" element={<Ecommerce />} />
            <Route path="/marketplace" element={<Marketplace />} />
            <Route path="/shariah" element={<Shariah />} />
            <Route path="/nft" element={<Nft />} />
            <Route path="/secure-payments" element={<SecurePayments />} />
            <Route path="/provision" element={<Provision />} />
            <Route path="/api-docs" element={<ApiDocs />} />
          </Routes>
        </ErrorBoundary>
      </main>
      {!isApiDocs && <Footer platform={platform} />}
      {!isApiDocs && <ChatWidget />}
    </div>
    </LocaleProvider>
  );
}

export default App;
