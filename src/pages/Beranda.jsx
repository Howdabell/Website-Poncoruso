import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronDown, ArrowRight, Users, MapPin, Home, Building,
  FileText, CreditCard, Baby, Truck, Clock, Star, Coffee, Mountain
} from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';
import SectionHeader from '../components/SectionHeader';
import StatCounter from '../components/StatCounter';
import { desaInfo, dusun, statistikCepat, layananPublik, produkUnggulan } from '../data/villageData';
import { useAdmin } from '../context/AdminContext';
import './Beranda.css';

const heroSlides = [
  { image: '/hero-1.jpg', title: 'Selamat Datang', subtitle: 'di Desa Poncoruso', desc: 'Desa yang Asri, Maju, dan Berbudaya — Kec. Bawen, Kab. Semarang' },
  { image: '/hero-2.jpg', title: 'Dusun', subtitle: 'Srumbung Gunung', desc: 'Keindahan alam pegunungan dengan udara sejuk dan pemandangan yang memukau' },
  { image: '/hero-3.jpg', title: 'Dusun', subtitle: 'Poncoruso', desc: 'Pusat kegiatan pemerintahan dan perekonomian desa yang dinamis' },
];

const iconMap = {
  Users, MapPin, Home, Building, FileText, CreditCard, Baby, Truck
};

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
}

export default function Beranda() {
  const { beritaData: berita, wisataData: wisata } = useAdmin();
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <main className="beranda" id="page-beranda">
      {/* ====== HERO SECTION ====== */}
      <section className="hero" id="hero-section">
        {heroSlides.map((slide, index) => (
          <div
            key={index}
            className={`hero__slide ${index === currentSlide ? 'hero__slide--active' : ''}`}
          >
            <img src={slide.image} alt={slide.subtitle} className="hero__image" />
          </div>
        ))}
        <div className="hero__overlay"></div>
        <div className="hero__content container">
          <div className="hero__text" key={currentSlide}>
            <span className="hero__label text-uppercase">Website Resmi</span>
            <h1 className="hero__title">
              <span className="hero__title-line">{heroSlides[currentSlide].title}</span>
              <span className="hero__title-accent">{heroSlides[currentSlide].subtitle}</span>
            </h1>
            <p className="hero__desc">{heroSlides[currentSlide].desc}</p>
            <div className="hero__actions">
              <Link to="/profil" className="btn btn--primary">
                Jelajahi Desa <ArrowRight size={16} />
              </Link>
              <Link to="/layanan" className="btn btn--outline">
                Layanan Publik
              </Link>
            </div>
          </div>
          {/* Slide Indicators */}
          <div className="hero__indicators">
            {heroSlides.map((_, index) => (
              <button
                key={index}
                className={`hero__indicator ${index === currentSlide ? 'hero__indicator--active' : ''}`}
                onClick={() => setCurrentSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
        <div className="hero__scroll-hint">
          <span>Scroll</span>
          <ChevronDown size={20} />
        </div>
      </section>

      {/* ====== STATS BAR ====== */}
      <section className="stats-bar" id="stats-bar">
        <div className="container">
          <div className="stats-bar__grid">
            {statistikCepat.map((stat, i) => {
              const IconComponent = iconMap[stat.icon];
              return (
                <ScrollReveal key={i} delay={i * 100}>
                  <div className="stats-bar__item">
                    <div className="stats-bar__icon">
                      {IconComponent && <IconComponent size={24} />}
                    </div>
                    <StatCounter value={stat.value} suffix={stat.suffix} label={stat.label} />
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ====== TENTANG DESA (Mini) ====== */}
      <section className="section about-mini" id="about-mini">
        <div className="container">
          <div className="about-mini__grid">
            <ScrollReveal className="reveal-left">
              <div className="about-mini__content">
                <span className="text-uppercase text-accent">Tentang Desa</span>
                <h2>Mengenal Lebih Dekat<br /><span className="text-accent">Desa Poncoruso</span></h2>
                <div className="gold-line"></div>
                <p>{desaInfo.deskripsiSingkat}</p>
                <p>
                  Terletak di Kecamatan Bawen, Kabupaten Semarang, desa ini memiliki dua dusun 
                  yang masing-masing memiliki keunikan tersendiri — Dusun Srumbung Gunung dengan 
                  keindahan pegunungannya dan Dusun Poncoruso sebagai pusat pemerintahan desa.
                </p>
                <Link to="/profil" className="btn btn--outline">
                  Selengkapnya <ArrowRight size={16} />
                </Link>
              </div>
            </ScrollReveal>
            <ScrollReveal className="reveal-right">
              <div className="about-mini__image-group">
                <div className="about-mini__image-main">
                  <img src="/hero-1.jpg" alt="Desa Poncoruso" />
                </div>
                <div className="about-mini__image-accent">
                  <img src="/hero-2.jpg" alt="Pemandangan Desa" />
                </div>
                <div className="about-mini__badge glass-card">
                  <Star size={20} className="text-accent" />
                  <div>
                    <strong>2 Dusun</strong>
                    <span>Srumbung Gunung & Poncoruso</span>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ====== DUA DUSUN ====== */}
      <section className="section section--accent dusun-section" id="dusun-section">
        <div className="container">
          <SectionHeader
            subtitle="Wilayah Desa"
            title="Dua Dusun, Satu Semangat"
            description="Desa Poncoruso terdiri dari dua dusun dengan karakteristik unik masing-masing"
          />
          <div className="dusun-section__grid">
            {dusun.map((d, i) => (
              <ScrollReveal key={d.id} delay={i * 150}>
                <div className="dusun-card" id={`dusun-card-${d.id}`}>
                  <div className="dusun-card__image">
                    <img src={d.gambar} alt={d.nama} />
                    <div className="dusun-card__overlay"></div>
                    <span className="dusun-card__number">0{i + 1}</span>
                  </div>
                  <div className="dusun-card__content">
                    <h3>{d.nama}</h3>
                    <p>{d.deskripsi}</p>
                    <div className="dusun-card__meta">
                      <span><Users size={14} /> {d.penduduk.toLocaleString('id-ID')} Jiwa</span>
                      <span><Building size={14} /> {d.rtRw}</span>
                    </div>
                    <div className="dusun-card__tags">
                      {d.keunggulan.map((k, j) => (
                        <span key={j} className="dusun-card__tag">{k}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ====== LAYANAN CEPAT ====== */}
      <section className="section layanan-cepat" id="layanan-cepat">
        <div className="container">
          <SectionHeader
            subtitle="Layanan Publik"
            title="Layanan Cepat Desa"
            description="Akses informasi layanan administrasi desa dengan mudah dan transparan"
          />
          <div className="layanan-cepat__grid stagger-children">
            {layananPublik.slice(0, 6).map((lp, i) => {
              const IconComponent = iconMap[lp.ikon];
              return (
                <ScrollReveal key={lp.id}>
                  <Link to="/layanan" className="layanan-card" id={`layanan-card-${lp.id}`}>
                    <div className="layanan-card__icon">
                      {IconComponent && <IconComponent size={28} />}
                    </div>
                    <h4 className="layanan-card__title">{lp.nama}</h4>
                    <p className="layanan-card__desc">{lp.deskripsi}</p>
                    <span className="layanan-card__more">
                      Selengkapnya <ArrowRight size={14} />
                    </span>
                  </Link>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ====== BERITA TERBARU ====== */}
      <section className="section section--dark berita-preview" id="berita-preview">
        <div className="container">
          <SectionHeader
            subtitle="Informasi Terkini"
            title="Berita & Pengumuman"
            description="Kabar terbaru dari Desa Poncoruso"
          />
          <div className="berita-preview__grid">
            {berita && berita.length > 0 ? (
              <>
                {/* Featured Article */}
                <ScrollReveal className="reveal-left">
                  <div className="berita-featured" id="berita-featured">
                    <div className="berita-featured__image">
                      <img src={berita[0].gambar} alt={berita[0].judul} />
                      <div className="berita-featured__overlay"></div>
                      <span className="berita-featured__cat">{berita[0].kategori}</span>
                    </div>
                    <div className="berita-featured__content">
                      <span className="berita-featured__date">{formatDate(berita[0].tanggal)}</span>
                      <h3>{berita[0].judul}</h3>
                      <p>{berita[0].ringkasan}</p>
                      <Link to="/berita" className="btn btn--ghost">
                        Baca Selengkapnya <ArrowRight size={14} />
                      </Link>
                    </div>
                  </div>
                </ScrollReveal>

                {/* Side Articles */}
                <div className="berita-side">
                  {berita.slice(1, 4).map((b, i) => (
                    <ScrollReveal key={b.id} delay={i * 100} className="reveal-right">
                      <div className="berita-side__item" id={`berita-side-${b.id}`}>
                        <div className="berita-side__image">
                          <img src={b.gambar} alt={b.judul} />
                        </div>
                        <div className="berita-side__content">
                          <span className="berita-side__cat">{b.kategori}</span>
                          <h4>{b.judul}</h4>
                          <span className="berita-side__date">{formatDate(b.tanggal)}</span>
                        </div>
                      </div>
                    </ScrollReveal>
                  ))}
                </div>
              </>
            ) : (
              <div style={{ color: '#8A8474', textAlign: 'center', gridColumn: '1 / -1', padding: '40px 0' }}>
                <p>Belum ada berita yang tersedia.</p>
              </div>
            )}
          </div>
          <ScrollReveal>
            <div className="text-center" style={{ marginTop: 'var(--space-2xl)' }}>
              <Link to="/berita" className="btn btn--outline">
                Lihat Semua Berita <ArrowRight size={16} />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ====== POTENSI DESA ====== */}
      <section className="section potensi-preview" id="potensi-preview">
        <div className="container">
          <SectionHeader
            subtitle="Keunggulan Desa"
            title="Potensi & Wisata"
            description="Jelajahi kekayaan alam dan budaya Desa Poncoruso"
          />
          <div className="potensi-preview__grid">
            {wisata.map((w, i) => (
              <ScrollReveal key={w.id} delay={i * 150}>
                <div className="wisata-card" id={`wisata-card-${w.id}`}>
                  <div className="wisata-card__image">
                    <img src={w.gambar} alt={w.nama} />
                    <div className="wisata-card__overlay"></div>
                  </div>
                  <div className="wisata-card__content">
                    <span className="wisata-card__location">
                      <MapPin size={14} /> {w.lokasi}
                    </span>
                    <h3>{w.nama}</h3>
                    <p>{w.deskripsi}</p>
                    <div className="wisata-card__footer">
                      <span className="wisata-card__ticket">
                        <Star size={14} /> Tiket: {w.tiket}
                      </span>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <ScrollReveal>
            <div className="text-center" style={{ marginTop: 'var(--space-2xl)' }}>
              <Link to="/potensi-wisata" className="btn btn--primary">
                Jelajahi Potensi Desa <ArrowRight size={16} />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ====== PRODUK UNGGULAN STRIP ====== */}
      <section className="section section--accent produk-strip" id="produk-strip">
        <div className="container">
          <SectionHeader
            subtitle="Produk Lokal"
            title="Produk Unggulan Desa"
          />
          <div className="produk-strip__grid">
            {produkUnggulan.map((p, i) => (
              <ScrollReveal key={i} delay={i * 120}>
                <div className="produk-item glass-card">
                  <span className="produk-item__number">0{i + 1}</span>
                  <h4>{p.nama}</h4>
                  <p>{p.deskripsi}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ====== CTA SECTION ====== */}
      <section className="cta-section" id="cta-section">
        <div className="cta-section__bg">
          <img src="/hero-1.jpg" alt="" />
          <div className="cta-section__overlay"></div>
        </div>
        <div className="container cta-section__content">
          <ScrollReveal>
            <span className="text-uppercase text-accent">Hubungi Kami</span>
            <h2>Ada Pertanyaan atau<br />Butuh Layanan?</h2>
            <p>Kunjungi kantor desa atau hubungi kami untuk informasi lebih lanjut tentang layanan dan kegiatan desa.</p>
            <div className="cta-section__actions">
              <Link to="/layanan" className="btn btn--primary">
                Layanan Publik <ArrowRight size={16} />
              </Link>
              <Link to="/pemerintahan" className="btn btn--outline">
                Kontak Pemerintahan
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
