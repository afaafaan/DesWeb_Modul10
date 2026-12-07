/* Data dokter demo untuk halaman profil-dokter.html */
const doctorsDB = {
  maya: {
    name: 'dr. Maya Putri', spec: 'Dokter umum', exp: '8 tahun pengalaman · Bahasa Indonesia',
    clinic: 'Klinik Tunas Sehat, Bandung', price: 'Rp75.000',
    img: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80',
    tags: ['Dewasa', 'Kesehatan umum', 'Pencegahan'],
    about: 'dr. Maya membantu pasien memahami keluhan sehari-hari dan membangun kebiasaan pencegahan yang realistis. Setiap konsultasi dimulai dengan mendengarkan cerita pasien dan menjelaskan pilihan langkah berikutnya dengan bahasa yang mudah dipahami.',
    edu: '• Pendidikan profesi dokter, Universitas Nusantara — 2018 • Dokter umum, Klinik Tunas Sehat — 2020–sekarang • Minat layanan: keluhan umum, edukasi hidup sehat, dan pemantauan kondisi dewasa.',
    loc: 'Klinik Tunas Sehat · Jl. Tunas No. 12, Bandung Senin–Sabtu, 08.00–20.00 WIB · Alamat demonstrasi'
  },
  bima: {
    name: 'dr. Bima Saputra', spec: 'Dokter umum', exp: '10 tahun pengalaman · Bahasa Indonesia',
    clinic: 'RS Rimbun Medika, Bandung', price: 'Rp85.000',
    img: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=600&q=80',
    tags: ['Keluhan akut', 'Kebugaran', 'Pemeriksaan awal'],
    about: 'dr. Bima berfokus pada penanganan keluhan umum dewasa, kelelahan akibat pola kerja, serta pemulihan kebugaran dengan pendekatan komunikatif dan berbasis bukti.',
    edu: '• Pendidikan profesi dokter, Universitas Padjadjaran — 2016 • Dokter umum, RS Rimbun Medika — 2018–sekarang • Minat layanan: kesehatan kerja, infeksi ringan, dan evaluasi gejala awal.',
    loc: 'RS Rimbun Medika · Jl. Rimbun No. 8, Bandung Senin–Sabtu, 08.00–16.00 WIB · Alamat demonstrasi'
  },
  nisa: {
    name: 'Nisa Aulia, S.Gz.', spec: 'Ahli gizi', exp: '6 tahun pengalaman · Bahasa Indonesia',
    clinic: 'Klinik Tunas Sehat, Bandung', price: 'Rp100.000',
    img: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=600&q=80',
    tags: ['Gizi seimbang', 'Pengelolaan berat', 'Menu harian'],
    about: 'Nisa mendampingi pasien menyusun pola makan realistis tanpa diet ekstrem, menyesuaikan kebutuhan nutrisi dengan rutinitas harian dan preferensi makanan lokal.',
    edu: '• Sarjana Ilmu Gizi, Institut Pertanian Bogor — 2020 • Ahli Gizi Klinis, Klinik Tunas Sehat — 2021–sekarang • Minat layanan: gizi seimbang keluarga, edukasi porsi, dan pemantauan metabolik.',
    loc: 'Klinik Tunas Sehat · Jl. Tunas No. 12, Bandung Senin–Jumat, 09.00–17.00 WIB · Alamat demonstrasi'
  },
  ratih: {
    name: 'Ratih Sari, M.Psi.', spec: 'Psikolog klinis', exp: '7 tahun pengalaman · Bahasa Indonesia',
    clinic: 'Ruang Pulih Bandung', price: 'Rp180.000',
    img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80',
    tags: ['Manajemen stres', 'Kualitas tidur', 'Keseimbangan hidup'],
    about: 'Ratih menyediakan ruang aman tanpa penghakiman untuk membantu klien mengelola stres kerja, kecemasan ringan, dan membangun kebiasaan istirahat mental yang sehat.',
    edu: '• Magister Profesi Psikologi Klinis, Universitas Indonesia — 2019 • Psikolog Klinis Praktik Mandiri — 2020–sekarang • Minat layanan: stres harian, regulasi emosi, dan kesehatan mental dewasa.',
    loc: 'Klinik Tunas Sehat · Jl. Tunas No. 12, Bandung Selasa–Sabtu, 09.00–18.00 WIB · Alamat demonstrasi'
  },
  aditya: {
    name: 'dr. Aditya, Sp.A', spec: 'Dokter anak', exp: '12 tahun pengalaman · Bahasa Indonesia',
    clinic: 'RS Rimbun Medika, Bandung', price: 'Rp150.000',
    img: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80',
    tags: ['Tumbuh kembang', 'Imunisasi', 'Nutrisi anak'],
    about: 'dr. Aditya mendampingi orang tua memantau tumbuh kembang anak, jadwal imunisasi, serta keluhan ringan pada bayi dan anak dengan penjelasan yang menenangkan.',
    edu: '• Spesialis Ilmu Kesehatan Anak, Universitas Gadjah Mada — 2014 • Dokter Spesialis Anak, RS Rimbun Medika — 2016–sekarang • Minat layanan: nutrisi anak, pemantauan tumbuh kembang, dan edukasi orang tua.',
    loc: 'RS Rimbun Medika · Jl. Rimbun No. 8, Bandung Senin–Sabtu, 08.00–15.00 WIB · Alamat demonstrasi'
  },
  sinta: {
    name: 'dr. Sinta Dewi', spec: 'Dokter umum', exp: '5 tahun pengalaman · Bahasa Indonesia',
    clinic: 'Klinik Tunas Sehat, Bandung', price: 'Rp75.000',
    img: 'https://images.unsplash.com/photo-1651008376811-b90baee60c1f?auto=format&fit=crop&w=600&q=80',
    tags: ['Kesehatan keluarga', 'Gaya hidup sehat', 'Konsultasi awal'],
    about: 'dr. Sinta membantu pasien mengurai keluhan awal dengan bahasa sederhana dan menyusun langkah perawatan mandiri yang aman sebelum pemeriksaan lanjutan.',
    edu: '• Pendidikan profesi dokter, Universitas Airlangga — 2021 • Dokter umum, Klinik Tunas Sehat — 2022–sekarang • Minat layanan: edukasi pencegahan dan kesehatan primer keluarga.',
    loc: 'Klinik Tunas Sehat · Jl. Tunas No. 12, Bandung Senin–Sabtu, 10.00–20.00 WIB · Alamat demonstrasi'
  }
};
