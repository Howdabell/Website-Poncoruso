import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, ChevronRight, UserCheck, ExternalLink } from 'lucide-react';
import { desaInfo, jamPelayanan } from '../data/villageData';
import './Footer.css';

const navLinks = [
  { path: '/', label: 'Beranda' },
  { path: '/profil', label: 'Profil Desa' },
  { path: '/pemerintahan', label: 'Pemerintahan' },
  { path: '/layanan', label: 'Layanan Publik' },
  { path: '/potensi-wisata', label: 'Potensi & Wisata' },
  { path: '/berita', label: 'Berita & Pengumuman' },
];

export default function Footer() {
  return (
    <footer className="footer" id="site-footer">
      {/* Gold Line Divider */}
      <div className="footer__divider"></div>

      <div className="container">
        <div className="footer__grid">
          {/* Col 1: Tentang */}
          <div className="footer__col" id="footer-about">
            <div className="footer__brand">
              <div className="footer__logo">
                <img src="/logo.png" alt="Logo Desa Poncoruso" className="footer__logo-img" />
              </div>
              <div>
                <h3 className="footer__brand-name">Desa Poncoruso</h3>
                <p className="footer__brand-sub">Kec. Bawen, Kab. Semarang</p>
              </div>
            </div>
            <p className="footer__desc">
              {desaInfo.deskripsiSingkat}
            </p>
          </div>

          {/* Col 2: Navigasi */}
          <div className="footer__col" id="footer-nav">
            <h4 className="footer__title">Navigasi</h4>
            <nav className="footer__links">
              {navLinks.map((link) => (
                <Link key={link.path} to={link.path} className="footer__link">
                  <ChevronRight size={14} />
                  <span>{link.label}</span>
                </Link>
              ))}
            </nav>
          </div>

          {/* Col 3: Kontak */}
          <div className="footer__col" id="footer-contact">
            <h4 className="footer__title">Kontak</h4>
            <div className="footer__contact-list">
              <div className="footer__contact-item">
                <MapPin size={16} className="footer__contact-icon" />
                <span>{desaInfo.alamat}</span>
              </div>
              <div className="footer__contact-item">
                <Phone size={16} className="footer__contact-icon" />
                <span>{desaInfo.telepon}</span>
              </div>
              {desaInfo.petugasRegistrasi && (
                <div className="footer__contact-item">
                  <UserCheck size={16} className="footer__contact-icon" />
                  <span>Petugas Registrasi: {desaInfo.petugasRegistrasi}</span>
                </div>
              )}
              <div className="footer__contact-item">
                <Mail size={16} className="footer__contact-icon" />
                <span>{desaInfo.email}</span>
              </div>
              <div className="footer__contact-item">
                <Clock size={16} className="footer__contact-icon" />
                <div>
                  {jamPelayanan.map((jp, i) => (
                    <p key={i} className="footer__jam">
                      {jp.hari}: <strong>{jp.jam}</strong>
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Col 4: Peta */}
          <div className="footer__col" id="footer-map">
            <h4 className="footer__title">Lokasi Desa</h4>
            <div className="footer__map-wrapper">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15830.64032332822!2d110.4038655!3d-7.2141201!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7086b692d4a435%3A0x7d35f598fb734754!2sPoncoruso%2C%20Kec.%20Bawen%2C%20Kabupaten%20Semarang%2C%20Jawa%20Tengah!5e0!3m2!1sid!2sid!4v1700000000000!5m2!1sid!2sid"
                width="100%"
                height="180"
                style={{ border: 0, borderRadius: 'var(--border-radius-sm)' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Peta Desa Poncoruso"
              ></iframe>
              <a
                href={desaInfo.mapUrl || "https://maps.app.goo.gl/Fy8Lb3ehc1gu5H35A"}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  marginTop: '10px',
                  color: 'var(--color-accent)',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  textDecoration: 'none'
                }}
              >
                <span>Buka di Google Maps</span>
                <ExternalLink size={14} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer__bottom">
          <p>&copy; {new Date().getFullYear()} Pemerintah Desa Poncoruso. Hak Cipta Dilindungi.</p>
          <p className="footer__credit">Kecamatan Bawen, Kabupaten Semarang, Jawa Tengah</p>
        </div>
      </div>
    </footer>
  );
}
