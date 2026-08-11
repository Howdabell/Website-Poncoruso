import { useRef, useEffect, useCallback } from 'react';
import { User } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';
import SectionHeader from '../components/SectionHeader';
import { useAdmin } from '../context/AdminContext';
import { perangkatDesa, dusun } from '../data/villageData';
import './Pemerintahan.css';

/* ─────────── Mini card component ─────────── */
function BaganCard({ person, variant = 'staff', badge, innerRef }) {
  if (!person) return null;
  return (
    <div className={`bagan-card bagan-card--${variant}`} ref={innerRef}>
      {badge && <span className="bagan-card__badge">{badge}</span>}
      <div className={`bagan-card__photo${variant === 'staff' ? ' bagan-card__photo--sm' : ''}`}>
        {person.foto ? (
          <img src={person.foto} alt={person.nama} />
        ) : (
          <User size={variant === 'kades' ? 36 : variant === 'sekdes' ? 28 : 20} />
        )}
      </div>
      <div className="bagan-card__content">
        <span className="bagan-card__jabatan">{person.jabatan}</span>
        <h4 className="bagan-card__nama">{person.nama}</h4>
        {person.periode && variant === 'kades' && (
          <span className="bagan-card__periode">{person.periode}</span>
        )}
      </div>
    </div>
  );
}

/* ─────────── SVG Org-Chart component ─────────── */
function OrgBagan({ kades, sekdes, kaurs, kasis }) {
  const containerRef = useRef(null);
  const svgRef       = useRef(null);
  const kadesRef     = useRef(null);
  const sekdesRef    = useRef(null);
  const kaurRefs     = useRef([]);
  const kasiRefs     = useRef([]);

  /* Measure a card's position relative to the bagan container */
  const rc = (el) => {
    if (!el || !containerRef.current) return null;
    const e = el.getBoundingClientRect();
    const c = containerRef.current.getBoundingClientRect();
    return {
      left:   e.left   - c.left,
      right:  e.right  - c.left,
      cx:     e.left   - c.left + e.width  / 2,
      top:    e.top    - c.top,
      bottom: e.bottom - c.top,
      width:  e.width,
      height: e.height,
    };
  };

  const draw = useCallback(() => {
    const svg = svgRef.current;
    const con = containerRef.current;
    if (!svg || !con) return;

    while (svg.firstChild) svg.removeChild(svg.firstChild);
    if (window.innerWidth < 880) return;

    svg.setAttribute('width',  con.offsetWidth);
    svg.setAttribute('height', con.scrollHeight);

    const SC = '#C9A84C'; // Solid command line colour
    const DC = '#E5A93C'; // Dashed coordination line colour

    const mkLine = (x1, y1, x2, y2, color, width, dash) => {
      if ([x1, y1, x2, y2].some(v => isNaN(v) || !isFinite(v))) return;
      const ln = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      ln.setAttribute('x1', Math.round(x1)); ln.setAttribute('y1', Math.round(y1));
      ln.setAttribute('x2', Math.round(x2)); ln.setAttribute('y2', Math.round(y2));
      ln.setAttribute('stroke', color);
      ln.setAttribute('stroke-width', width);
      ln.setAttribute('stroke-linecap', 'square');
      if (dash) ln.setAttribute('stroke-dasharray', dash);
      svg.appendChild(ln);
    };

    const S  = (x1,y1,x2,y2) => mkLine(x1,y1,x2,y2, SC, '2.5', null);
    const D  = (x1,y1,x2,y2) => mkLine(x1,y1,x2,y2, DC, '2',   '7,5');

    /* ── Collect all measured rects ── */
    const kc   = rc(kadesRef.current);
    const sc   = rc(sekdesRef.current);
    const kEs  = kaurRefs.current.slice(0, kaurs.length).map(rc).filter(Boolean);
    const ksEs = kasiRefs.current.slice(0, kasis.length).map(rc).filter(Boolean);

    if (!kc || !sc || ksEs.length === 0) return;

    /* ── SPINE is the vertical axis = center of Kades card ── */
    const spineX   = kc.cx;          // x of the vertical spine (center of Kades)
    const spineTop = kc.bottom;      // spine starts at bottom of Kades card

    const kasiJY   = Math.min(...ksEs.map(k => k.top)) - 28; // Kasi junction Y
    const kasiMinX = Math.min(...ksEs.map(k => k.cx));
    const kasiMaxX = Math.max(...ksEs.map(k => k.cx));

    /* ── 1. MAIN SPINE (Kades → Kasi junction) ── */
    S(spineX,     spineTop, spineX,     kasiJY);   // solid spine
    D(spineX + 6, spineTop, spineX + 6, kasiJY);   // parallel dashed

    /* ── 2. BRANCH: spine → Sekretaris Desa ── */
    const branchY  = sc.top  + sc.height * 0.45;   // mid of Sekdes card
    const branchYD = branchY + 6;
    S(spineX,     branchY,  sc.left, branchY);      // solid arm
    D(spineX + 6, branchYD, sc.left, branchYD);     // dashed arm

    /* ── 3. Sekdes → Kaur junction ── */
    if (kEs.length > 0) {
      const kaurJY   = Math.min(...kEs.map(k => k.top)) - 22;
      const kaurMinX = Math.min(...kEs.map(k => k.cx));
      const kaurMaxX = Math.max(...kEs.map(k => k.cx));

      // vertical drop from Sekdes
      S(sc.cx, sc.bottom, sc.cx, kaurJY);

      // horizontal bar across Kaurs
      S(kaurMinX, kaurJY, kaurMaxX, kaurJY);

      // drops into each Kaur
      kEs.forEach(k => S(k.cx, kaurJY, k.cx, k.top));

      /* ── 4. Coordination: Kaur zone → Kasi junction (dashed) ── */
      const kaurBottomY  = Math.max(...kEs.map(k => k.bottom));
      const kaurCenterX  = (kaurMinX + kaurMaxX) / 2;
      D(kaurCenterX, kaurBottomY, kaurCenterX, kasiJY);
    }

    /* ── 5. Kasi junction horizontal bars + drops ──
       IMPORTANT: extend bar all the way left to spineX so the
       vertical spine lands on the bar (not floating in empty space).
    ── */
    const kasiBarLeft  = Math.min(spineX, kasiMinX);
    const kasiBarRight = kasiMaxX;

    // solid bar (from spine to rightmost kasi)
    S(kasiBarLeft, kasiJY,     kasiBarRight, kasiJY);
    // dashed bar parallel, slightly above
    D(kasiBarLeft, kasiJY - 6, kasiBarRight, kasiJY - 6);

    ksEs.forEach(k => {
      S(k.cx,     kasiJY,     k.cx,     k.top);   // solid drop
      D(k.cx + 5, kasiJY - 6, k.cx + 5, k.top);  // dashed drop beside it
    });

  }, [kaurs.length, kasis.length]);

  useEffect(() => {
    const t  = setTimeout(draw, 120);
    const ro = new ResizeObserver(draw);
    if (containerRef.current) ro.observe(containerRef.current);
    window.addEventListener('resize', draw);
    return () => { clearTimeout(t); ro.disconnect(); window.removeEventListener('resize', draw); };
  }, [draw]);

  /* ─── JSX Layout ─── */
  return (
    <div ref={containerRef} className="bagan bagan--official" id="bagan-struktur">
      <svg ref={svgRef} className="bagan__svg" aria-hidden="true" />

      {/* Lampiran stamp */}
      <div className="bagan__lampiran-bar">
        <div className="bagan__lampiran-box">
          <span className="bagan__lampiran-label">LAMPIRAN :</span>
          <span className="bagan__lampiran-title">PERATURAN DESA PONCORUSO</span>
          <span className="bagan__lampiran-sub">Nomor : 3 Tahun 2016</span>
        </div>
      </div>

      {/* ── LEVEL 1: Kepala Desa (top, left-aligned with spine) ── */}
      <div className="bagan__level bagan__level--1">
        <div ref={kadesRef} className="bagan__card-anchor">
          <BaganCard person={kades} variant="kades" badge="Kepala Desa" />
        </div>
      </div>

      {/* ── LEVEL 2+3: Sekretaris Desa + Kaur (right column, below Kades) ── */}
      <div className="bagan__level bagan__level--sekretariat">
        {/* Spacer on left (aligns with spine/kades column) */}
        <div className="bagan__spine-spacer" aria-hidden="true" />

        {/* Sekdes + Kaur group on the right */}
        <div className="bagan__sekretariat-group">
          <div ref={sekdesRef} className="bagan__card-anchor">
            <BaganCard person={sekdes} variant="sekdes" badge="Sekretaris Desa" />
          </div>

          {kaurs.length > 0 && (
            <div className="bagan__kaur-group">
              <span className="bagan__tier-subtitle">KEPALA URUSAN (KAUR)</span>
              <div className="bagan__cards-row">
                {kaurs.map((k, i) => (
                  <BaganCard
                    key={i}
                    person={k}
                    variant="staff"
                    innerRef={el => { kaurRefs.current[i] = el; }}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ── LEVEL 4: Kepala Seksi — full width ── */}
      <div className="bagan__tier-header">
        <span className="bagan__tier-title">KEPALA SEKSI (KASI)</span>
      </div>
      <div className="bagan__cards-row bagan__kasi-row">
        {kasis.map((k, i) => (
          <BaganCard
            key={i}
            person={k}
            variant="staff"
            innerRef={el => { kasiRefs.current[i] = el; }}
          />
        ))}
      </div>

      {/* ── Legend ── */}
      <div className="bagan__legend">
        <span className="bagan__legend-title">KETERANGAN :</span>
        <div className="bagan__legend-items">
          <div className="bagan__legend-item">
            <span className="bagan__legend-line bagan__legend-line--solid"></span>
            <span className="bagan__legend-text">
              <strong>GARIS PENUGASAN / KOMANDO</strong> (Wewenang &amp; Instruksi Langsung)
            </span>
          </div>
          <div className="bagan__legend-item">
            <span className="bagan__legend-line bagan__legend-line--dashed"></span>
            <span className="bagan__legend-text">
              <strong>GARIS KOORDINASI</strong> (Kerja Sama &amp; Fasilitasi Teknis)
            </span>
          </div>
        </div>
      </div>

    </div>
  );
}

/* ─────────── Main Page ─────────── */
export default function Pemerintahan() {
  const { pemerintahanData } = useAdmin();

  const hasData = pemerintahanData && pemerintahanData.length > 0;

  const kadesRaw = hasData
    ? (pemerintahanData.find((p) => p.urutan === 1) || perangkatDesa.kepalaDesa)
    : perangkatDesa.kepalaDesa;
  const kades = { ...perangkatDesa.kepalaDesa, ...kadesRaw, foto: kadesRaw.foto || perangkatDesa.kepalaDesa.foto };

  const sekdesRaw = hasData
    ? (pemerintahanData.find((p) => p.urutan === 2) || perangkatDesa.sekretaris)
    : perangkatDesa.sekretaris;
  const sekdes = { ...perangkatDesa.sekretaris, ...sekdesRaw, foto: sekdesRaw.foto || perangkatDesa.sekretaris.foto };

  const bpd = hasData && pemerintahanData.some(p => p.jabatan.includes('BPD'))
    ? pemerintahanData.filter((p) => p.jabatan.includes('BPD'))
    : perangkatDesa.bpd;

  const allPerangkat = hasData && pemerintahanData.some(p => p.urutan > 2 && !p.jabatan.includes('BPD'))
    ? pemerintahanData.filter((p) => p.urutan > 2 && !p.jabatan.includes('BPD'))
    : perangkatDesa.perangkat;

  const kaurs = allPerangkat.filter(p => p.jabatan.toLowerCase().includes('kaur'));
  const kasis = allPerangkat.filter(p => p.jabatan.toLowerCase().includes('kasi'));

  const defaultKadus = dusun.map(d => ({
    nama: d.kepala ? d.kepala.replace(/^Bapak\s+/, '') : d.nama,
    jabatan: d.id === 'krajan-poncoruso' ? 'Kepala Dusun Poncoruso' : 'Kepala Dusun Srumbung',
    foto: null,
  }));

  const kadusFound = allPerangkat.filter(p => p.jabatan.toLowerCase().includes('dusun') || p.jabatan.toLowerCase().includes('kadus'));
  const kadus = kadusFound.length > 0 ? kadusFound : defaultKadus;

  const stafs = allPerangkat.filter(p => 
    p.jabatan.toLowerCase().includes('staf') || 
    (!p.jabatan.toLowerCase().includes('kaur') && !p.jabatan.toLowerCase().includes('kasi') && !p.jabatan.toLowerCase().includes('dusun') && !p.jabatan.toLowerCase().includes('kadus'))
  );

  return (
    <main className="pemerintahan-page" id="page-pemerintahan">

      {/* ── Hero ── */}
      <section className="page-hero" id="pemerintahan-hero">
        <img src="/hero-3.jpg" alt="Pemerintahan Desa" className="page-hero__bg" />
        <div className="page-hero__overlay"></div>
        <div className="page-hero__content container">
          <span className="text-uppercase text-accent">Struktur Organisasi</span>
          <h1>Pemerintahan<br /><span className="text-accent font-italic">Desa Poncoruso</span></h1>
          <p>Melayani masyarakat dengan penuh dedikasi dan transparansi</p>
        </div>
      </section>

      {/* ── Sambutan ── */}
      <section className="section" id="sambutan-section">
        <div className="container">
          <div className="sambutan">
            <ScrollReveal className="reveal-left">
              <div className="sambutan__photo">
                {kades.foto ? (
                  <img src={kades.foto} alt={kades.nama} className="sambutan__photo-img" />
                ) : (
                  <div className="sambutan__photo-placeholder"><User size={64} /></div>
                )}
                <div className="sambutan__photo-accent"></div>
              </div>
            </ScrollReveal>
            <ScrollReveal className="reveal-right">
              <div className="sambutan__content">
                <span className="text-uppercase text-accent">Sambutan</span>
                <h2>Kepala Desa Poncoruso</h2>
                <div className="gold-line"></div>
                <blockquote className="sambutan__quote">
                  {kades.sambutan || 'Assalamualaikum Wr. Wb. Selamat datang di Website Resmi Desa Poncoruso. Website ini kami hadirkan sebagai media informasi dan transparansi pemerintahan desa.'}
                </blockquote>
                <div className="sambutan__info">
                  <h4>{kades.nama}</h4>
                  <p className="text-accent">{kades.jabatan}</p>
                  <p className="text-muted">{kades.periode || 'Periode 2021 – 2027'}</p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ── Struktur Bagan ── */}
      <section className="section section--accent" id="struktur-section">
        <div className="container">
          <SectionHeader subtitle="Organisasi" title="Struktur Pemerintahan Desa" />
          <ScrollReveal>
            <OrgBagan
              kades={kades}
              sekdes={sekdes}
              kaurs={kaurs}
              kasis={kasis}
            />
          </ScrollReveal>
        </div>
      </section>

      {/* ── BPD ── */}
      <section className="section" id="bpd-section">
        <div className="container">
          <SectionHeader subtitle="Pengawasan" title="Badan Permusyawaratan Desa (BPD)" />
          <div className="bpd-grid stagger-children">
            {bpd.map((b, i) => (
              <ScrollReveal key={i}>
                <div className="bpd-card glass-card" id={`bpd-${i}`}>
                  <div className="bpd-card__photo">
                    {b.foto
                      ? <img src={b.foto} alt={b.nama} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }} />
                      : <User size={28} />}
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
