import { User, Phone, Mail, Users } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';
import SectionHeader from '../components/SectionHeader';
import { perangkatDesa } from '../data/villageData';
import './Pemerintahan.css';

export default function Pemerintahan() {
  return (
    <main className="pemerintahan-page" id="page-pemerintahan">
      {/* Hero */}
      <section className="page-hero" id="pemerintahan-hero">
        <img src="/hero-3.jpg" alt="Pemerintahan Desa" className="page-hero__bg" />
        <div className="page-hero__overlay"></div>
        <div className="page-hero__content container">
          <span className="text-uppercase text-accent">Struktur Organisasi</span>
          <h1>Pemerintahan<br /><span className="text-accent font-italic">Desa Poncoruso</span></h1>
          <p>Melayani masyarakat dengan penuh dedikasi dan transparansi</p>
        </div>
      </section>

      {/* Sambutan Kepala Desa */}
      <section className="section" id="sambutan-section">
        <div className="container">
          <div className="sambutan">
            <ScrollReveal className="reveal-left">
              <div className="sambutan__photo">
                <div className="sambutan__photo-placeholder">
                  <User size={64} />
                </div>
                <div className="sambutan__photo-accent"></div>
              </div>
            </ScrollReveal>
            <ScrollReveal className="reveal-right">
              <div className="sambutan__content">
                <span className="text-uppercase text-accent">Sambutan</span>
                <h2>Kepala Desa Poncoruso</h2>
                <div className="gold-line"></div>
                <blockquote className="sambutan__quote">
                  {perangkatDesa.kepalaDesa.sambutan}
                </blockquote>
                <div className="sambutan__info">
                  <h4>{perangkatDesa.kepalaDesa.nama}</h4>
                  <p className="text-accent">{perangkatDesa.kepalaDesa.jabatan}</p>
                  <p className="text-muted">Periode {perangkatDesa.kepalaDesa.periode}</p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Struktur Organisasi */}
      <section className="section section--accent" id="struktur-section">
        <div className="container">
          <SectionHeader subtitle="Organisasi" title="Struktur Pemerintahan Desa" />

          {/* Kepala Desa - Top */}
          <ScrollReveal>
            <div className="org-top">
              <div className="org-card org-card--primary">
                <div className="org-card__photo">
                  <User size={40} />
                </div>
                <h4>{perangkatDesa.kepalaDesa.nama}</h4>
                <span className="org-card__position">{perangkatDesa.kepalaDesa.jabatan}</span>
              </div>
            </div>
          </ScrollReveal>

          {/* Connector Line */}
          <div className="org-connector">
            <div className="org-line org-line--vertical"></div>
          </div>

          {/* Sekretaris */}
          <ScrollReveal>
            <div className="org-top">
              <div className="org-card org-card--secondary">
                <div className="org-card__photo">
                  <User size={32} />
                </div>
                <h4>{perangkatDesa.sekretaris.nama}</h4>
                <span className="org-card__position">{perangkatDesa.sekretaris.jabatan}</span>
              </div>
            </div>
          </ScrollReveal>

          {/* Connector */}
          <div className="org-connector">
            <div className="org-line org-line--vertical"></div>
            <div className="org-line org-line--horizontal"></div>
          </div>

          {/* Perangkat Grid */}
          <div className="org-grid stagger-children">
            {perangkatDesa.perangkat.map((p, i) => (
              <ScrollReveal key={i}>
                <div className="org-card glass-card" id={`perangkat-${i}`}>
                  <div className="org-card__photo org-card__photo--sm">
                    <User size={24} />
                  </div>
                  <h4>{p.nama}</h4>
                  <span className="org-card__position">{p.jabatan}</span>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* BPD */}
      <section className="section" id="bpd-section">
        <div className="container">
          <SectionHeader subtitle="Pengawasan" title="Badan Permusyawaratan Desa (BPD)" />

          <div className="bpd-grid stagger-children">
            {perangkatDesa.bpd.map((b, i) => (
              <ScrollReveal key={i}>
                <div className="bpd-card glass-card" id={`bpd-${i}`}>
                  <div className="bpd-card__photo">
                    <User size={28} />
                  </div>
                  <div className="bpd-card__info">
                    <h4>{b.nama}</h4>
                    <span className="text-accent">{b.jabatan}</span>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
