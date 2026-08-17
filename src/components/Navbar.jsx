import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';
import './Navbar.css';

const navLinks = [
  { path: '/', label: 'Beranda' },
  { path: '/profil', label: 'Profil Desa' },
  { path: '/pemerintahan', label: 'Pemerintahan' },
  { path: '/layanan', label: 'Layanan Publik' },
  { path: '/potensi-wisata', label: 'Potensi & Wisata' },
  { path: '/berita', label: 'Berita' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  /* Close mobile menu on route change */
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  /* Prevent body scroll when mobile menu is open */
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''} ${mobileOpen ? 'navbar--menu-open' : ''}`} id="main-navbar">
      <div className="navbar__inner container">
        {/* Brand */}
        <Link to="/" className="navbar__brand" id="navbar-brand">
          <div className="navbar__logo-wrapper">
            <img src="/logo.png" alt="Logo Desa Poncoruso" className="navbar__logo-img" />
          </div>
          <div className="navbar__brand-text">
            <span className="navbar__brand-name">Desa Poncoruso</span>
            <span className="navbar__brand-sub">Kab. Semarang</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="navbar__links" id="desktop-nav">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`navbar__link ${location.pathname === link.path ? 'navbar__link--active' : ''}`}
              id={`nav-link-${link.path.replace('/', '') || 'home'}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Mobile Toggle */}
        <button
          className="navbar__toggle"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
          id="navbar-toggle"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`navbar__mobile ${mobileOpen ? 'navbar__mobile--open' : ''}`} id="mobile-menu">
        <nav className="navbar__mobile-links">
          {navLinks.map((link, index) => (
            <Link
              key={link.path}
              to={link.path}
              className={`navbar__mobile-link ${location.pathname === link.path ? 'navbar__mobile-link--active' : ''}`}
              style={{ animationDelay: `${index * 0.08}s` }}
              id={`mobile-link-${link.path.replace('/', '') || 'home'}`}
            >
              <span className="navbar__mobile-link-number">0{index + 1}</span>
              <span>{link.label}</span>
            </Link>
          ))}
        </nav>
        <div className="navbar__mobile-footer">
          <p>Desa Poncoruso</p>
          <p className="text-muted">Kec. Bawen, Kab. Semarang</p>
        </div>
      </div>
    </header>
  );
}
