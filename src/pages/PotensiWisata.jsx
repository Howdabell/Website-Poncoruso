import { MapPin, Star, Phone, ShoppingBag, Coffee, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import ScrollReveal from '../components/ScrollReveal';
import SectionHeader from '../components/SectionHeader';
import { produkUnggulan, wisata as staticWisata, umkm as staticUmkm } from '../data/villageData';
import { useAdmin } from '../context/AdminContext';
import './PotensiWisata.css';

export default function PotensiWisata() {
  const { wisataData, umkmData } = useAdmin();

  const wisata = (wisataData && wisataData.length > 0) ? wisataData : staticWisata;
  const umkm = (umkmData && umkmData.length > 0) ? umkmData : staticUmkm;

  return (
    <main className="potensi-page" id="page-potensi">
      {/* Hero */}
      <section className="page-hero" id="potensi-hero">
        <img src="/hero-2.jpg" alt="Potensi Desa" className="page-hero__bg" />
        <div className="page-hero__overlay"></div>
        <div className="page-hero__content container">
          <span className="text-uppercase text-accent">Keunggulan Desa</span>
          <h1>Potensi &<br /><span className="text-accent font-italic">Wisata Desa</span></h1>
          <p>Jelajahi keindahan alam, kekayaan budaya, dan produk unggulan Desa Poncoruso</p>
        </div>
      </section>

      {/* Destinasi Wisata */}
      <section className="section" id="wisata-section">
        <div className="container">
          <SectionHeader
            subtitle="Destinasi"
            title="Wisata Desa"
            description="Nikmati keindahan alam dan budaya yang ditawarkan Desa Poncoruso"
          />

          <div className="wisata-full-grid">
            {wisata.map((w, i) => (
              <ScrollReveal key={w.id} delay={i * 150}>
                <div className="wisata-full-card" id={`wisata-full-${w.id}`}>
                  <div className="wisata-full-card__image">
                    <img src={w.gambar} alt={w.nama} />
                    <div className="wisata-full-card__image-overlay"></div>
                    <div className="wisata-full-card__badge">
                      <Star size={14} />
                      <span>{w.tiket}</span>
                    </div>
                  </div>
                  <div className="wisata-full-card__content">
                    <div className="wisata-full-card__location">
                      <MapPin size={14} />
                      <span>{w.lokasi}</span>
                    </div>
                    <h3>{w.nama}</h3>
                    <p>{w.deskripsi}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* UMKM */}
      <section className="section section--accent" id="umkm-section">
        <div className="container">
          <SectionHeader
            subtitle="Ekonomi Lokal"
            title="UMKM Desa"
            description="Dukung produk lokal dari para pelaku usaha Desa Poncoruso"
          />

          <div className="umkm-grid stagger-children">
            {umkm.map((u, i) => (
              <ScrollReveal key={u.id}>
                <div className="umkm-card glass-card" id={`umkm-card-${u.id}`}>
                  <div className="umkm-card__header">
                    <div className="umkm-card__icon">
                      <ShoppingBag size={24} />
                    </div>
                    <span className="umkm-card__category">{u.kategori}</span>
                  </div>
                  <h4>{u.nama}</h4>
                  <p>{u.deskripsi}</p>
                  <div className="umkm-card__footer">
                    <div className="umkm-card__owner">
                      <span className="text-muted">Pemilik:</span>
                      <strong>{u.pemilik}</strong>
                    </div>
                    <div className="umkm-card__contact">
                      <Phone size={14} className="text-accent" />
                      <span>{u.kontak}</span>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Produk Unggulan */}
      <section className="section" id="produk-section">
        <div className="container">
          <SectionHeader
            subtitle="Kebanggaan Desa"
            title="Produk Unggulan"
          />

          <div className="produk-unggulan-grid">
            {produkUnggulan.map((p, i) => (
              <ScrollReveal key={i} delay={i * 150}>
                <div className="produk-unggulan-card" id={`produk-unggulan-${i}`}>
                  <div className="produk-unggulan-card__number">0{i + 1}</div>
                  <div className="produk-unggulan-card__icon">
                    <Coffee size={32} />
                  </div>
                  <h3>{p.nama}</h3>
                  <p>{p.deskripsi}</p>
                  <div className="produk-unggulan-card__line"></div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
