import { Link } from 'react-router-dom';
import { Calendar, Clock, MapPin, ArrowRight, Megaphone, BarChart3 } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';
import SectionHeader from '../components/SectionHeader';
import { agenda, pengumuman } from '../data/villageData';
import { useAdmin } from '../context/AdminContext';
import './BeritaPengumuman.css';

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
}

function formatCurrency(num) {
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(num);
}

function BeritaCardImage({ src, alt, kategori }) {
  const fallback = '/no_img.png';

  return (
    <div className="berita-full-card__image">
      <img
        src={src || fallback}
        alt={alt}
        onError={e => { e.currentTarget.onerror = null; e.currentTarget.src = fallback; }}
      />
      <div className="berita-full-card__overlay"></div>
      <span className="berita-full-card__cat">{kategori}</span>
    </div>
  );
}

export default function BeritaPengumuman() {
  const { beritaData: berita, apbdesData } = useAdmin();

  // Find latest year
  const tahunList = [...new Set(apbdesData.map(a => a.tahun))].sort((a,b) => b - a);
  const tahun = tahunList.length > 0 ? tahunList[0] : new Date().getFullYear();

  const currentApbdes = apbdesData.filter(a => a.tahun === tahun);
  
  const spiPendapatan = currentApbdes.filter(a => a.kategori === 'Pendapatan');
  const spiBelanja = currentApbdes.filter(a => a.kategori === 'Belanja');

  const totalPendapatan = spiPendapatan.reduce((sum, item) => sum + Number(item.jumlah), 0);
  const totalBelanja = spiBelanja.reduce((sum, item) => sum + Number(item.jumlah), 0);

  const apbdes = {
    tahun, totalPendapatan, totalBelanja, spiPendapatan, spiBelanja
  };

  const maxBelanja = apbdes.spiBelanja.length > 0 ? Math.max(...apbdes.spiBelanja.map(b => b.jumlah)) : 1;

  return (
    <main className="berita-page" id="page-berita">
      {/* Hero */}
      <section className="page-hero" id="berita-hero">
        <img src="/hero-1.jpg" alt="Berita Desa" className="page-hero__bg" />
        <div className="page-hero__overlay"></div>
        <div className="page-hero__content container">
          <span className="text-uppercase text-accent">Informasi Terkini</span>
          <h1>Berita &<br /><span className="text-accent font-italic">Pengumuman</span></h1>
          <p>Kabar terbaru, agenda kegiatan, dan transparansi anggaran Desa Poncoruso</p>
        </div>
      </section>

      {/* Berita List */}
      <section className="section" id="berita-list-section">
        <div className="container">
          <SectionHeader subtitle="Terbaru" title="Berita Desa" />

          <div className="berita-full-grid">
            {berita.map((b, i) => (
              <ScrollReveal key={b.id} delay={i * 100}>
                <Link
                  to={`/berita/${b.id}`}
                  className="berita-full-card"
                  id={`berita-full-${b.id}`}
                  style={{ display: 'block', textDecoration: 'none' }}
                >
                  <BeritaCardImage src={b.gambar} alt={b.judul} kategori={b.kategori} />
                  <div className="berita-full-card__content">
                    <div className="berita-full-card__date">
                      <Calendar size={14} />
                      <span>{formatDate(b.tanggal)}</span>
                    </div>
                    <h3>{b.judul}</h3>
                    <p>{b.ringkasan}</p>
                    <div className="berita-full-card__read">
                      Baca Selengkapnya <ArrowRight size={14} />
                    </div>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Agenda & Pengumuman */}
      <section className="section section--accent" id="agenda-section">
        <div className="container">
          <div className="agenda-pengumuman-grid">
            {/* Agenda */}
            <div>
              <SectionHeader subtitle="Kegiatan" title="Agenda Desa" centered={false} />
              <div className="agenda-list">
                {agenda.map((a, i) => (
                  <ScrollReveal key={i} delay={i * 100}>
                    <div className="agenda-item glass-card" id={`agenda-${i}`}>
                      <div className="agenda-item__date-badge">
                        <span className="agenda-item__day">
                          {new Date(a.tanggal).getDate()}
                        </span>
                        <span className="agenda-item__month">
                          {new Date(a.tanggal).toLocaleDateString('id-ID', { month: 'short' })}
                        </span>
                      </div>
                      <div className="agenda-item__content">
                        <h4>{a.judul}</h4>
                        <div className="agenda-item__meta">
                          <span><Clock size={12} /> {a.waktu}</span>
                          <span><MapPin size={12} /> {a.lokasi}</span>
                        </div>
                      </div>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>

            {/* Pengumuman */}
            <div>
              <SectionHeader subtitle="Info Warga" title="Pengumuman" centered={false} />
              <div className="pengumuman-list">
                {pengumuman.map((p, i) => (
                  <ScrollReveal key={i} delay={i * 100}>
                    <div className="pengumuman-item glass-card" id={`pengumuman-${i}`}>
                      <div className="pengumuman-item__icon">
                        <Megaphone size={20} />
                      </div>
                      <div className="pengumuman-item__content">
                        <span className="pengumuman-item__date">{formatDate(p.tanggal)}</span>
                        <h4>{p.judul}</h4>
                        <p>{p.konten}</p>
                      </div>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* APBDes Transparency */}
      <section className="section" id="apbdes-section">
        <div className="container">
          <SectionHeader
            subtitle="Transparansi Anggaran"
            title={`APBDes Tahun ${apbdes.tahun}`}
            description="Transparansi penggunaan anggaran untuk kepentingan masyarakat"
          />

          <div className="apbdes-grid">
            {/* Pendapatan */}
            <ScrollReveal className="reveal-left">
              <div className="apbdes-card glass-card" id="apbdes-pendapatan">
                <div className="apbdes-card__header">
                  <h3><BarChart3 size={20} className="text-accent" /> Pendapatan</h3>
                  <span className="apbdes-total">{formatCurrency(apbdes.totalPendapatan)}</span>
                </div>
                <div className="apbdes-list">
                  {apbdes.spiPendapatan.map((item, i) => {
                    const persen = ((item.jumlah / apbdes.totalPendapatan) * 100).toFixed(1);
                    return (
                      <div key={i} className="apbdes-row">
                        <div className="apbdes-row__info">
                          <span className="apbdes-row__name">{item.nama}</span>
                          <span className="apbdes-row__value">{formatCurrency(item.jumlah)}</span>
                        </div>
                        <div className="apbdes-row__bar">
                          <div
                            className="apbdes-row__fill"
                            style={{ width: `${persen}%` }}
                          ></div>
                        </div>
                        <span className="apbdes-row__persen">{persen}%</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </ScrollReveal>

            {/* Belanja */}
            <ScrollReveal className="reveal-right">
              <div className="apbdes-card glass-card" id="apbdes-belanja">
                <div className="apbdes-card__header">
                  <h3><BarChart3 size={20} className="text-accent" /> Belanja</h3>
                  <span className="apbdes-total">{formatCurrency(apbdes.totalBelanja)}</span>
                </div>
                <div className="apbdes-list">
                  {apbdes.spiBelanja.map((item, i) => {
                    const persen = ((item.jumlah / apbdes.totalBelanja) * 100).toFixed(1);
                    return (
                      <div key={i} className="apbdes-row">
                        <div className="apbdes-row__info">
                          <span className="apbdes-row__name">{item.nama}</span>
                          <span className="apbdes-row__value">{formatCurrency(item.jumlah)}</span>
                        </div>
                        <div className="apbdes-row__bar">
                          <div
                            className="apbdes-row__fill apbdes-row__fill--green"
                            style={{ width: `${persen}%` }}
                          ></div>
                        </div>
                        <span className="apbdes-row__persen">{persen}%</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </main>
  );
}
