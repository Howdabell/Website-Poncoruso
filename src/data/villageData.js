/* ========================================
   VILLAGE DATA — Desa Poncoruso
   Kec. Bawen, Kab. Semarang
   ========================================
   Semua data di bawah ini bersifat placeholder.
   Silakan ganti dengan data asli desa.
   ======================================== */

export const desaInfo = {
  nama: 'Desa Poncoruso',
  kecamatan: 'Bawen',
  kabupaten: 'Semarang',
  provinsi: 'Jawa Tengah',
  kodePos: '50661',
  telepon: '(024) 6921xxx',
  email: 'desa.poncoruso@gmail.com',
  alamat: 'Jl. Raya Poncoruso, Kec. Bawen, Kab. Semarang, Jawa Tengah',
  tagline: 'Desa yang Asri, Maju, dan Berbudaya',
  deskripsiSingkat: 'Desa Poncoruso terletak di Kecamatan Bawen, Kabupaten Semarang, Jawa Tengah. Desa ini terbagi menjadi dua dusun yaitu Dusun Srumbung Gunung dan Dusun Poncoruso, dikelilingi oleh keindahan alam pegunungan dan hamparan sawah yang subur.',
};

export const sejarah = {
  judul: 'Sejarah Desa Poncoruso',
  konten: [
    'Desa Poncoruso memiliki sejarah panjang yang tak terpisahkan dari perkembangan Kabupaten Semarang. Nama "Poncoruso" berasal dari bahasa Jawa kuno yang memiliki makna mendalam terkait dengan kesuburan tanah dan keharmonisan masyarakat.',
    'Pada masa kolonial Belanda, wilayah ini merupakan bagian dari onderdistrict Bawen yang dikenal sebagai daerah pertanian yang subur. Masyarakat desa telah lama mengandalkan pertanian padi dan palawija sebagai mata pencaharian utama.',
    'Seiring berjalannya waktu, Desa Poncoruso terus berkembang dan beradaptasi dengan perubahan zaman. Pada era kemerdekaan, desa ini aktif berpartisipasi dalam pembangunan nasional melalui berbagai program pemerintah.',
    'Saat ini, Desa Poncoruso terdiri dari dua dusun yaitu Dusun Srumbung Gunung dan Dusun Poncoruso, yang masing-masing memiliki keunikan dan potensi tersendiri. Desa ini terus berkomitmen untuk memajukan kesejahteraan masyarakat melalui berbagai program pembangunan yang berkelanjutan.',
  ],
};

export const visiMisi = {
  visi: 'Terwujudnya Desa Poncoruso yang Maju, Mandiri, Sejahtera, dan Berbudaya berlandaskan Gotong Royong.',
  misi: [
    'Meningkatkan kualitas pelayanan publik yang transparan dan akuntabel kepada seluruh masyarakat desa.',
    'Mengembangkan potensi ekonomi lokal melalui pemberdayaan UMKM dan optimalisasi sumber daya alam.',
    'Membangun infrastruktur desa yang berkualitas untuk menunjang aktivitas masyarakat.',
    'Meningkatkan kualitas sumber daya manusia melalui pendidikan dan pelatihan.',
    'Melestarikan nilai-nilai budaya lokal dan kearifan lokal sebagai identitas desa.',
    'Mewujudkan tata kelola pemerintahan desa yang baik, bersih, dan bertanggung jawab.',
  ],
};

export const geografi = {
  luasWilayah: '325,7',
  satuanLuas: 'Hektar',
  batasWilayah: {
    utara: 'Desa Kandangan',
    selatan: 'Desa Bawen',
    timur: 'Desa Asinan',
    barat: 'Desa Lemah Ireng',
  },
  ketinggian: '480',
  satuanKetinggian: 'mdpl',
  curahHujan: '2.500',
  suhu: '22-30',
  topografi: 'Desa Poncoruso terletak di lereng pegunungan dengan topografi berbukit-bukit yang indah. Wilayah ini dilalui oleh beberapa aliran sungai kecil yang menjadi sumber pengairan bagi lahan pertanian. Hamparan sawah terasering menjadi pemandangan khas yang mempesona.',
};

export const demografi = {
  totalPenduduk: 4852,
  lakilaki: 2438,
  perempuan: 2414,
  kepalaKeluarga: 1524,
  rtRw: '8 RT / 4 RW',
  kepadatan: '14,9',
  satuanKepadatan: 'jiwa/ha',
  agama: [
    { nama: 'Islam', jumlah: 4720, persentase: 97.3 },
    { nama: 'Kristen', jumlah: 85, persentase: 1.8 },
    { nama: 'Katolik', jumlah: 42, persentase: 0.9 },
    { nama: 'Lainnya', jumlah: 5, persentase: 0.1 },
  ],
  pendidikan: [
    { nama: 'SD/Sederajat', jumlah: 1250 },
    { nama: 'SMP/Sederajat', jumlah: 980 },
    { nama: 'SMA/Sederajat', jumlah: 1420 },
    { nama: 'Diploma/Sarjana', jumlah: 650 },
    { nama: 'Belum/Tidak Sekolah', jumlah: 552 },
  ],
  pekerjaan: [
    { nama: 'Petani', jumlah: 1250 },
    { nama: 'Buruh', jumlah: 890 },
    { nama: 'Wiraswasta', jumlah: 720 },
    { nama: 'PNS/TNI/Polri', jumlah: 185 },
    { nama: 'Karyawan Swasta', jumlah: 650 },
    { nama: 'Lainnya', jumlah: 1157 },
  ],
};

export const dusun = [
  {
    id: 'srumbung-gunung',
    nama: 'Dusun Srumbung Gunung',
    deskripsi: 'Dusun Srumbung Gunung terletak di bagian atas Desa Poncoruso dengan ketinggian yang lebih tinggi. Dikelilingi oleh hutan dan perkebunan, dusun ini menawarkan udara sejuk pegunungan dan pemandangan alam yang memukau. Masyarakat dusun ini sebagian besar bermata pencaharian sebagai petani dan peternak.',
    kepala: 'Bapak Sutrisno',
    penduduk: 2150,
    rtRw: '4 RT / 2 RW',
    keunggulan: ['Perkebunan kopi', 'Pemandangan pegunungan', 'Udara sejuk', 'Wisata alam'],
    gambar: '/hero-2.jpg',
  },
  {
    id: 'poncoruso',
    nama: 'Dusun Poncoruso',
    deskripsi: 'Dusun Poncoruso merupakan pusat administrasi desa yang berada di dataran yang relatif lebih rendah. Dusun ini menjadi pusat kegiatan pemerintahan dan perekonomian desa. Terdapat berbagai fasilitas umum seperti balai desa, puskesmas pembantu, dan pasar desa.',
    kepala: 'Bapak Wahyudi',
    penduduk: 2702,
    rtRw: '4 RT / 2 RW',
    keunggulan: ['Pusat pemerintahan', 'Pasar desa', 'Fasilitas umum', 'Aksesibilitas'],
    gambar: '/hero-3.jpg',
  },
];

export const perangkatDesa = {
  kepalaDesa: {
    nama: 'H. Ahmad Suparjo, S.Pd',
    jabatan: 'Kepala Desa',
    periode: '2021 - 2027',
    foto: null,
    sambutan: 'Assalamualaikum Wr. Wb. Selamat datang di Website Resmi Desa Poncoruso. Website ini kami hadirkan sebagai media informasi dan transparansi pemerintahan desa. Semoga website ini bermanfaat bagi seluruh masyarakat Desa Poncoruso dan masyarakat luas pada umumnya.',
  },
  sekretaris: {
    nama: 'Sri Wahyuni, S.AP',
    jabatan: 'Sekretaris Desa',
    foto: null,
  },
  perangkat: [
    { nama: 'Joko Widodo', jabatan: 'Kaur Tata Usaha & Umum', foto: null },
    { nama: 'Siti Aminah', jabatan: 'Kaur Keuangan', foto: null },
    { nama: 'Budi Santoso', jabatan: 'Kaur Perencanaan', foto: null },
    { nama: 'Dwi Rahayu', jabatan: 'Kasi Pemerintahan', foto: null },
    { nama: 'Eko Prasetyo', jabatan: 'Kasi Kesejahteraan', foto: null },
    { nama: 'Retno Wulandari', jabatan: 'Kasi Pelayanan', foto: null },
  ],
  bpd: [
    { nama: 'Ir. Sugiyanto', jabatan: 'Ketua BPD' },
    { nama: 'Hj. Siti Khotimah', jabatan: 'Wakil Ketua BPD' },
    { nama: 'Agus Riyadi', jabatan: 'Sekretaris BPD' },
    { nama: 'Suparman', jabatan: 'Anggota BPD' },
    { nama: 'Nurhayati', jabatan: 'Anggota BPD' },
  ],
};

export const layananPublik = [
  {
    id: 'sktm',
    nama: 'Surat Keterangan Tidak Mampu (SKTM)',
    ikon: 'FileText',
    deskripsi: 'Surat keterangan yang menyatakan bahwa seseorang termasuk dalam keluarga kurang mampu.',
    persyaratan: [
      'Fotocopy KTP pemohon',
      'Fotocopy Kartu Keluarga (KK)',
      'Surat pengantar dari RT/RW',
      'Pas foto 3x4 (2 lembar)',
    ],
    prosedur: [
      'Mengisi formulir permohonan di kantor desa',
      'Melampirkan persyaratan yang diminta',
      'Verifikasi data oleh petugas desa',
      'Penandatanganan oleh Kepala Desa',
      'Pengambilan surat',
    ],
    estimasiWaktu: '1-2 hari kerja',
    biaya: 'Gratis',
  },
  {
    id: 'ktp',
    nama: 'Surat Pengantar KTP',
    ikon: 'CreditCard',
    deskripsi: 'Surat pengantar untuk pembuatan atau perpanjangan Kartu Tanda Penduduk (KTP).',
    persyaratan: [
      'Fotocopy Kartu Keluarga (KK)',
      'Surat pengantar dari RT/RW',
      'Pas foto 3x4 latar merah/biru (4 lembar)',
      'KTP lama (jika perpanjangan)',
    ],
    prosedur: [
      'Mendatangi kantor desa dengan membawa persyaratan',
      'Mengisi formulir pengantar KTP',
      'Verifikasi oleh petugas',
      'Surat pengantar diterbitkan',
      'Membawa surat pengantar ke Disdukcapil',
    ],
    estimasiWaktu: '1 hari kerja',
    biaya: 'Gratis',
  },
  {
    id: 'kk',
    nama: 'Surat Pengantar KK',
    ikon: 'Users',
    deskripsi: 'Surat pengantar untuk pembuatan atau perubahan Kartu Keluarga.',
    persyaratan: [
      'Fotocopy KTP semua anggota keluarga',
      'Kartu Keluarga lama (asli)',
      'Surat pengantar dari RT/RW',
      'Akta nikah/cerai (jika ada perubahan)',
      'Akta kelahiran anak (jika penambahan anggota)',
    ],
    prosedur: [
      'Mengajukan permohonan ke kantor desa',
      'Melampirkan semua persyaratan',
      'Verifikasi data oleh petugas',
      'Penerbitan surat pengantar',
      'Mengurus ke Disdukcapil Kab. Semarang',
    ],
    estimasiWaktu: '1-2 hari kerja',
    biaya: 'Gratis',
  },
  {
    id: 'akta-kelahiran',
    nama: 'Surat Pengantar Akta Kelahiran',
    ikon: 'Baby',
    deskripsi: 'Surat pengantar untuk pembuatan Akta Kelahiran di Disdukcapil.',
    persyaratan: [
      'Fotocopy KTP kedua orang tua',
      'Fotocopy Kartu Keluarga',
      'Fotocopy Akta Nikah/Surat Nikah',
      'Surat keterangan lahir dari bidan/rumah sakit',
      'Surat pengantar RT/RW',
    ],
    prosedur: [
      'Membawa persyaratan ke kantor desa',
      'Mengisi formulir permohonan',
      'Verifikasi oleh petugas',
      'Penandatanganan surat pengantar',
      'Mengurus ke Disdukcapil',
    ],
    estimasiWaktu: '1 hari kerja',
    biaya: 'Gratis',
  },
  {
    id: 'domisili',
    nama: 'Surat Keterangan Domisili',
    ikon: 'Home',
    deskripsi: 'Surat keterangan tempat tinggal untuk berbagai keperluan administratif.',
    persyaratan: [
      'Fotocopy KTP',
      'Fotocopy Kartu Keluarga',
      'Surat pengantar RT/RW',
      'Pas foto 3x4 (2 lembar)',
    ],
    prosedur: [
      'Meminta surat pengantar dari RT/RW',
      'Membawa persyaratan ke kantor desa',
      'Mengisi formulir',
      'Penerbitan surat keterangan domisili',
    ],
    estimasiWaktu: '1 hari kerja',
    biaya: 'Gratis',
  },
  {
    id: 'pindah',
    nama: 'Surat Keterangan Pindah',
    ikon: 'Truck',
    deskripsi: 'Surat keterangan untuk perpindahan penduduk keluar wilayah desa.',
    persyaratan: [
      'KTP asli dan fotocopy',
      'Kartu Keluarga asli dan fotocopy',
      'Surat pengantar RT/RW',
      'Pas foto 3x4 (4 lembar)',
      'Alasan pindah',
    ],
    prosedur: [
      'Melaporkan rencana pindah ke RT/RW',
      'Mengajukan permohonan ke kantor desa',
      'Melampirkan persyaratan',
      'Verifikasi dan penerbitan surat',
      'Melaporkan ke kecamatan dan Disdukcapil',
    ],
    estimasiWaktu: '2-3 hari kerja',
    biaya: 'Gratis',
  },
];

export const jamPelayanan = [
  { hari: 'Senin - Kamis', jam: '08:00 - 15:00 WIB' },
  { hari: 'Jumat', jam: '08:00 - 11:00 WIB' },
  { hari: 'Sabtu - Minggu', jam: 'Tutup' },
];

export const umkm = [
  {
    id: 'keripik-tempe',
    nama: 'Keripik Tempe Bu Darmi',
    deskripsi: 'Keripik tempe renyah dengan berbagai rasa khas Desa Poncoruso. Dibuat dari kedelai pilihan dengan resep turun-temurun.',
    pemilik: 'Ibu Darmi',
    kontak: '0812-xxxx-xxxx',
    kategori: 'Makanan',
  },
  {
    id: 'kopi-srumbung',
    nama: 'Kopi Srumbung',
    deskripsi: 'Kopi arabika premium yang ditanam di lereng Dusun Srumbung Gunung. Diproses secara tradisional dengan cita rasa yang khas.',
    pemilik: 'Kelompok Tani Maju Jaya',
    kontak: '0856-xxxx-xxxx',
    kategori: 'Minuman',
  },
  {
    id: 'emping-melinjo',
    nama: 'Emping Melinjo Pak Karso',
    deskripsi: 'Emping melinjo berkualitas tinggi yang diproduksi secara tradisional. Tersedia dalam kemasan berbagai ukuran.',
    pemilik: 'Bapak Karso',
    kontak: '0813-xxxx-xxxx',
    kategori: 'Makanan',
  },
  {
    id: 'batik-poncoruso',
    nama: 'Batik Tulis Poncoruso',
    deskripsi: 'Batik tulis dengan motif khas Poncoruso yang menggambarkan keindahan alam dan budaya lokal.',
    pemilik: 'Kelompok Wanita Tani Mekar',
    kontak: '0857-xxxx-xxxx',
    kategori: 'Kerajinan',
  },
];

export const wisata = [
  {
    id: 'bukit-srumbung',
    nama: 'Bukit Panorama Srumbung',
    deskripsi: 'Nikmati keindahan pemandangan dari ketinggian Bukit Srumbung. Spot terbaik untuk melihat sunrise dan sunset dengan latar belakang Gunung Ungaran.',
    lokasi: 'Dusun Srumbung Gunung',
    tiket: 'Rp 5.000',
    gambar: '/hero-2.jpg',
  },
  {
    id: 'air-terjun',
    nama: 'Air Terjun Poncoruso',
    deskripsi: 'Air terjun alami yang tersembunyi di balik rimbunnya pepohonan. Cocok untuk piknik keluarga dan menikmati kesejukan alam.',
    lokasi: 'Dusun Poncoruso',
    tiket: 'Rp 3.000',
    gambar: '/hero-3.jpg',
  },
  {
    id: 'sawah-terasering',
    nama: 'Sawah Terasering',
    deskripsi: 'Hamparan sawah terasering yang indah menjadi ciri khas Desa Poncoruso. Spot foto favorit yang menampilkan kehijauan alam pedesaan Jawa.',
    lokasi: 'Dusun Srumbung Gunung',
    tiket: 'Gratis',
    gambar: '/hero-1.jpg',
  },
];

export const produkUnggulan = [
  {
    nama: 'Kopi Arabika Srumbung',
    deskripsi: 'Kopi arabika premium dari ketinggian 700 mdpl, diproses natural dengan cita rasa fruity dan chocolate notes.',
  },
  {
    nama: 'Beras Organik Poncoruso',
    deskripsi: 'Beras organik yang ditanam tanpa pestisida kimia, menghasilkan nasi pulen dengan aroma khas.',
  },
  {
    nama: 'Keripik Tempe Premium',
    deskripsi: 'Keripik tempe dengan 5 varian rasa, dikemas modern dan sudah memiliki izin P-IRT.',
  },
];

export const berita = [
  {
    id: 'musdes-2025',
    judul: 'Musyawarah Desa Tahun 2025 Bahas Prioritas Pembangunan',
    tanggal: '2025-07-15',
    kategori: 'Pemerintahan',
    ringkasan: 'Pemerintah Desa Poncoruso mengadakan Musyawarah Desa (Musdes) tahunan untuk membahas prioritas pembangunan tahun anggaran 2026. Hadir seluruh perangkat desa, BPD, dan perwakilan masyarakat.',
    konten: 'Musyawarah Desa (Musdes) Tahun 2025 telah dilaksanakan pada tanggal 15 Juli 2025 bertempat di Balai Desa Poncoruso. Kegiatan ini dihadiri oleh Kepala Desa, seluruh perangkat desa, anggota BPD, serta perwakilan masyarakat dari kedua dusun. Dalam musdes kali ini, dibahas beberapa prioritas pembangunan untuk tahun anggaran 2026, meliputi perbaikan jalan dusun, pembangunan saluran irigasi, dan pengembangan potensi wisata desa.',
    gambar: '/hero-1.jpg',
  },
  {
    id: 'vaksinasi-2025',
    judul: 'Program Vaksinasi Rutin untuk Balita di Posyandu Desa',
    tanggal: '2025-07-10',
    kategori: 'Kesehatan',
    ringkasan: 'Posyandu Desa Poncoruso melaksanakan program vaksinasi rutin untuk balita. Kegiatan ini diikuti oleh lebih dari 50 balita dari kedua dusun.',
    konten: 'Program vaksinasi rutin telah berhasil dilaksanakan di Posyandu Desa Poncoruso. Kegiatan yang berlangsung selama dua hari ini diikuti oleh lebih dari 50 balita dari Dusun Srumbung Gunung dan Dusun Poncoruso.',
    gambar: '/hero-2.jpg',
  },
  {
    id: 'pelatihan-umkm',
    judul: 'Pelatihan Digital Marketing untuk Pelaku UMKM Desa',
    tanggal: '2025-06-28',
    kategori: 'Ekonomi',
    ringkasan: 'Sebanyak 30 pelaku UMKM Desa Poncoruso mengikuti pelatihan digital marketing yang diselenggarakan oleh Dinas Koperasi dan UMKM Kab. Semarang.',
    konten: 'Dinas Koperasi dan UMKM Kabupaten Semarang bekerja sama dengan Pemerintah Desa Poncoruso menyelenggarakan pelatihan digital marketing bagi pelaku UMKM lokal. Pelatihan ini bertujuan untuk meningkatkan kemampuan pemasaran produk lokal melalui platform digital.',
    gambar: '/hero-3.jpg',
  },
  {
    id: 'perbaikan-jalan',
    judul: 'Pembangunan Jalan Cor Beton di Dusun Srumbung Gunung',
    tanggal: '2025-06-15',
    kategori: 'Infrastruktur',
    ringkasan: 'Pemerintah desa meresmikan pembangunan jalan cor beton sepanjang 800 meter di Dusun Srumbung Gunung yang didanai dari Dana Desa 2025.',
    konten: 'Pembangunan jalan cor beton sepanjang 800 meter di Dusun Srumbung Gunung telah diresmikan. Proyek ini menggunakan anggaran Dana Desa tahun 2025 dan dikerjakan secara swakelola dengan melibatkan tenaga kerja masyarakat setempat.',
    gambar: '/hero-1.jpg',
  },
];

export const agenda = [
  {
    judul: 'Kerja Bakti Bersih Desa',
    tanggal: '2025-08-03',
    waktu: '07:00 - 11:00 WIB',
    lokasi: 'Seluruh wilayah desa',
  },
  {
    judul: 'Posyandu Balita',
    tanggal: '2025-08-10',
    waktu: '08:00 - 12:00 WIB',
    lokasi: 'Balai Desa Poncoruso',
  },
  {
    judul: 'Pengajian Akbar Menyambut HUT RI',
    tanggal: '2025-08-14',
    waktu: '19:00 - 21:30 WIB',
    lokasi: 'Lapangan Desa',
  },
  {
    judul: 'Upacara HUT Kemerdekaan RI',
    tanggal: '2025-08-17',
    waktu: '07:00 - 09:00 WIB',
    lokasi: 'Lapangan Desa Poncoruso',
  },
];

export const apbdes = {
  tahun: 2025,
  totalPendapatan: 1850000000,
  totalBelanja: 1785000000,
  spiPendapatan: [
    { nama: 'Dana Desa (DD)', jumlah: 950000000 },
    { nama: 'Alokasi Dana Desa (ADD)', jumlah: 450000000 },
    { nama: 'Bagi Hasil Pajak', jumlah: 180000000 },
    { nama: 'Pendapatan Asli Desa (PADes)', jumlah: 120000000 },
    { nama: 'Bantuan Provinsi', jumlah: 100000000 },
    { nama: 'Lain-lain', jumlah: 50000000 },
  ],
  spiBelanja: [
    { nama: 'Bidang Penyelenggaraan Pemerintahan', jumlah: 450000000 },
    { nama: 'Bidang Pembangunan Desa', jumlah: 680000000 },
    { nama: 'Bidang Pembinaan Kemasyarakatan', jumlah: 185000000 },
    { nama: 'Bidang Pemberdayaan Masyarakat', jumlah: 320000000 },
    { nama: 'Bidang Penanggulangan Bencana', jumlah: 150000000 },
  ],
};

export const pengumuman = [
  {
    judul: 'Pendaftaran Bantuan Langsung Tunai (BLT) Dana Desa 2025',
    tanggal: '2025-07-20',
    konten: 'Bagi warga yang merasa berhak menerima BLT Dana Desa, silakan mendaftarkan diri di kantor desa dengan membawa KTP dan KK.',
  },
  {
    judul: 'Jadwal Pemadaman Listrik Bergilir',
    tanggal: '2025-07-18',
    konten: 'PLN akan melakukan pemadaman listrik bergilir pada tanggal 25-26 Juli 2025 untuk keperluan pemeliharaan jaringan.',
  },
  {
    judul: 'Pendataan Ulang Warga untuk Pemutakhiran Data Kependudukan',
    tanggal: '2025-07-12',
    konten: 'Seluruh warga Desa Poncoruso dimohon untuk melakukan pemutakhiran data kependudukan di kantor desa.',
  },
];

export const statistikCepat = [
  { label: 'Penduduk', value: 4852, suffix: 'Jiwa', icon: 'Users' },
  { label: 'Luas Wilayah', value: 325.7, suffix: 'Ha', icon: 'MapPin' },
  { label: 'Dusun', value: 2, suffix: 'Dusun', icon: 'Home' },
  { label: 'RT/RW', value: 8, suffix: 'RT', icon: 'Building' },
];
