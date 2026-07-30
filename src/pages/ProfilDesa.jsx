import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Mountain, Droplets, Thermometer, Users, GraduationCap, Briefcase } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';
import SectionHeader from '../components/SectionHeader';
import StatCounter from '../components/StatCounter';
import { sejarah, visiMisi, geografi, dusun } from '../data/villageData';
import { useAdmin } from '../context/AdminContext';
import './ProfilDesa.css';

export default function ProfilDesa() {
  const { demografiData, demografiEducationData, demografiJobData, demografiSummaryData } = useAdmin();

  const summary = demografiSummaryData && demografiSummaryData.length > 0 ? demografiSummaryData[0] : null;

  const totalPenduduk = summary ? summary.total_penduduk : (demografiData.find(d => d.nama === 'Total Penduduk') ? Number(demografiData.find(d => d.nama === 'Total Penduduk').jumlah) : 4852);
  const lakilaki = summary ? summary.laki : (demografiData.find(d => d.nama === 'Laki-laki') ? Number(demografiData.find(d => d.nama === 'Laki-laki').jumlah) : 2438);
  const perempuan = summary ? summary.perempuan : (demografiData.find(d => d.nama === 'Perempuan') ? Number(demografiData.find(d => d.nama === 'Perempuan').jumlah) : 2414);
  const kk = demografiData.find(d => d.nama === 'Kepala Keluarga') ? Number(demografiData.find(d => d.nama === 'Kepala Keluarga').jumlah) : 1524;

  const pekerjaan = demografiJobData.slice().sort((a,b) => (b.jumlah || 0) - (a.jumlah || 0));
  const pendidikan = demografiEducationData.slice().sort((a,b) => b.jumlah - a.jumlah);

  return (
    <main className="profil-page" id="page-profil">
      {/* Hero */}
      <section className="page-hero" id="profil-hero">
        <img src="/hero-1.jpg" alt="Desa Poncoruso" className="page-hero__bg" />
        <div className="page-hero__overlay"></div>
        <div className="page-hero__content container">
          <span className="text-uppercase text-accent">Mengenal Desa</span>
          <h1>Profil Desa<br /><span className="text-accent font-italic">Poncoruso</span></h1>
          <p>Kecamatan Bawen, Kabupaten Semarang, Jawa Tengah</p>
        </div>
      </section>

      {/* Sejarah */}
      <section className="section" id="sejarah-section">
        <div className="container">
          <div className="profil-split">
            <ScrollReveal className="reveal-left">
              <div className="profil-split__content">
                <SectionHeader subtitle="Asal Usul" title={sejarah.judul} centered={false} />
                {sejarah.konten.map((p, i) => (
                  <p key={i} className="profil-text">{p}</p>
                ))}
              </div>
            </ScrollReveal>
            <ScrollReveal className="reveal-right">
              <div className="profil-split__image">
                <img src="/hero-2.jpg" alt="Sejarah Desa" />
                <div className="profil-split__accent-border"></div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Visi Misi */}
      <section className="section section--accent" id="visimisi-section">
        <div className="container">
          <SectionHeader subtitle="Arah Pembangunan" title="Visi & Misi" />

          <ScrollReveal>
            <div className="visi-card glass-card">
              <span className="visi-card__label text-uppercase">Visi</span>
              <h3 className="visi-card__text">"{visiMisi.visi}"</h3>
            </div>
          </ScrollReveal>

          <div className="misi-grid">
            {visiMisi.misi.map((m, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <div className="misi-item glass-card">
                  <span className="misi-item__number">0{i + 1}</span>
                  <p>{m}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Geografi */}
      <section className="section" id="geografi-section">
        <div className="container">
          <SectionHeader subtitle="Wilayah" title="Letak Geografis" />

          <div className="geo-grid">
            <ScrollReveal className="reveal-left">
              <div className="geo-info">
                <p className="profil-text">{geografi.topografi}</p>
                <div className="geo-stats">
                  <div className="geo-stat glass-card">
                    <MapPin size={24} className="text-accent" />
                    <div>
                      <strong>{geografi.luasWilayah} {geografi.satuanLuas}</strong>
                      <span>Luas Wilayah</span>
                    </div>
                  </div>
                  <div className="geo-stat glass-card">
                    <Mountain size={24} className="text-accent" />
                    <div>
                      <strong>{geografi.ketinggian} {geografi.satuanKetinggian}</strong>
                      <span>Ketinggian</span>
                    </div>
                  </div>
                  <div className="geo-stat glass-card">
                    <Droplets size={24} className="text-accent" />
                    <div>
                      <strong>{geografi.curahHujan} mm/th</strong>
                      <span>Curah Hujan</span>
                    </div>
                  </div>
                  <div className="geo-stat glass-card">
                    <Thermometer size={24} className="text-accent" />
                    <div>
                      <strong>{geografi.suhu}°C</strong>
                      <span>Suhu Rata-rata</span>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal className="reveal-right">
              <div className="geo-batas glass-card">
                <h4>Batas Wilayah</h4>
                <div className="batas-grid">
                  <div className="batas-item">
                    <span className="batas-label">Utara</span>
                    <span className="batas-value">{geografi.batasWilayah.utara}</span>
                  </div>
                  <div className="batas-item">
                    <span className="batas-label">Selatan</span>
                    <span className="batas-value">{geografi.batasWilayah.selatan}</span>
                  </div>
                  <div className="batas-item">
                    <span className="batas-label">Timur</span>
                    <span className="batas-value">{geografi.batasWilayah.timur}</span>
                  </div>
                  <div className="batas-item">
                    <span className="batas-label">Barat</span>
                    <span className="batas-value">{geografi.batasWilayah.barat}</span>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Demografi */}
      <section className="section section--dark" id="demografi-section">
        <div className="container">
          <SectionHeader subtitle="Data Penduduk" title="Demografi Desa" />

          <div className="demo-stats stagger-children">
            <ScrollReveal>
              <div className="demo-stat-card glass-card">
                <Users size={28} className="text-accent" />
                <StatCounter value={totalPenduduk} label="Total Penduduk" suffix="Jiwa" />
              </div>
            </ScrollReveal>
            <ScrollReveal>
              <div className="demo-stat-card glass-card">
                <span className="demo-icon-text">♂</span>
                <StatCounter value={lakilaki} label="Laki-laki" suffix="Jiwa" />
              </div>
            </ScrollReveal>
            <ScrollReveal>
              <div className="demo-stat-card glass-card">
                <span className="demo-icon-text">♀</span>
                <StatCounter value={perempuan} label="Perempuan" suffix="Jiwa" />
              </div>
            </ScrollReveal>
            <ScrollReveal>
              <div className="demo-stat-card glass-card">
                <Users size={28} className="text-accent" />
                <StatCounter value={kk} label="Kepala Keluarga" suffix="KK" />
              </div>
            </ScrollReveal>
          </div>

          {/* Pekerjaan Chart */}
          <div className="demo-charts">
            <ScrollReveal className="reveal-left">
              <div className="demo-chart glass-card">
                <h4><Briefcase size={18} /> Mata Pencaharian</h4>
                <div className="bar-chart">
                  {pekerjaan.map((p, i) => {
                    const nums = pekerjaan.map(x => Number(x.jumlah || 0));
                    const maxVal = nums.length ? Math.max(...nums) : 1;
                    const val = Number(p.jumlah || 0);
                    const width = (val / maxVal) * 100;
                    const label = p.pekerjaan || p.nama || '';
                    return (
                      <div key={i} className="bar-chart__row">
                        <span className="bar-chart__label">{label}</span>
                        <div className="bar-chart__track">
                          <div className="bar-chart__fill" style={{ width: `${width}%` }}></div>
                        </div>
                        <span className="bar-chart__value">{val.toLocaleString('id-ID')}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal className="reveal-right">
              <div className="demo-chart glass-card">
                <h4><GraduationCap size={18} /> Tingkat Pendidikan</h4>
                <div className="bar-chart">
                  {pendidikan.map((p, i) => {
                    const maxVal = Math.max(...pendidikan.map(x => Number(x.jumlah || 0)));
                    const val = Number(p.jumlah || 0);
                    const width = (val / maxVal) * 100;
                    const label = p.tingkat || p.nama || '';
                    return (
                      <div key={i} className="bar-chart__row">
                        <span className="bar-chart__label">{label}</span>
                        <div className="bar-chart__track">
                          <div className="bar-chart__fill bar-chart__fill--alt" style={{ width: `${width}%` }}></div>
                        </div>
                        <span className="bar-chart__value">{val.toLocaleString('id-ID')}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Dusun Details */}
      <section className="section" id="dusun-detail-section">
        <div className="container">
          <SectionHeader subtitle="Wilayah Desa" title="Profil Dusun" />

          {dusun.map((d, i) => (
            <ScrollReveal key={d.id}>
              <div className={`dusun-detail ${i % 2 === 1 ? 'dusun-detail--reverse' : ''}`} id={`dusun-detail-${d.id}`}>
                <div className="dusun-detail__image">
                  <img src={d.gambar} alt={d.nama} />
                  <div className="dusun-detail__number">0{i + 1}</div>
                </div>
                <div className="dusun-detail__content">
                  <h3>{d.nama}</h3>
                  <div className="gold-line"></div>
                  <p>{d.deskripsi}</p>
                  <div className="dusun-detail__info">
                    <div className="dusun-detail__info-item">
                      <span className="text-accent">Kepala Dusun</span>
                      <strong>{d.kepala}</strong>
                    </div>
                    <div className="dusun-detail__info-item">
                      <span className="text-accent">Penduduk</span>
                      <strong>{d.penduduk.toLocaleString('id-ID')} Jiwa</strong>
                    </div>
                    <div className="dusun-detail__info-item">
                      <span className="text-accent">RT/RW</span>
                      <strong>{d.rtRw}</strong>
                    </div>
                  </div>
                  <div className="dusun-detail__tags">
                    {d.keunggulan.map((k, j) => (
                      <span key={j} className="dusun-card__tag">{k}</span>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </main>
  );
}
