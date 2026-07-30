import { useEffect, useState } from 'react';
import { NavLink, Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useAdmin } from '../context/AdminContext';
import './admin.css';

const NAV_ITEMS = [
  { path: '/admin', label: 'Dashboard', end: true },
  { path: '/admin/berita', label: 'Kelola Berita', end: false },
  { path: '/admin/wisata', label: 'Kelola Wisata', end: false },
  { path: '/admin/galeri', label: 'Kelola Galeri', end: false },
  { path: '/admin/pemerintahan', label: 'Kelola Pemerintahan', end: false },
  { path: '/admin/demografi', label: 'Kelola Demografi', end: false },
  { path: '/admin/layanan', label: 'Kelola Layanan', end: false },
  { path: '/admin/umkm', label: 'Kelola UMKM', end: false },
  { path: '/admin/apbdes', label: 'Kelola APBDes', end: false },
];

const PAGE_LABELS = {
  '/admin': 'Dashboard',
  '/admin/berita': 'Kelola Berita',
  '/admin/wisata': 'Kelola Wisata',
  '/admin/galeri': 'Kelola Galeri',
  '/admin/pemerintahan': 'Kelola Pemerintahan',
  '/admin/demografi': 'Kelola Demografi',
  '/admin/layanan': 'Kelola Layanan',
  '/admin/umkm': 'Kelola UMKM',
  '/admin/apbdes': 'Kelola APBDes',
};

export default function AdminLayout() {
  const { isAuthenticated, logout } = useAdmin();
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  /* Guard: redirect to login if not authenticated */
  useEffect(() => {
    if (!isAuthenticated) navigate('/admin/login', { replace: true });
  }, [isAuthenticated, navigate]);

  /* Close sidebar on route change (mobile) */
  useEffect(() => {
    setSidebarOpen(false);
  }, [location.pathname]);

  const handleLogout = () => {
    logout();
    navigate('/admin/login', { replace: true });
  };

  if (!isAuthenticated) return null;

  const currentLabel = PAGE_LABELS[location.pathname] || 'Admin';

  return (
    <div className="admin-layout">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="admin-overlay"
          onClick={() => setSidebarOpen(false)}
          aria-label="Tutup sidebar"
        />
      )}

      {/* ---- Sidebar ---- */}
      <aside className={`admin-sidebar${sidebarOpen ? ' open' : ''}`} aria-label="Sidebar Admin">
        <div className="admin-sidebar-header">
          <div className="admin-logo-icon" aria-hidden="true"></div>
          <div>
            <div className="admin-logo-title">Poncoruso</div>
            <div className="admin-logo-sub">Panel Admin</div>
          </div>
        </div>

        <nav className="admin-nav" aria-label="Menu Admin">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.end}
              className={({ isActive }) => `admin-nav-link${isActive ? ' active' : ''}`}
            >
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="admin-sidebar-footer">
          <a
            href="/"
            className="admin-nav-link"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>Lihat Website</span>
          </a>
          <button
            id="admin-logout-btn"
            className="admin-logout-btn"
            onClick={handleLogout}
          >
            <span>Keluar</span>
          </button>
        </div>
      </aside>

      {/* ---- Main ---- */}
      <div className="admin-main">
        {/* Topbar */}
        <header className="admin-topbar" role="banner">
          <button
            id="admin-hamburger"
            className="admin-hamburger"
            onClick={() => setSidebarOpen((v) => !v)}
            aria-label="Toggle sidebar"
          >
            ☰
          </button>
          <div className="admin-topbar-title">
            {currentLabel} — Desa Poncoruso
          </div>
          <div className="admin-topbar-user">
            <span>Admin</span>
          </div>
        </header>

        {/* Routed content */}
        <main className="admin-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
