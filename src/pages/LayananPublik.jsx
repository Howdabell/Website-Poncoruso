import { useState } from 'react';
import { ChevronDown, ChevronUp, Clock, Phone, CheckCircle, FileText, CreditCard, Users, Baby, Home, Truck, UserCheck } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';
import SectionHeader from '../components/SectionHeader';
import { jamPelayanan, desaInfo, layananPublik as staticLayananPublik } from '../data/villageData';
import { useAdmin } from '../context/AdminContext';
import './LayananPublik.css';

const iconMap = { FileText, CreditCard, Users, Baby, Home, Truck };

export default function LayananPublik() {
  const { layananData } = useAdmin();
  const [openService, setOpenService] = useState(null);

  const activeLayanan = (layananData && layananData.length > 0) ? layananData : staticLayananPublik;

  const toggleService = (id) => {
    setOpenService(openService === id ? null : id);
  };

  return (
    <main className="layanan-page" id="page-layanan">
      {/* Hero */}
      <section className="page-hero" id="layanan-hero">
        <img src="/hero-2.jpg" alt="Layanan Publik" className="page-hero__bg" />
        <div className="page-hero__overlay"></div>
        <div className="page-hero__content container">
          <span className="text-uppercase text-accent">Pelayanan Masyarakat</span>
          <h1>Layanan<br /><span className="text-accent font-italic">Publik</span></h1>
          <p>Informasi lengkap pengurusan surat dan layanan administrasi desa</p>
        </div>
      </section>

      {/* Jam Pelayanan Bar */}
      <section className="jam-bar" id="jam-bar">
        <div className="container">
          <ScrollReveal>
            <div className="jam-bar__inner glass-card">
              <div className="jam-bar__icon">
                <Clock size={28} />
              </div>
              <div className="jam-bar__content">
                <h4>Jam Pelayanan Kantor Desa</h4>
                <div className="jam-bar__schedule">
                  {jamPelayanan.map((jp, i) => (
                    <div key={i} className="jam-bar__item">
                      <span className="jam-bar__day">{jp.hari}</span>
                      <span className={`jam-bar__time ${jp.jam === 'Tutup' ? 'jam-bar__time--closed' : ''}`}>
                        {jp.jam}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="jam-bar__contact" style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <div>
                  <Phone size={16} className="text-accent" />
                  <span>{desaInfo.telepon}</span>
                </div>
                {desaInfo.petugasRegistrasi && (
                  <div style={{ fontSize: '0.85rem' }}>
                    <UserCheck size={14} className="text-accent" style={{ display: 'inline', marginRight: '4px' }} />
                    <span>Petugas Registrasi: <strong>{desaInfo.petugasRegistrasi}</strong></span>
                  </div>
                )}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Daftar Layanan */}
      <section className="section" id="daftar-layanan">
        <div className="container">
          <SectionHeader
            subtitle="Administrasi Desa"
            title="Daftar Layanan"
            description="Semua layanan administrasi desa tersedia secara transparan. Klik untuk melihat detail persyaratan dan prosedur."
          />

          <div className="layanan-list">
            {activeLayanan.map((lp, i) => {
              const IconComponent = iconMap[lp.ikon] || iconMap['FileText'];
              const isOpen = openService === lp.id;
              
              const persyaratanList = typeof lp.persyaratan === 'string' ? lp.persyaratan.split('\n').filter(Boolean) : (Array.isArray(lp.persyaratan) ? lp.persyaratan : []);
              const prosedurList = typeof lp.prosedur === 'string' ? lp.prosedur.split('\n').filter(Boolean) : (Array.isArray(lp.prosedur) ? lp.prosedur : []);

              return (
                <ScrollReveal key={lp.id} delay={i * 80}>
                  <div className={`layanan-accordion ${isOpen ? 'layanan-accordion--open' : ''}`} id={`layanan-${lp.id}`}>
                    <button
                      className="layanan-accordion__header"
                      onClick={() => toggleService(lp.id)}
                      aria-expanded={isOpen}
                    >
                      <div className="layanan-accordion__left">
                        <div className="layanan-accordion__icon">
                          {IconComponent && <IconComponent size={24} />}
                        </div>
                        <div>
                          <h3>{lp.nama}</h3>
                          <p>{lp.deskripsi}</p>
                        </div>
                      </div>
                      <div className="layanan-accordion__toggle">
                        {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                      </div>
                    </button>

                    <div className={`layanan-accordion__body ${isOpen ? 'layanan-accordion__body--open' : ''}`}>
                      <div className="layanan-accordion__content">
                        <div className="layanan-detail-grid">
                          {/* Persyaratan */}
                          <div className="layanan-detail-col">
                            <h4>📋 Persyaratan</h4>
                            <ul className="layanan-detail-list">
                              {persyaratanList.map((p, j) => (
                                <li key={j}>
                                  <CheckCircle size={14} className="text-accent" />
                                  <span>{p.replace(/^-/, '').trim()}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* Prosedur */}
                          <div className="layanan-detail-col">
                            <h4>📝 Prosedur</h4>
                            <ol className="layanan-detail-steps">
                              {prosedurList.map((p, j) => (
                                <li key={j}>
                                  <span className="step-number">{j + 1}</span>
                                  <span>{p.replace(/^-/, '').trim()}</span>
                                </li>
                              ))}
                            </ol>
                          </div>
                        </div>

                        {/* Meta */}
                        <div className="layanan-detail-meta">
                          <div className="layanan-meta-item">
                            <Clock size={16} className="text-accent" />
                            <div>
                              <span className="layanan-meta-label">Estimasi Waktu</span>
                              <strong>{lp.estimasi_waktu || lp.estimasiWaktu}</strong>
                            </div>
                          </div>
                          <div className="layanan-meta-item">
                            <span className="layanan-meta-icon text-accent" style={{ fontSize: '16px' }}>💰</span>
                            <div>
                              <span className="layanan-meta-label">Biaya</span>
                              <strong className={lp.biaya === 'Gratis' ? 'text-accent' : ''}>{lp.biaya}</strong>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section section--accent" id="layanan-cta">
        <div className="container text-center">
          <ScrollReveal>
            <SectionHeader
              subtitle="Butuh Bantuan?"
              title="Hubungi Kantor Desa"
              description="Jika Anda membutuhkan informasi lebih lanjut tentang layanan desa atau pendaftaran kependudukan, silakan hubungi kantor desa atau Petugas Registrasi Desa."
            />
            <div style={{ display: 'flex', justifyContent: 'center', gap: 'var(--space-md)', flexWrap: 'wrap' }}>
              <a href={`tel:${desaInfo.petugasRegistrasi}`} className="btn btn--primary">
                <UserCheck size={16} /> Petugas Registrasi: {desaInfo.petugasRegistrasi}
              </a>
              <a href={`mailto:${desaInfo.email}`} className="btn btn--outline">
                Email Desa
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
