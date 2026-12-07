// ============================================================
// DATA ORGANISASI & EKSTRAKURIKULER — SMA Negeri 1 Waled
// File data terpusat. Edit nama pengurus & data di sini.
// ============================================================

// ---------- OSIS & MPK ----------
const dataOrganisasi = {
  osis: {
    slug: 'osis',
    nama: 'OSIS SMA Negeri 1 Waled',
    namaSingkat: 'OSIS',
    deskripsi: [
      'Organisasi Siswa Intra Sekolah (OSIS) SMA Negeri 1 Waled adalah wadah aspirasi dan pengembangan diri siswa yang dibentuk sejak tahun 2005. OSIS menjadi jembatan antara siswa dan sekolah dalam menyampaikan ide, kritik, dan solusi untuk perbaikan lingkungan sekolah.',
      'Dengan bimbingan Pembina OSIS, pengurus bekerja di bawah koordinasi kepala sekolah dan menjalankan program kerja triwulanan yang berfokus pada pengembangan karakter, kepemimpinan, dan ketrampilan hidup. OSIS juga menjadi ujung tombak dalam penyelenggaraan kegiatan ekstrakurikuler, seminar, dan program kerja sama dengan instansi eksternal.',
      'Visi besar OSIS SMAN 1 Waled adalah menciptakan lingkungan sekolah yang inspiratif, kolaboratif, dan inklusif — tempat setiap siswa dapat berkembang potensi dan kontribusinya secara optimal.'
    ],
    visi: 'Terwujudnya siswa SMA Negeri 1 Waled yang berprestasi, berkarakter, dan mampu menjadi pemimpin masa depan.',
    misi: [
      'Mengembangkan potensi akademik dan non-akademik siswa secara terstruktur.',
      'Membangun jiwa kepemimpinan dan tanggung jawab sosial.',
      'Mendorong budaya kolaborasi dan kepedulian terhadap lingkungan.',
      'Menjadi mitra strategis sekolah dalam peningkatan mutu pendidikan.'
    ],
    programKerja: [
      { nama: 'MPLS & Orientasi Siswa Baru', deskripsi: 'Pengenalan lingkungan sekolah, budaya akademik, dan kegiatan ekstrakurikuler bagi siswa kelas 10.' },
      { nama: 'Gemastibu & Literasi', deskripsi: 'Gerakan membiasakan siswa membaca dan menulis melalui lomba karya ilmiah remaja dan debat.' },
      { nama: 'Lomba Prestasi Akademik', deskripsi: 'Olimpiade internal antar-kelas untuk mengasah kemampuan akademik siswa.' },
      { nama: 'KKN & Bakti Sosial', deskripsi: 'Kerja bakti dan kegiatan sosial di lingkungan masyarakat sekitar sekolah.' }
    ],
    // Edit nama pengurus di sini
    struktur: {
      pembina: { nama: 'Bpk. Dedi Mulyadi, S.Pd.', role: 'Pembina OSIS' },
      ketua: { nama: 'Rizky Ramadhan', role: 'Ketua Umum' },
      wakil: { nama: 'Siti Nur Aisyah', role: 'Wakil Ketua' },
      sekretaris: { nama: 'Muhammad Fajar', role: 'Sekretaris' },
      bendahara: { nama: 'Dewi Lestari', role: 'Bendahara' },
      bidang: [
        { nama: 'Kegiatan Keagamaan', koordinator: 'Ahmad Fauzi' },
        { nama: 'Kewaspadaan Nasional', koordinator: 'Rina Puspita' },
        { nama: 'Kesehatan & Lingkungan', koordinator: 'Bayu Aji' },
        { nama: 'Karya Tulis & Penalaran', koordinator: 'Nadia Salsabila' },
        { nama: 'Kemah & Outbound', koordinator: 'Fajar Sidiq' },
        { nama: 'Seni & Budaya', koordinator: 'Putri Ayu' },
        { nama: 'Olahraga & Bela Diri', koordinator: 'Andika Pratama' },
        { nama: 'Kewirausahaan', koordinator: 'Rizki Amalia' },
        { nama: 'Publikasi & Dokumentasi', koordinator: 'Hafiz Ramadhan' },
        { nama: 'Kerukunan & Integrasi', koordinator: 'Salsa Amanda' },
        { nama: 'Teknologi & Informasi', koordinator: 'Galih Pratama' },
        { nama: 'Hiburan & Relaksasi', koordinator: 'Zahra Aulia' }
      ]
    }
  },

  mtk: {
    slug: 'mtk',
    nama: 'Majelis Permusyawaratan Kelas (MPK)',
    namaSingkat: 'MPK',
    deskripsi: [
      'Majelis Permusyawaratan Kelas (MPK) adalah lembaga aspirasi dan pengawas internal di SMA Negeri 1 Waled yang mewakili setiap kelas. Beranggotakan satu wakil dari tiap kelas, MPK berfungsi sebagai wadah musyawarah antar-rombel untuk menyuarakan kebutuhan, masalah, dan usulan siswa kepada sekolah.',
      'MPK bekerja secara periodik setiap semester bersama OSIS, membahas agenda penting seperti jadwal ujian, kegiatan ekstrakurikuler, fasilitas, dan layanan siswa. Hasil musyawarah MPK diteruskan ke kepala sekolah dan dikoordinasikan dalam program kerja OSIS.',
      'Dengan sistem perwakilan, MPK memastikan setiap suara siswa terdengar dan setiap kebijakan sekolah mendapat masukan dari tingkat kelas — menciptakan tata kelola sekolah yang demokratis dan partisipatif.'
    ],
    visi: 'Terjadinya musyawarah yang demokratis dan partisipatif antara seluruh kelas dalam pengelolaan sekolah.',
    misi: [
      'Menyuarakan aspirasi dan kebutuhan siswa dari setiap kelas.',
      'Mengawasi jalannya program kerja OSIS dan sekolah.',
      'Menyusun dan menyampaikan rekomendasi kebijakan kepengurusan.',
      'Membangun kohesi dan solidaritas antar-kelas.'
    ],
    programKerja: [
      { nama: 'Musyawarah Rutin Bulanan', deskripsi: 'Forum perwakilan tiap kelas membahas masalah bersama dan menyusun solusi.' },
      { nama: 'Audit Program Kerja OSIS', deskripsi: 'Meninjau efektivitas program OSIS setiap triwulan.' },
      { nama: 'Surat Aspirasi', deskripsi: 'Mekanisme pengajuan usulan dan keluhan siswa kepada sekolah.' },
      { nama: 'Konsil Kelas', deskripsi: 'Rapat koordinasi antar-rombel untuk program kolaboratif.' }
    ],
    // Edit nama pengurus di sini
    struktur: {
      pembina: { nama: 'Ibu Nurul Hidayah, M.Pd.', role: 'Pembina MPK' },
      ketua: { nama: 'Hafiz Ramadhan', role: 'Ketua MPK' },
      wakil: { nama: 'Aisyah Putri', role: 'Wakil Ketua' },
      sekretaris: { nama: 'Bayu Anggara', role: 'Sekretaris' },
      bendahara: { nama: 'Nadia Salsabila', role: 'Bendahara' },
      bidang: [
        { nama: 'Komisi 1 — Akademik', koordinator: 'Rizky Ramadhan' },
        { nama: 'Komisi 2 — Fasilitas & Sarpras', koordinator: 'Dewi Lestari' },
        { nama: 'Komisi 3 — Kegiatan & Event', koordinator: 'Muhammad Fajar' },
        { nama: 'Komisi 4 — Media & Publikasi', koordinator: 'Putri Ayu' },
        { nama: 'Komisi 5 — Kesejahteraan Siswa', koordinator: 'Andika Pratama' },
        { nama: 'Komisi 6 — Kerohanian & Karakter', koordinator: 'Salsa Amanda' },
        { nama: 'Komisi 7 — Lingkungan & Kebersihan', koordinator: 'Galih Pratama' },
        { nama: 'Komisi 8 — Olahraga & Kesejahteraan', koordinator: 'Zahra Aulia' }
      ]
    }
  }
};

// ---------- EKSTRAKURIKULER ----------
const dataEkskul = [
  {
    slug: 'pramuka',
    id: 1,
    nama: 'Pramuka',
    kategori: 'Organisasi & Kepemimpinan',
    img: './assets/pexels_15186786.jpg',
    deskripsiSingkat: 'Pendidikan kepramukaan: kemah, baris-berbaris, dan pembinaan kepemimpinan siswa.',
    deskripsiPanjang: [
      'Pramuka SMA Negeri 1 Waled telah menjadi ekstrakurikuler wajib bagi seluruh siswa sejak tahun 2005. Dengan bimbingan Gugus Depan Kwarran Kecamatan Waled, kegiatan pramuka mencakup latihan rutin baris-berbaris, penjelajahan (eksplorasi), outbond, hingga kegiatan berkemah tahunan.',
      'Kegiatan ini melatih kedisiplinan, kerja sama tim, dan jiwa kepemimpinan — nilai-nilai yang sangat relevan untuk mempersiapkan siswa menghadapi dunia kerja dan kehidupan masyarakat. Setiap tahun, gugus depan SMAN 1 Waled mengirim perwakilan ke kegiatan Jambore Daerah Jawa Barat dan Perkemahan Cabang Kabupaten Cirebon.',
      'Prestasi paling membanggakan adalah Juara 1 Lomba Penampilan Baris Berbaris tingkat Cabang 2025, serta terpilihnya 3 siswa sebagai perwakilan Paskibra Kabupaten Cirebon.'
    ],
    jadwal: 'Setiap hari Jumat, pukul 15.00–17.00 WIB',
    lokasi: 'Lapangan SMA Negeri 1 Waled',
    struktur: {
      pembina: { nama: 'Pak Edis, S.Pd.', role: 'Pembina' },
      ketua: { nama: 'Rizky Ramadhan', role: 'Ketua' },
      wakil: { nama: 'Siti Nur Aisyah', role: 'Wakil Ketua' },
      sekretaris: { nama: 'Muhammad Fajar', role: 'Sekretaris' },
      bendahara: { nama: 'Dewi Lestari', role: 'Bendahara' }
    },
    programKerja: [
      { nama: 'Latihan Baris Berbaris', deskripsi: 'Latihan rutin setiap Jumat untuk menjaga kedisiplinan dan formasi.' },
      { nama: 'Kegiatan Berkemah', deskripsi: 'Kemah rutin 2 hari 1 malam di area sekolah atau lokasi yang ditentukan.' },
      { nama: 'Eksplorasi Alam', deskripsi: 'Outbound dan kegiatan penjelajahan di alam liar.' },
      { nama: 'Penilaian Instruktur', deskripsi: 'Uji keterampilan dan kecakapan pramuka tingkat Penegak.' }
    ],
    prestasi: [
      'Juara 1 Lomba Penampilan Baris Berbaris tingkat Cabang 2025',
      '3 siswa lolos seleksi Paskibra Kabupaten Cirebon 2025',
      'Peserta Jambore Daerah Jawa Barat 2025',
      'Juara 2 Penampilan Faskon tingkat Kabupaten 2024'
    ]
  },
  {
    slug: 'paskibra',
    id: 2,
    nama: 'Paskibra',
    kategori: 'Organisasi & Kepemimpinan',
    img: './assets/pexels_8934463.jpg',
    deskripsiSingkat: 'Pasukan Pengibar Bendera (Paskibra): latihan baris-berbaris, formasi upacara, dan pengibaran bendera.',
    deskripsiPanjang: [
      'Pasukan Pengibar Bendera (Paskibra) SMA Negeri 1 Waled adalah tim khusus yang dilatih untuk mengibarkan bendera dalam upacara resmi — baik upacara sekolah, peringatan hari besar nasional, maupun kegiatan resmi pemerintah daerah.',
      'Latihan Paskibra berfokus pada teknik baris-berbaris, formasi upacara, dan pengibaran bendera yang presisi. Setiap siswa Paskibra harus melewati seleksi ketat dan latihan intensif sebelum diikutsertakan dalam event resmi.',
      'Prestasi tertinggi Paskibra SMAN 1 Waled adalah Juara 1 Paskibra tingkat Kabupaten Cirebon 2025, serta terpilihnya 2 siswa sebagai perwakilan Jawa Barat dalam Upacara 17 Agustus tingkat provinsi.'
    ],
    jadwal: 'Setiap hari Selasa & Kamis, pukul 16.00–18.00 WIB',
    lokasi: 'Gedung Serbaguna SMA Negeri 1 Waled',
    struktur: {
      pembina: { nama: 'Pak Karno, S.Sos.', role: 'Pembina' },
      ketua: { nama: 'Fajar Sidiq', role: 'Ketua' },
      wakil: { nama: 'Putri Ayu', role: 'Wakil Ketua' },
      sekretaris: { nama: 'Rina Puspita', role: 'Sekretaris' },
      bendahara: { nama: 'Bayu Aji', role: 'Bendahara' }
    },
    programKerja: [
      { nama: 'Latihan Baris Berbaris', deskripsi: 'Latihan rutin formasi dan kedisiplinan.' },
      { nama: 'Simulasi Upacara', deskripsi: 'Latihan penuh formasi upacara untuk event resmi.' },
      { nama: 'Seleksi Anggota Baru', deskripsi: 'Rekrutmen anggota Paskibra dari siswa kelas 10 tiap awal tahun.' },
      { nama: 'Pengibaran Bendera', deskripsi: 'Berpartisipasi dalam upacara sekolah dan resmi daerah.' }
    ],
    prestasi: [
      'Juara 1 Paskibra tingkat Kabupaten Cirebon 2025',
      'Perwakilan Jawa Barat dalam Upacara 17 Agustus tingkat provinsi 2025',
      'Juara 2 Paskibra tingkat Jawa Barat 2024',
      'Perwakilan upacara HUT RI tingkat kecamatan 2023'
    ]
  },
  {
    slug: 'pmr',
    id: 3,
    nama: 'PMR (Palang Merah Remaja)',
    kategori: 'Organisasi & Kemanusiaan',
    img: './assets/pexels_209878.jpg',
    deskripsiSingkat: 'Palang Merah Remaja: pertolongan pertama, donor darah, dan edukasi kesehatan sekolah.',
    deskripsiPanjang: [
      'Palang Merah Remaja (PMR) SMA Negeri 1 Waled merupakan cabang resmi Palang Merah Indonesia (PMI) di tingkat sekolah. Kegiatan PMR berfokus pada pelatihan pertolongan pertama (P3K), edukasi kesehatan, dan kegiatan kemanusiaan.',
      'Setiap anggota PMR dilatih keterampilan dasar pertolongan pertama: penanganan luka, penanganan syok, penanganan patah tulang, hingga evakuasi korban. PMR juga aktif dalam kegiatan donor darah sukarela yang rutin diadakan sekolah bersama PMI Kabupaten Cirebon.',
      'Prestasi tertinggi PMR SMAN 1 Waled adalah Juara 1 Kompetensi PMR tingkat Provinsi Jawa Barat 2025. Anggota PMR juga menjadi tim medis resmi dalam setiap event sekolah dan perlombaan olahraga.'
    ],
    jadwal: 'Setiap hari Rabu, pukul 15.00–17.00 WIB',
    lokasi: 'Klinik Sekolah SMA Negeri 1 Waled',
    struktur: {
      pembina: { nama: 'Bu Dian, A.Md.Kep.', role: 'Pembina' },
      ketua: { nama: 'Nadia Salsabila', role: 'Ketua' },
      wakil: { nama: 'Hafiz Ramadhan', role: 'Wakil Ketua' },
      sekretaris: { nama: 'Salsa Amanda', role: 'Sekretaris' },
      bendahara: { nama: 'Zahra Aulia', role: 'Bendahara' }
    },
    programKerja: [
      { nama: 'Pelatihan P3K', deskripsi: 'Pelatihan pertolongan pertama untuk seluruh anggota.' },
      { nama: 'Kegiatan Donor Darah', deskripsi: 'Menyelenggarakan donor darah sukarela tiap semester.' },
      { nama: 'Edukasi Kesehatan', deskripsi: 'Sosialisasi kesehatan dan pencegahan penyakit menular.' },
      { nama: 'Tim Medis Event', deskripsi: 'Menjadi tim medis dalam setiap event sekolah dan luar sekolah.' }
    ],
    prestasi: [
      'Juara 1 Kompetensi PMR tingkat Provinsi Jawa Barat 2025',
      'Tim donor darah sukarela 2024 (200+ peserta)',
      'Juara 2 Lomba P3K tingkat Kabupaten Cirebon 2024',
      'Tim medis resmi event sekolah 2023–2026'
    ]
  },
  {
    slug: 'siwapala',
    id: 4,
    nama: 'Siwapala',
    kategori: 'Alam & Bela Diri',
    img: './assets/pexels_3659089.jpg',
    deskripsiSingkat: 'Siswa Waled Pencinta Alam: pendakian, outbound, dan pelestarian lingkungan.',
    deskripsiPanjang: [
      'Siwapala (Siswa Waled Pencinta Alam) adalah ekstrakurikuler yang berfokus pada kegiatan alam bebas: pendakian gunung, hiking, outbond, dan pelestarian lingkungan. Diakresasi oleh FORPLI Jawa Barat, Siwapala menjadi wadah bagi siswa yang gemar eksplorasi alam.',
      'Kegiatan utama meliputi pendakian rutin ke Gunung Ciremai (sekitar 2.027 mdpl), hiking di area sekitar Waled, outbond di lokasi alam terbuka, serta program pelestarian lingkungan seperti bersih-bersih dan penghijauan di kawasan hutan.',
      'Prestasi tertinggi Siwapala SMAN 1 Waled adalah Juara 2 Outbound Competition tingkat Jawa Barat 2025, serta pelaksanaan pendakian rutin ke Gunung Ciremai yang menjadi tradisi tahunan sekolah.'
    ],
    jadwal: 'Setiap hari Sabtu, pukul 07.00–12.00 WIB',
    lokasi: 'Basecamp Siwapala SMA Negeri 1 Waled',
    struktur: {
      pembina: { nama: 'Pak Yana, S.Pd.', role: 'Pembina' },
      ketua: { nama: 'Andika Pratama', role: 'Ketua' },
      wakil: { nama: 'Bayu Anggara', role: 'Wakil Ketua' },
      sekretaris: { nama: 'Putri Ayu', role: 'Sekretaris' },
      bendahara: { nama: 'Rina Puspita', role: 'Bendahara' }
    },
    programKerja: [
      { nama: 'Pendakian Rutin', deskripsi: 'Kegiatan pendakian ke Gunung Ciremai 2× per tahun.' },
      { nama: 'Hiking & Outbound', deskripsi: 'Kegiatan hiking dan outbond di area alam sekitar Waled.' },
      { nama: 'Pelestarian Lingkungan', deskripsi: 'Program penghijauan dan bersih-bersih di kawasan hutan.' },
      { nama: 'Edukasi Alam', deskripsi: 'Sosialisasi pelestarian alam dan keselamatan di alam terbuka.' }
    ],
    prestasi: [
      'Juara 2 Outbound Competition tingkat Jawa Barat 2025',
      'Pendakian rutin Gunung Ciremai 2024–2025',
      'Juara 1 Lomba Outbound tingkat Kabupaten Cirebon 2024',
      'Program penghijauan 500 pohon di kawasan Waled 2024'
    ]
  },
  {
    slug: 'marching-band',
    id: 5,
    nama: 'Marching Band',
    kategori: 'Seni & Kreativitas',
    img: './assets/pexels_461912.jpg',
    deskripsiSingkat: 'Drumband sekolah: formasi musik, ketukan, dan penampilan resmi acara sekolah.',
    deskripsiPanjang: [
      'Marching Band SMA Negeri 1 Waled adalah grup musik dan formasi drumband yang menjadi ikon sekolah dalam setiap event resmi — upacara, peringatan hari besar, hingga festival seni. Dengan formasi 40+ pemain, Marching Band menjadi salah satu unit seni terbesar di wilayah Kabupaten Cirebon.',
      'Kegiatan latihan meliputi instruksi musik (trompet, trombon, kornet, perkusi, dan sibel), formasi baris, serta koreografi. Setiap tahun, Marching Band SMAN 1 Waled diundang untuk tampil dalam berbagai event resmi tingkat kabupaten dan provinsi.',
      'Prestasi tertinggi adalah Juara 1 Festival Drumband SMA se-Kota Cirebon 2025, serta penampilan resmi dalam Upacara 17 Agustus tingkat Kabupaten Cirebon.'
    ],
    jadwal: 'Setiap hari Senin & Rabu, pukul 16.00–18.00 WIB',
    lokasi: 'Ruang Marching Band SMA Negeri 1 Waled',
    struktur: {
      pembina: { nama: 'Pak Angga, S.Pd.', role: 'Pembina' },
      ketua: { nama: 'Galih Pratama', role: 'Ketua' },
      wakil: { nama: 'Nadia Salsabila', role: 'Wakil Ketua' },
      sekretaris: { nama: 'Dewi Lestari', role: 'Sekretaris' },
      bendahara: { nama: 'Rizki Amalia', role: 'Bendahara' }
    },
    programKerja: [
      { nama: 'Latihan Musik & Formasi', deskripsi: 'Latihan rutin instruksi musik dan koreografi.' },
      { nama: 'Penampilan Event', deskripsi: 'Berpartisipasi dalam event resmi sekolah dan daerah.' },
      { nama: 'Festival & Lomba', deskripsi: 'Mengikuti festival dan kompetisi drumband antar-sekolah.' },
      { nama: 'Karya Musik Baru', deskripsi: 'Kreasi musik dan koreografi orisinal setiap tahun.' }
    ],
    prestasi: [
      'Juara 1 Festival Drumband SMA se-Kota Cirebon 2025',
      'Penampilan resmi Upacara 17 Agustus tingkat Kabupaten Cirebon',
      'Juara 2 Festival Drumband Jawa Barat 2024',
      'Karya orisinal "Nada Waled" yang memenangkan kategori kreasi 2024'
    ]
  },
  {
    slug: 'olahraga',
    id: 6,
    nama: 'Olahraga',
    kategori: 'Olahraga & Bela Diri',
    img: './assets/pexels_408841.jpg',
    deskripsiSingkat: 'Pembinaan cabang olahraga: sepak bola, basket, voli, atletik, dan futsal.',
    deskripsiPanjang: [
      'Ekstrakurikuler Olahraga SMA Negeri 1 Waled mencakup pembinaan berbagai cabang: sepak bola, basket, voli, atletik, dan futsal. Setiap cabang memiliki pelatih khusus dan program latihan yang terstruktur.',
      'Kegiatan meliputi latihan rutin 3× per minggu, seleksi atlet, dan partisipasi dalam kompetisi tingkat kabupaten hingga provinsi. Siswa yang berprestasi dalam olahraga mendapat jalur prestasi dalam seleksi Penerimaan Murid Baru (SPMB).',
      'Prestasi tertinggi adalah Juara 1 Liga Sekolah Kabupaten Cirebon 2025 untuk cabang sepak bola, serta 2 siswa terpilih sebagai atlet tingkat Jawa Barat 2025.'
    ],
    jadwal: 'Setiap hari Senin, Rabu, Jumat, pukul 16.00–18.00 WIB',
    lokasi: 'Lapangan SMA Negeri 1 Waled',
    struktur: {
      pembina: { nama: 'Pak Nova, S.Pd.', role: 'Pembina' },
      ketua: { nama: 'Fajar Sidiq', role: 'Ketua' },
      wakil: { nama: 'Bayu Aji', role: 'Wakil Ketua' },
      sekretaris: { nama: 'Salsa Amanda', role: 'Sekretaris' },
      bendahara: { nama: 'Rizki Amalia', role: 'Bendahara' }
    },
    programKerja: [
      { nama: 'Latihan Rutin', deskripsi: 'Latihan 3× per minggu untuk setiap cabang olahraga.' },
      { nama: 'Seleksi Atlet', deskripsi: 'Seleksi tim untuk kompetisi tingkat kabupaten dan provinsi.' },
      { nama: 'Kompetisi Internal', deskripsi: 'Turnamen internal antar-kelas tiap semester.' },
      { nama: 'Pelatihan Atlet', deskripsi: 'Pelatihan khusus untuk atlet yang akan berkompetisi.' }
    ],
    prestasi: [
      'Juara 1 Liga Sekolah Kabupaten Cirebon 2025 (Sepak Bola)',
      '2 siswa terpilih atlet tingkat Jawa Barat 2025',
      'Juara 2 Kejuaraan Basket SMA 2025',
      'Medali emas futsal Kejurda 2024'
    ]
  },
  {
    slug: 'binacerdika',
    id: 7,
    nama: 'BinaCerdika',
    kategori: 'Akademik & Literasi',
    img: './assets/pexels_251189.jpg',
    deskripsiSingkat: 'Kelompok Ilmiah & Akademik: olimpiade sains, debat, dan literasi baca.',
    deskripsiPanjang: [
      'BinaCerdika (Kelompok Ilmiah & Akademik) adalah ekstrakurikuler yang berfokus pada pembinaan akademik: olimpiade sains, debat, karya ilmiah, dan literasi baca. Anggota BinaCerdika didominasi siswa dengan kemampuan akademik tinggi yang ingin mengasah potensi lebih jauh.',
      'Kegiatan meliputi bimbingan olimpiade (matematika, fisika, kimia, biologi, geografi), pelatihan debat, penulisan karya ilmiah, dan program literasi baca. BinaCerdika menjadi pusat pengembangan minat sains dan akademik di SMA Negeri 1 Waled.',
      'Prestasi tertinggi adalah Juara 2 Olimpiade Matematika tingkat Provinsi Jawa Barat 2025, serta 3 siswa lolos final Olimpiade Sains Nasional (OSN) 2025.'
    ],
    jadwal: 'Setiap hari Selasa & Kamis, pukul 15.00–17.00 WIB',
    lokasi: 'Ruang BinaCerdika SMA Negeri 1 Waled',
    struktur: {
      pembina: { nama: 'Bu Nurul, M.Pd.', role: 'Pembina' },
      ketua: { nama: 'Hafiz Ramadhan', role: 'Ketua' },
      wakil: { nama: 'Siti Nur Aisyah', role: 'Wakil Ketua' },
      sekretaris: { nama: 'Muhammad Fajar', role: 'Sekretaris' },
      bendahara: { nama: 'Zahra Aulia', role: 'Bendahara' }
    },
    programKerja: [
      { nama: 'Bimbingan Olimpiade', deskripsi: 'Pelatihan intensif untuk Olimpiade Sains Nasional (OSN).' },
      { nama: 'Klub Debat', deskripsi: 'Latihan debat dan kompetisi antar-sekolah.' },
      { nama: 'Karya Ilmiah', deskripsi: 'Penulisan dan presentasi karya ilmiah remaja.' },
      { nama: 'Literasi & Baca', deskripsi: 'Program literasi baca dan diskusi buku.' }
    ],
    prestasi: [
      'Juara 2 Olimpiade Matematika tingkat Provinsi Jawa Barat 2025',
      '3 siswa lolos final OSN 2025',
      'Juara 1 Lomba Karya Ilmiah Remaja tingkat Kabupaten 2025',
      'Medali perak Debat tingkat Jawa Barat 2024'
    ]
  },
  {
    slug: 'jurnalistik',
    id: 8,
    nama: 'Jurnalistik',
    kategori: 'Akademik & Literasi',
    img: './assets/pexels_5033998.jpg',
    deskripsiSingkat: 'Klub jurnalistik: produksi berita, desain media sosial, dan dokumentasi kegiatan sekolah.',
    deskripsiPanjang: [
      'Klub Jurnalistik SMA Negeri 1 Waled adalah unit yang memproduksi konten media: berita, dokumentasi foto dan video, serta pengelolaan media sosial resmi sekolah. Anggota klub dilatih keterampilan jurnalistik dasar: penulisan berita, pewartaan, desain grafis, dan videografi.',
      'Setiap event sekolah, lomba, dan kegiatan resmi didokumentasikan oleh tim jurnalistik. Karya anggota juga dipublikasikan melalui media sekolah dan media sosial resmi. Klub ini menjadi ujung tombak branding dan citra sekolah di ranah digital.',
      'Prestasi tertinggi adalah Juara 1 Lomba Jurnalistik Siswa 2025, serta dokumentasi resmi agenda sekolah 2024–2026 yang diapresiasi oleh Dinas Pendidikan Kabupaten Cirebon.'
    ],
    jadwal: 'Setiap hari Jumat, pukul 15.00–17.00 WIB',
    lokasi: 'Ruang Jurnalistik SMA Negeri 1 Waled',
    struktur: {
      pembina: { nama: 'Bu Wiwi, S.Pd.', role: 'Pembina' },
      ketua: { nama: 'Putri Ayu', role: 'Ketua' },
      wakil: { nama: 'Salsa Amanda', role: 'Wakil Ketua' },
      sekretaris: { nama: 'Rina Puspita', role: 'Sekretaris' },
      bendahara: { nama: 'Dewi Lestari', role: 'Bendahara' }
    },
    programKerja: [
      { nama: 'Produksi Berita', deskripsi: 'Penulisan dan publikasi berita sekolah.' },
      { nama: 'Manajemen Media Sosial', deskripsi: 'Pengelolaan akun Instagram, YouTube, dan Facebook resmi sekolah.' },
      { nama: 'Klip & Podcast', deskripsi: 'Produksi video klip dan podcast bertema edukasi.' },
      { nama: 'Desain Grafis', deskripsi: 'Pembuatan poster, banner, dan materi promosi.' }
    ],
    prestasi: [
      'Juara 1 Lomba Jurnalistik Siswa 2025',
      'Dokumentasi resmi agenda sekolah 2024–2026',
      'Juara 2 Lomba Poster tingkat Jawa Barat 2025',
      'Penghargaan terbaik dari Dinas Pendidikan Kab. Cirebon 2024'
    ]
  },
  {
    slug: 'irma',
    id: 9,
    nama: 'IRMA (Ikatan Remaja Masjid)',
    kategori: 'Kerohanian',
    img: './assets/pexels_1019820.jpg',
    deskripsiSingkat: 'Ikatan Remaja Masjid: kajian rutin, tilawah, dan pengajian pemuda.',
    deskripsiPanjang: [
      'IRMA (Ikatan Remaja Masjid) adalah ekstrakurikuler kerohanian yang berfokus pada pembinaan akhlak, kajian Al-Quran, dan kegiatan keagamaan. Setiap anggota IRMA mengikuti pengajian rutin, latihan tilawah, dan program dakwah di lingkungan sekolah.',
      'Kegiatan IRMA mencakup: kajian rutin mingguan bersama ustadz/ustadzah, pelatihan tilawah dan kaligrafi, lomba MTQ internal, serta program dakwah ke kelas-kelas. IRMA menjadi tempat bagi siswa untuk mengasah spiritualitas dan kepedulian sosial.',
      'Prestasi tertinggi adalah Juara 1 MTQ tingkat Kabupaten Cirebon 2025, serta program pengajian rutin mingguan yang diikuti 100+ siswa.'
    ],
    jadwal: 'Setiap hari Ahad, pukul 14.00–16.00 WIB',
    lokasi: 'Masjid Al-Hikmah SMA Negeri 1 Waled',
    struktur: {
      pembina: { nama: 'Pak Padli, Lc.', role: 'Pembina' },
      ketua: { nama: 'Ahmad Fauzi', role: 'Ketua' },
      wakil: { nama: 'Aisyah Putri', role: 'Wakil Ketua' },
      sekretaris: { nama: 'Zahra Aulia', role: 'Sekretaris' },
      bendahara: { nama: 'Bayu Aji', role: 'Bendahara' }
    },
    programKerja: [
      { nama: 'Kajian Rutin', deskripsi: 'Kajian Al-Quran dan Hadits setiap Ahad.' },
      { nama: 'Latihan Tilawah', deskripsi: 'Pelatihan bacaan Al-Quran dan kaligrafi.' },
      { nama: 'Lomba MTQ Internal', deskripsi: 'Kompetisi MTQ antar-kelas setiap semester.' },
      { nama: 'Dakwah & Pengajian', deskripsi: 'Program dakwah ke kelas dan kegiatan sosial.' }
    ],
    prestasi: [
      'Juara 1 MTQ tingkat Kabupaten Cirebon 2025',
      'Program pengajian rutin mingguan (100+ siswa)',
      'Juara 2 Lomba Kaligrafi tingkat Jawa Barat 2025',
      'Dakwah sekolah 2024: 300+ siswa berpartisipasi'
    ]
  },
  {
    slug: 'pencak-silat',
    id: 10,
    nama: 'Pencak Silat',
    kategori: 'Olahraga & Bela Diri',
    img: './assets/pexels_3675976.jpg',
    deskripsiSingkat: 'Pembinaan bela diri pencak silat: teknik dasar, koreografi, dan kompetisi.',
    deskripsiPanjang: [
      'Pencak Silat adalah ekstrakurikuler bela diri yang melatih siswa dalam seni bela diri tradisional Indonesia. Kegiatan meliputi latihan teknik dasar, koreografi, dan persiapan kompetisi. Anggota dilatih oleh pelatih bersertifikat dari Persatuan Seni Bela Diri Indonesia (PSBDI) Jawa Barat.',
      'Pencak Silat menjadi media bagi siswa untuk membangun kepercayaan diri, kedisiplinan, dan ketahanan fisik. Setiap tahun, tim pencak silat SMAN 1 Waled mengikuti kejuaraan tingkat kabupaten dan provinsi.',
      'Prestasi tertinggi adalah Juara 2 Kejuaraan Pencak Silat tingkat Jawa Barat 2025, serta medali emas dalam Kejurda 2024.'
    ],
    jadwal: 'Setiap hari Rabu & Jumat, pukul 16.00–18.00 WIB',
    lokasi: 'Matras Bela Diri SMA Negeri 1 Waled',
    struktur: {
      pembina: { nama: 'Pak Komari, S.Sd.', role: 'Pembina' },
      ketua: { nama: 'Galih Pratama', role: 'Ketua' },
      wakil: { nama: 'Bayu Anggara', role: 'Wakil Ketua' },
      sekretaris: { nama: 'Nadia Salsabila', role: 'Sekretaris' },
      bendahara: { nama: 'Rina Puspita', role: 'Bendahara' }
    },
    programKerja: [
      { nama: 'Latihan Teknik Dasar', deskripsi: 'Pelatihan jurus dasar dan koreografi.' },
      { nama: 'Persiapan Kompetisi', deskripsi: 'Latihan intensif untuk kejuaraan tingkat kabupaten dan provinsi.' },
      { nama: 'Demo & Pentas Seni', deskripsi: 'Pementasan pencak silat dalam event sekolah dan daerah.' },
      { nama: 'Pendidikan Karakter', deskripsi: 'Pembinaan etika dan filosofi pencak silat.' }
    ],
    prestasi: [
      'Juara 2 Kejuaraan Pencak Silat tingkat Jawa Barat 2025',
      'Medali emas Kejurda 2024',
      'Juara 1 Lomba Pentas Seni tingkat Kabupaten Cirebon 2024',
      '3 siswa meraih sabuk hitam 2023–2025'
    ]
  }
];
