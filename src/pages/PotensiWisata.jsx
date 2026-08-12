import { MapPin, Star } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';
import SectionHeader from '../components/SectionHeader';
import { wisata as staticWisata } from '../data/villageData';
import { useAdmin } from '../context/AdminContext';
import './PotensiWisata.css';

export default function PotensiWisata() {
  const { wisataData } = useAdmin();

  const wisata = (wisataData && wisataData.length > 0) ? wisataData : staticWisata;

  return (
    <main className="potensi-page" id="page-potensi">
      {/* Hero */}
      <section className="page-hero" id="potensi-hero">
        <img src="/Srumbung_Gunung.jpeg" alt="Potensi Desa" className="page-hero__bg" />
        <div className="page-hero__overlay"></div>
        <div className="page-hero__content container">
          <span className="text-uppercase text-accent">Keunggulan Desa</span>
          <h1>Potensi &<br /><span className="text-accent font-italic">Wisata Desa</span></h1>
          <p>Jelajahi keindahan alam dan kekayaan budaya Desa Poncoruso</p>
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
    </main>
  );
}
