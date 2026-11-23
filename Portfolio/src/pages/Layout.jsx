import { Outlet, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer';
import Spacer from '../components/Spacer';
import { useEffect } from 'react';

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });

    const pageTitles = {
      '/': 'Milan Dhondt | Full Stack Developer',
      '/about': 'Over mij | Milan Dhondt',
      '/projects': 'Projecten | Milan Dhondt',
      '/contact': 'Contact | Milan Dhondt',
      '/verlanglijstje': 'Verlanglijstje | Milan Dhondt',
    };

    document.title = pageTitles[pathname] || 'Pagina niet gevonden | Milan Dhondt';
  }, [pathname]);

  return null;
};

export default function Layout() {
  return (
    <div>
      <ScrollToTop />
      <Navbar />
      <Spacer black={true} big={true} />
      <Outlet />
      <Footer />
    </div>
  );
}