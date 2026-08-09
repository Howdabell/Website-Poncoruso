-- ============================================
-- SUPABASE SCHEMA — Desa Poncoruso
-- ============================================

-- 1. Tabel Berita
CREATE TABLE public.berita (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  judul text NOT NULL,
  kategori text NOT NULL DEFAULT 'Pemerintahan',
  tanggal date NOT NULL DEFAULT CURRENT_DATE,
  ringkasan text NOT NULL,
  konten text,
  gambar text,
  created_at timestamp with time zone DEFAULT now()
);

-- 2. Tabel Wisata
CREATE TABLE public.wisata (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  nama text NOT NULL,
  deskripsi text,
  lokasi text,
  tiket text DEFAULT 'Gratis',
  gambar text,
  created_at timestamp with time zone DEFAULT now()
);

-- 3. Tabel Galeri
CREATE TABLE public.galeri (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  gambar text NOT NULL,
  caption text NOT NULL,
  kategori text NOT NULL DEFAULT 'Alam',
  created_at timestamp with time zone DEFAULT now()
);

-- ============================================
-- RLS POLICIES (Row Level Security)
-- Warning: Terbuka untuk testing/KKN.
-- Di production sungguhan, anon write = bahaya.
-- ============================================

ALTER TABLE public.berita ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.wisata ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.galeri ENABLE ROW LEVEL SECURITY;

-- Allow public read
CREATE POLICY "Public Read Berita" ON public.berita FOR SELECT USING (true);
CREATE POLICY "Public Read Wisata" ON public.wisata FOR SELECT USING (true);
CREATE POLICY "Public Read Galeri" ON public.galeri FOR SELECT USING (true);

-- Allow public write (untuk simplifikasi tanpa Supabase Auth)
CREATE POLICY "Anon Write Berita" ON public.berita FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Anon Write Wisata" ON public.wisata FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Anon Write Galeri" ON public.galeri FOR ALL USING (true) WITH CHECK (true);

-- ============================================
-- SEED DATA (Awal)
-- ============================================

INSERT INTO public.berita (judul, kategori, tanggal, ringkasan, konten, gambar) VALUES
('Musyawarah Desa Tahun 2025 Bahas Prioritas Pembangunan', 'Pemerintahan', '2025-07-15', 'Pemerintah Desa Poncoruso mengadakan Musyawarah Desa (Musdes) tahunan untuk membahas prioritas pembangunan tahun anggaran 2026.', 'Musyawarah Desa (Musdes) Tahun 2025 telah dilaksanakan...', '/hero-1.jpg'),
('Program Vaksinasi Rutin untuk Balita di Posyandu Desa', 'Kesehatan', '2025-07-10', 'Posyandu Desa Poncoruso melaksanakan program vaksinasi rutin untuk balita. Kegiatan ini diikuti oleh lebih dari 50 balita dari kedua dusun.', 'Program vaksinasi rutin telah berhasil dilaksanakan...', '/hero-2.jpg');

INSERT INTO public.wisata (nama, deskripsi, lokasi, tiket, gambar) VALUES
('Bukit Panorama Srumbung', 'Nikmati keindahan pemandangan dari ketinggian Bukit Srumbung. Spot terbaik untuk melihat sunrise.', 'Dusun Srumbung Gunung', 'Rp 5.000', '/hero-2.jpg'),
('Air Terjun Poncoruso', 'Air terjun alami yang tersembunyi di balik rimbunnya pepohonan.', 'Dusun Poncoruso', 'Rp 3.000', '/hero-3.jpg');

INSERT INTO public.galeri (gambar, caption, kategori) VALUES
('/hero-1.jpg', 'Pemandangan Desa Poncoruso', 'Alam'),
('/hero-2.jpg', 'Bukit Panorama Srumbung Gunung', 'Wisata'),
('/hero-3.jpg', 'Kegiatan Masyarakat Desa', 'Kegiatan');
