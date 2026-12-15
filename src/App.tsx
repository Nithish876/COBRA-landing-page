import React, { useEffect } from 'react';
import { Layout } from './components/layout/Layout';
import { HeroSection } from './components/hero/HeroSection';
import { ServicesPage } from './pages/ServicesPage';
import { ProductsPage } from './pages/ProductsPage';
import { SecuritySection } from './pages/SecuritySection';
import { PrivacyPage } from './pages/PrivacyPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { TermsAndConditionsPage } from './pages/TermsAndConditionsPage';
import { DeleteAccountPage } from './pages/DeleteAccountPage';
import { useThemeStore } from './stores/useThemeStore';
import { resolvePageFromLocation, useNavStore } from './stores/useNavStore';

export const App: React.FC = () => {
  const initThemeListener = useThemeStore((state) => state.initThemeListener);
  const currentPage = useNavStore((state) => state.currentPage);

  useEffect(() => {
    const cleanup = initThemeListener();
    return cleanup;
  }, [initThemeListener]);

  // Update browser tab title for dedicated legal / deletion routes
  useEffect(() => {
    if (currentPage === 'elno-privacy' || currentPage === 'privacy-policy') {
      document.title = 'Privacy Policy | COBRA ELDIDI NOTE';
    } else if (
      currentPage === 'elno-t&c' ||
      currentPage === 'elnoo-t&c' ||
      currentPage === 'terms-and-conditions'
    ) {
      document.title = 'Terms & Conditions | COBRA ELDIDI NOTE';
    } else if (
      currentPage === 'elno-account-deletion' ||
      currentPage === 'delete-account'
    ) {
      document.title = 'Delete Your COBRA Account | COBRA ELDIDI NOTE';
    } else {
      document.title = 'COBRA';
    }
  }, [currentPage]);

  // Sync with URL path & hash on initial load, popstate, and hashchange
  useEffect(() => {
    const syncFromUrl = () => {
      const targetPage = resolvePageFromLocation();
      const state = useNavStore.getState();
      if (targetPage !== state.currentPage) {
        state.setCurrentPage(targetPage, false);
      }
    };

    syncFromUrl();
    window.addEventListener('hashchange', syncFromUrl);
    window.addEventListener('popstate', syncFromUrl);
    return () => {
      window.removeEventListener('hashchange', syncFromUrl);
      window.removeEventListener('popstate', syncFromUrl);
    };
  }, []);

  // Render the current page separately
  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'services':
        return <ServicesPage />;
      case 'products':
      case 'modules':
        return <ProductsPage />;
      case 'security':
        return <SecuritySection />;
      case 'privacy':
        return <PrivacyPage />;
      case 'elno-privacy':
      case 'privacy-policy':
        return <PrivacyPolicyPage />;
      case 'elno-t&c':
      case 'elnoo-t&c':
      case 'terms-and-conditions':
        return <TermsAndConditionsPage />;
      case 'elno-account-deletion':
      case 'delete-account':
        return <DeleteAccountPage />;
      case 'about':
        return <AboutPage />;
      case 'contact':
        return <ContactPage />;
      case 'home':
      default:
        return (
          <section id="home" className="page-section hero-section-wrapper">
            <HeroSection />
          </section>
        );
    }
  };

  return (
    <Layout>
      <div key={currentPage} className="single-page-container fade-in-page">
        {renderCurrentPage()}
      </div>
    </Layout>
  );
};

export default App;
