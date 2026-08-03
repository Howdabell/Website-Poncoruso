import { User, Phone, Mail, Users } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';
import SectionHeader from '../components/SectionHeader';
import { useAdmin } from '../context/AdminContext';
import { perangkatDesa } from '../data/villageData';
import './Pemerintahan.css';

export default function Pemerintahan() {
  const { pemerintahanData } = useAdmin();

  const hasData = pemerintahanData && pemerintahanData.length > 0;

  const kades = hasData
    ? (pemerintahanData.find((p) => p.urutan === 1) || perangkatDesa.kepalaDesa)
    : perangkatDesa.kepalaDesa;

  const sekdes = hasData
    ? (pemerintahanData.find((p) => p.urutan === 2) || perangkatDesa.sekretaris)
    : perangkatDesa.sekretaris;
  
  const bpd = hasData && pemerintahanData.some(p => p.jabatan.includes('BPD'))
    ? pemerintahanData.filter((p) => p.jabatan.includes('BPD'))
    : perangkatDesa.bpd;

  const perangkat = hasData && pemerintahanData.some(p => p.urutan > 2 && !p.jabatan.includes('BPD'))
    ? pemerintahanData.filter((p) => p.urutan > 2 && !p.jabatan.includes('BPD'))
    : perangkatDesa.perangkat;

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
                  Assalamualaikum Wr. Wb. Selamat datang di Website Resmi Desa Poncoruso. Website ini kami hadirkan sebagai media informasi dan transparansi pemerintahan desa.
                </blockquote>
                <div className="sambutan__info">
                  <h4>{kades.nama}</h4>
                  <p className="text-accent">{kades.jabatan}</p>
                  <p className="text-muted">Periode 2021 - 2027</p>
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
                <h4>{kades.nama}</h4>
                <span className="org-card__position">{kades.jabatan}</span>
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
                <h4>{sekdes.nama}</h4>
                <span className="org-card__position">{sekdes.jabatan}</span>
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
            {perangkat.map((p, i) => (
              <ScrollReveal key={i}>
                <div className="org-card glass-card" id={`perangkat-${i}`}>
                  <div className="org-card__photo org-card__photo--sm">
                    {p.foto ? <img src={p.foto} alt={p.nama} style={{width:'100%', height:'100%', objectFit:'cover', borderRadius:'50%'}} /> : <User size={24} />}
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
            {bpd.map((b, i) => (
              <ScrollReveal key={i}>
                <div className="bpd-card glass-card" id={`bpd-${i}`}>
                  <div className="bpd-card__photo">
                    {b.foto ? <img src={b.foto} alt={b.nama} style={{width:'100%', height:'100%', objectFit:'cover', borderRadius:'50%'}} /> : <User size={28} />}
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
