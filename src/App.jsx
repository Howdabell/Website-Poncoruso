import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Beranda from './pages/Beranda';
import ProfilDesa from './pages/ProfilDesa';
import Pemerintahan from './pages/Pemerintahan';
import LayananPublik from './pages/LayananPublik';
import PotensiWisata from './pages/PotensiWisata';
import BeritaPengumuman from './pages/BeritaPengumuman';

/* Scroll to top on route change */
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<Beranda />} />
        <Route path="/profil" element={<ProfilDesa />} />
        <Route path="/pemerintahan" element={<Pemerintahan />} />
        <Route path="/layanan" element={<LayananPublik />} />
        <Route path="/potensi-wisata" element={<PotensiWisata />} />
        <Route path="/berita" element={<BeritaPengumuman />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}
