import { useParams, Link, useNavigate } from 'react-router-dom';
import { Calendar, ArrowLeft, Tag, Clock, Share2, ChevronRight, Newspaper } from 'lucide-react';
import { useAdmin } from '../context/AdminContext';
import './BeritaDetail.css';

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

function estimateReadTime(text) {
  if (!text) return '1 menit';
  const words = text.trim().split(/\s+/).length;
  const minutes = Math.max(1, Math.round(words / 200));
  return `${minutes} menit`;
}

export default function BeritaDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { beritaData: berita, loading } = useAdmin();

  const artikel = berita.find((b) => b.id === id);
  const related = berita.filter((b) => b.id !== id).slice(0, 3);

  const fallback = '/no_img.png';

  const handleShare = async () => {
    try {
      await navigator.share({ title: artikel?.judul, url: window.location.href });
    } catch {
      navigator.clipboard.writeText(window.location.href);
      alert('Link berhasil disalin!');
    }
  };

  /* ---- Loading ---- */
  if (loading) {
    return (
      <main className="berita-detail-page" id="page-berita-detail">
        <div className="berita-detail-loading container">
          <div className="berita-detail-skeleton">
            <div className="skeleton skeleton--title" />
            <div className="skeleton skeleton--meta" />
            <div className="skeleton skeleton--image" />
            <div className="skeleton skeleton--text" />
            <div className="skeleton skeleton--text" />
            <div className="skeleton skeleton--text skeleton--short" />
          </div>
        </div>
      </main>
    );
  }

  /* ---- Not Found ---- */
  if (!artikel) {
    return (
      <main className="berita-detail-page" id="page-berita-not-found">
        <div className="berita-detail-notfound container">
          <Newspaper size={64} className="notfound-icon" />
          <h2>Berita Tidak Ditemukan</h2>
          <p>Maaf, berita yang Anda cari tidak tersedia atau telah dihapus.</p>
          <Link to="/berita" className="btn-back-primary">
            <ArrowLeft size={16} /> Kembali ke Berita
          </Link>
        </div>
      </main>
    );
  }

  /* ---- Detail ---- */
  const paragraphs = artikel.konten
    ? artikel.konten.split(/\n\n+/).filter(Boolean)
    : [artikel.ringkasan];

  return (
    <main className="berita-detail-page" id="page-berita-detail">

      {/* ---- Hero Banner ---- */}
      <section className="berita-detail-hero" id="berita-detail-hero">
        <img
          src={artikel.gambar || fallback}
          alt={artikel.judul}
          className="berita-detail-hero__bg"
          onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = fallback; }}
        />
        <div className="berita-detail-hero__overlay" />
        <div className="berita-detail-hero__content container">
          {/* Breadcrumb */}
          <nav className="berita-detail-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Beranda</Link>
            <ChevronRight size={14} />
            <Link to="/berita">Berita</Link>
            <ChevronRight size={14} />
            <span className="berita-detail-breadcrumb__current">{artikel.judul}</span>
          </nav>

          <span className="berita-detail-hero__cat">{artikel.kategori}</span>
          <h1 className="berita-detail-hero__title">{artikel.judul}</h1>

          <div className="berita-detail-hero__meta">
            <span>
              <Calendar size={14} />
              {formatDate(artikel.tanggal)}
            </span>
            <span>
              <Clock size={14} />
              {estimateReadTime(artikel.konten)} baca
            </span>
          </div>
        </div>
      </section>

      {/* ---- Body ---- */}
      <section className="berita-detail-body section" id="berita-detail-body">
        <div className="container berita-detail-layout">

          {/* Main Content */}
          <article className="berita-detail-article" id="berita-detail-article">
            {/* Ringkasan / Lead */}
            <p className="berita-detail-lead">{artikel.ringkasan}</p>

            <div className="berita-detail-divider" />

            {/* Konten */}
            <div className="berita-detail-konten">
              {paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            {/* Tags & Share */}
            <div className="berita-detail-footer-row">
              <div className="berita-detail-tag">
                <Tag size={14} />
                <span>{artikel.kategori}</span>
              </div>
              <button
                className="berita-detail-share"
                onClick={handleShare}
                id="btn-share-berita"
                aria-label="Bagikan artikel ini"
              >
                <Share2 size={15} />
                Bagikan
              </button>
            </div>
          </article>

          {/* Sidebar */}
          <aside className="berita-detail-sidebar" id="berita-detail-sidebar">
            <button
              className="btn-back-outline"
              onClick={() => navigate(-1)}
              id="btn-back-berita"
            >
              <ArrowLeft size={15} /> Kembali
            </button>

            {related.length > 0 && (
              <div className="berita-related glass-card">
                <h3 className="berita-related__title">Berita Lainnya</h3>
                <div className="berita-related__list">
                  {related.map((r) => (
                    <Link
                      to={`/berita/${r.id}`}
                      className="berita-related__item"
                      key={r.id}
                      id={`related-berita-${r.id}`}
                    >
                      <div className="berita-related__img-wrap">
                        <img
                          src={r.gambar || fallback}
                          alt={r.judul}
                          onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = fallback; }}
                        />
                      </div>
                      <div className="berita-related__info">
                        <span className="berita-related__cat">{r.kategori}</span>
                        <p className="berita-related__judul">{r.judul}</p>
                        <span className="berita-related__date">
                          <Calendar size={11} />
                          {new Date(r.tanggal).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>
      </section>

      {/* ---- Back to all news CTA ---- */}
      <section className="berita-detail-cta" id="berita-detail-cta">
        <div className="container berita-detail-cta__inner">
          <p>Ingin membaca berita desa lainnya?</p>
          <Link to="/berita" className="btn btn--primary" id="btn-all-berita">
            Lihat Semua Berita <ChevronRight size={16} />
          </Link>
        </div>
      </section>
    </main>
  );
}
