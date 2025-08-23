import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { useAnalytics } from '../services/analytics';

export const DefaultLayout: React.FC = () => {
  const location = useLocation();
  const { trackPageView } = useAnalytics();

  useEffect(() => {
    trackPageView(location.pathname);
    
    window.scrollTo(0, 0);
  }, [location.pathname, trackPageView]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main id="main-content" className="flex-1 pt-16">
        <Outlet />
      </main>
      
      <Footer />
    </div>
  );
};

export default DefaultLayout;

