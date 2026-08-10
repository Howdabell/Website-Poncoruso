import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { AdminProvider } from './context/AdminContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Beranda from './pages/Beranda';
import ProfilDesa from './pages/ProfilDesa';
import Pemerintahan from './pages/Pemerintahan';
import LayananPublik from './pages/LayananPublik';
import PotensiWisata from './pages/PotensiWisata';
import BeritaPengumuman from './pages/BeritaPengumuman';
import BeritaDetail from './pages/BeritaDetail';

import AdminLogin from './admin/AdminLogin';
import AdminLayout from './admin/AdminLayout';
import Dashboard from './admin/Dashboard';
import KelolaBerita from './admin/KelolaBerita';
import KelolaWisata from './admin/KelolaWisata';
import KelolaGaleri from './admin/KelolaGaleri';
import KelolaPemerintahan from './admin/KelolaPemerintahan';
import KelolaDemografi from './admin/KelolaDemografi';
import KelolaLayanan from './admin/KelolaLayanan';
import KelolaUMKM from './admin/KelolaUMKM';
import KelolaAPBDes from './admin/KelolaAPBDes';

/* Scroll to top on route change */
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

/* Decide layout: admin routes skip public Navbar/Footer */
function AppContent() {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');

  if (isAdmin) {
    return (
      <Routes>
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="berita" element={<KelolaBerita />} />
          <Route path="wisata" element={<KelolaWisata />} />
          <Route path="galeri" element={<KelolaGaleri />} />
          
          <Route path="pemerintahan" element={<KelolaPemerintahan />} />
          <Route path="demografi" element={<KelolaDemografi />} />
          <Route path="layanan" element={<KelolaLayanan />} />
          <Route path="umkm" element={<KelolaUMKM />} />
          <Route path="apbdes" element={<KelolaAPBDes />} />
        </Route>
      </Routes>
    );
  }

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Beranda />} />
        <Route path="/profil" element={<ProfilDesa />} />
        <Route path="/pemerintahan" element={<Pemerintahan />} />
        <Route path="/layanan" element={<LayananPublik />} />
        <Route path="/potensi-wisata" element={<PotensiWisata />} />
        <Route path="/berita" element={<BeritaPengumuman />} />
        <Route path="/berita/:id" element={<BeritaDetail />} />
      </Routes>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AdminProvider>
        <ScrollToTop />
        <AppContent />
      </AdminProvider>
    </BrowserRouter>
  );
}
