-- ============================================
-- SUPABASE SCHEMA TAHAP 2 — Desa Poncoruso
-- ============================================

-- 1. Tabel Pemerintahan
CREATE TABLE public.pemerintahan (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  nama text NOT NULL,
  jabatan text NOT NULL,
  foto text,
  urutan int DEFAULT 99,
  created_at timestamp with time zone DEFAULT now()
);

-- 2. Tabel Demografi
CREATE TABLE public.demografi (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  kategori text NOT NULL, -- 'Agama', 'Pendidikan', 'Pekerjaan', 'Umum'
  nama text NOT NULL,
  jumlah numeric NOT NULL,
  created_at timestamp with time zone DEFAULT now()
);

-- 3. Tabel Layanan Publik
CREATE TABLE public.layanan_publik (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  nama text NOT NULL,
  ikon text DEFAULT 'FileText',
  deskripsi text,
  persyaratan text, -- Disimpan dengan newline (bisa JSON kalau prefer)
  prosedur text,    -- Disimpan dengan newline
  estimasi_waktu text,
  biaya text,
  created_at timestamp with time zone DEFAULT now()
);

-- 4. Tabel UMKM
CREATE TABLE public.umkm (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  nama text NOT NULL,
  deskripsi text,
  pemilik text,
  kontak text,
  kategori text,
  created_at timestamp with time zone DEFAULT now()
);

-- 5. Tabel APBDes
CREATE TABLE public.apbdes (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  tahun int NOT NULL,
  kategori text NOT NULL, -- 'Pendapatan' atau 'Belanja'
  nama text NOT NULL,
  jumlah numeric NOT NULL,
  created_at timestamp with time zone DEFAULT now()
);

-- ============================================
-- RLS POLICIES (Row Level Security)
-- ============================================

ALTER TABLE public.pemerintahan ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.demografi ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.layanan_publik ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.umkm ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.apbdes ENABLE ROW LEVEL SECURITY;

-- Allow public read
CREATE POLICY "Public Read Pemerintahan" ON public.pemerintahan FOR SELECT USING (true);
CREATE POLICY "Public Read Demografi" ON public.demografi FOR SELECT USING (true);
CREATE POLICY "Public Read Layanan Publik" ON public.layanan_publik FOR SELECT USING (true);
CREATE POLICY "Public Read UMKM" ON public.umkm FOR SELECT USING (true);
CREATE POLICY "Public Read APBDes" ON public.apbdes FOR SELECT USING (true);

-- Allow public write (untuk testing/admin tanpa Supabase Auth)
CREATE POLICY "Anon Write Pemerintahan" ON public.pemerintahan FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Anon Write Demografi" ON public.demografi FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Anon Write Layanan Publik" ON public.layanan_publik FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Anon Write UMKM" ON public.umkm FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Anon Write APBDes" ON public.apbdes FOR ALL USING (true) WITH CHECK (true);

-- ============================================
-- SEED DATA 
-- ============================================

-- Pemerintahan
INSERT INTO public.pemerintahan (nama, jabatan, urutan) VALUES
('H. Ahmad Suparjo, S.Pd', 'Kepala Desa', 1),
('Sri Wahyuni, S.AP', 'Sekretaris Desa', 2),
('Siti Aminah', 'Kaur Keuangan', 3),
('Ir. Sugiyanto', 'Ketua BPD', 4);

-- Demografi (Contoh)
INSERT INTO public.demografi (kategori, nama, jumlah) VALUES
('Umum', 'Total Penduduk', 4852),
('Agama', 'Islam', 4720),
('Pendidikan', 'SMA/Sederajat', 1420),
('Pekerjaan', 'Petani', 1250);

-- Layanan Publik
INSERT INTO public.layanan_publik (nama, ikon, deskripsi, persyaratan, prosedur, estimasi_waktu, biaya) VALUES
('Surat Keterangan Tidak Mampu (SKTM)', 'FileText', 'Surat keterangan keluarga kurang mampu.', 'Fotocopy KTP
Fotocopy KK
Pengantar RT/RW', 'Isi formulir
Serahkan ke desa
Tunggu ttd Kepala Desa', '1-2 hari kerja', 'Gratis');

-- UMKM
INSERT INTO public.umkm (nama, deskripsi, pemilik, kontak, kategori) VALUES
('Keripik Tempe Bu Darmi', 'Keripik tempe renyah rasa khas.', 'Ibu Darmi', '0812-xxxx-xxxx', 'Makanan'),
('Kopi Srumbung', 'Kopi arabika premium lereng Srumbung.', 'Kelompok Tani Maju', '0856-xxxx-xxxx', 'Minuman');

-- APBDes
INSERT INTO public.apbdes (tahun, kategori, nama, jumlah) VALUES
(2025, 'Pendapatan', 'Dana Desa (DD)', 950000000),
(2025, 'Belanja', 'Bidang Pembangunan Desa', 680000000);
