import { Link } from 'react-router-dom';
import { useAdmin } from '../context/AdminContext';

export default function Dashboard() {
  const {
    beritaData,
    wisataData,
    galeriData,
    pemerintahanData,
    demografiData,
    layananData,
    umkmData,
    apbdesData,
    loading,
  } = useAdmin();

  const stats = [
    {
      label: 'Total Berita',
      value: beritaData.length,
      link: '/admin/berita',
      color: 'gold',
      desc: 'Artikel & Pengumuman',
    },
    {
      label: 'Total Wisata',
      value: wisataData.length,
      link: '/admin/wisata',
      color: 'green',
      desc: 'Destinasi Wisata Desa',
    },
    {
      label: 'Total Galeri',
      value: galeriData.length,
      link: '/admin/galeri',
      color: 'emerald',
      desc: 'Foto & Dokumentasi',
    },
    {
      label: 'Total Pemerintahan',
      value: pemerintahanData.length,
      link: '/admin/pemerintahan',
      color: 'amber',
      desc: 'Perangkat Desa',
    },
    {
      label: 'Total Demografi',
      value: demografiData.length,
      link: '/admin/demografi',
      color: 'sky',
      desc: 'Data Penduduk & Statistik',
    },
    {
      label: 'Total Layanan',
      value: layananData.length,
      link: '/admin/layanan',
      color: 'blue',
      desc: 'Layanan Publik Desa',
    },
    {
      label: 'Total UMKM',
      value: umkmData.length,
      link: '/admin/umkm',
      color: 'purple',
      desc: 'Usaha Mikro dan Kecil',
    },
    {
      label: 'Total APBDes',
      value: apbdesData.length,
      link: '/admin/apbdes',
      color: 'rose',
      desc: 'Anggaran Desa',
    },
  ];

  const formatDate = (dateStr) => {
    if (!dateStr) return '-';
    try {
      return new Date(dateStr).toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      });
    } catch {
      return dateStr;
    }
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '50vh', color: 'var(--admin-muted)' }}>
        <p>Memuat data dari database...</p>
      </div>
    );
  }

  return (
    <div>
      {/* Page Header */}
      <div className="admin-page-header">
        <div className="admin-page-header-text">
          <h2>Dashboard</h2>
          <p>Selamat datang di panel admin Desa Poncoruso</p>
        </div>
      </div>

      {/* Stats */}
      <div className="admin-stats-grid">
        {stats.map((s) => (
          <Link
            key={s.label}
            to={s.link}
            className={`admin-stat-card admin-stat-card--${s.color}`}
          >
            <div className="admin-stat-value">{s.value}</div>
            <div className="admin-stat-label">{s.label}</div>
            <div style={{ color: 'var(--admin-muted)', fontSize: '0.78rem' }}>{s.desc}</div>
          </Link>
        ))}
      </div>

      {/* Recent Berita Table */}
      <div className="admin-section">
        <div className="admin-section-header">
          <h3>Berita Terbaru</h3>
          <Link to="/admin/berita" className="admin-link">
            Kelola Semua →
          </Link>
        </div>
        {beritaData.length === 0 ? (
          <div className="admin-empty">
            <div className="admin-empty-icon" aria-hidden="true"></div>
            <p>Belum ada berita. Tambahkan berita pertama!</p>
          </div>
        ) : (
          <div className="admin-table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Judul</th>
                  <th>Kategori</th>
                  <th>Tanggal</th>
                </tr>
              </thead>
              <tbody>
                {beritaData.slice(0, 6).map((b) => (
                  <tr key={b.id}>
                    <td className="admin-cell-title">{b.judul}</td>
                    <td>
                      <span className="admin-badge">{b.kategori}</span>
                    </td>
                    <td>{formatDate(b.tanggal)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Quick links */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
          gap: '16px',
        }}
      >
        {[
          { to: '/admin/berita', label: 'Tambah Berita', color: '#C9A84C' },
          { to: '/admin/wisata', label: 'Tambah Wisata', color: '#5B8A3C' },
          { to: '/admin/galeri', label: 'Tambah Foto Galeri', color: '#2D6A4F' },
          { to: '/admin/pemerintahan', label: 'Tambah Perangkat', color: '#D97706' },
          { to: '/admin/demografi', label: 'Tambah Data Demografi', color: '#0EA5E9' },
          { to: '/admin/layanan', label: 'Tambah Layanan', color: '#2563EB' },
          { to: '/admin/umkm', label: 'Tambah UMKM', color: '#8B5CF6' },
          { to: '/admin/apbdes', label: 'Tambah APBDes', color: '#E11D48' },
        ].map((q) => (
          <Link
            key={q.to}
            to={q.to}
            style={{
              background: '#fffdf9',
              border: `1px solid ${q.color}25`,
              borderLeft: `3px solid ${q.color}`,
              borderRadius: '10px',
              padding: '16px 20px',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              color: '#23341f',
              textDecoration: 'none',
              fontSize: '0.9rem',
              fontWeight: '500',
              transition: 'all 250ms ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = '#f4ebdc';
              e.currentTarget.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = '#fffdf9';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            {q.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
