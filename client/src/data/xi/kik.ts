import type { Dataset } from '../../types/quiz';

export const XI_KIK_DATASET: Dataset = {
  "id": "kik",
  "title": "KIK (Kreativitas, Inovasi & Kewirausahaan) — Kelas XI",
  "subtitle": "PSAS Gasal 2026/2027",
  "sourceLabel": "Sumber: 11/KIK/PSAS Gasal 2026_2027 - KIK KELAS XI (1–4).pdf & XI/jawaban-kik-xi.txt",
  "keyNote": "Seluruh 30 butir soal digabungkan dari 4 berkas PDF PSAS KIK Kelas XI (Growth Mindset, SWOT, Kreativitas, Brainstorming/SCAMPER, Design Thinking, Inovasi, dan Kewirausahaan).",
  "defaultMinutes": 70,
  "instructions": [
    "Pilihan Ganda: Pilih satu jawaban yang paling tepat berdasarkan stimulus kasus.",
    "PG Kompleks (Nomor 6, 7, 17): Pilih seluruh pernyataan yang benar sesuai kasus SWOT, riset pasar, dan kreativitas.",
    "Matriks Benar / Salah (Nomor 8 dan 30): Tentukan Benar atau Salah untuk setiap baris pernyataan."
  ],
  "questions": [
    {
      "id": "kik11-1",
      "number": 1,
      "type": "pg",
      "genre": "Growth Mindset",
      "topic": "Pengertian Growth Mindset",
      "prompt": "Growth mindset adalah pola pikir yang meyakini bahwa kemampuan dan kecerdasan seseorang dapat dikembangkan melalui ....",
      "options": [
        {
          "key": "A",
          "text": "Bakat sejak lahir saja"
        },
        {
          "key": "B",
          "text": "Keberuntungan dan kesempatan"
        },
        {
          "key": "C",
          "text": "Usaha, latihan, dan kemauan untuk belajar"
        },
        {
          "key": "D",
          "text": "Menghindari tantangan yang sulit"
        },
        {
          "key": "E",
          "text": "Mengandalkan kemampuan orang lain"
        }
      ],
      "answer": "C",
      "explanation": "Growth mindset (pola pikir bertumbuh) meyakini bahwa bakat hanyalah titik awal, sedangkan kemampuan dan kecerdasan dapat terus berkembang melalui usaha, latihan yang konsisten, strategi yang tepat, dan kemauan belajar (C). Sebaliknya, menganggap bakat bersifat tetap sejak lahir disebut fixed mindset (A)."
    },
    {
      "id": "kik11-2",
      "number": 2,
      "type": "pg",
      "genre": "Growth Mindset",
      "topic": "Sikap Menghadapi Kegagalan",
      "prompt": "Seorang siswa SMK mengalami kegagalan saat praktik di bengkel karena hasil pekerjaannya belum sesuai standar. Sikap yang menunjukkan growth mindset adalah ....",
      "options": [
        {
          "key": "A",
          "text": "Menyerah karena merasa tidak berbakat"
        },
        {
          "key": "B",
          "text": "Menyalahkan teman satu kelompok"
        },
        {
          "key": "C",
          "text": "Menghindari praktik berikutnya"
        },
        {
          "key": "D",
          "text": "Mempelajari kesalahan dan mencoba kembali"
        },
        {
          "key": "E",
          "text": "Menganggap dirinya tidak mampu"
        }
      ],
      "answer": "D",
      "explanation": "Ciri khas pemilik growth mindset saat menghadapi kegagalan atau hasil yang belum memenuhi standar adalah mengevaluasi letak kesalahan, menerima umpan balik, lalu mencoba kembali dengan perbaikan (D)."
    },
    {
      "id": "kik11-3",
      "number": 3,
      "type": "pg",
      "genre": "Growth Mindset",
      "topic": "Penerapan Growth Mindset",
      "prompt": "Berikut ini yang merupakan contoh penerapan growth mindset dalam kehidupan sehari-hari adalah ....",
      "options": [
        {
          "key": "A",
          "text": "Merasa kemampuan diri tidak dapat berubah"
        },
        {
          "key": "B",
          "text": "Takut mencoba hal baru karena khawatir gagal"
        },
        {
          "key": "C",
          "text": "Menganggap kritik sebagai bentuk penghinaan"
        },
        {
          "key": "D",
          "text": "Menghindari tugas yang dianggap sulit"
        },
        {
          "key": "E",
          "text": "Menjadikan kegagalan sebagai pengalaman untuk berkembang"
        }
      ],
      "answer": "E",
      "explanation": "Opsi A, B, C, dan D semuanya menggambarkan fixed mindset (pola pikir tetap). Hanya E yang mencerminkan growth mindset, yaitu menjadikan kegagalan sebagai bahan belajar untuk berkembang."
    },
    {
      "id": "kik11-4",
      "number": 4,
      "type": "pg",
      "genre": "Pengembangan Produk",
      "topic": "Evaluasi Produk Kreatif",
      "prompt": "Seorang siswa mendapatkan tugas membuat produk kreatif untuk dipasarkan secara daring. Namun, produk yang ditawarkan kurang diminati konsumen. Langkah paling tepat yang harus dilakukan siswa untuk meningkatkan peluang keberhasilan usahanya adalah ....",
      "options": [
        {
          "key": "A",
          "text": "Menghentikan usaha karena produk tidak laku"
        },
        {
          "key": "B",
          "text": "Menjual produk dengan harga sangat murah tanpa perhitungan"
        },
        {
          "key": "C",
          "text": "Meniru seluruh produk milik pesaing"
        },
        {
          "key": "D",
          "text": "Melakukan evaluasi produk berdasarkan kebutuhan dan masukan konsumen"
        },
        {
          "key": "E",
          "text": "Mengabaikan kritik dari konsumen"
        }
      ],
      "answer": "D",
      "explanation": "Ketika produk belum diminati pasar, seorang wirausahawan perlu mengevaluasi kualitas, fitur, harga, atau pemasarannya berdasarkan kebutuhan nyata dan masukan (feedback) konsumen (D), bukan menyerah (A) atau meniru mentah-mentah (C)."
    },
    {
      "id": "kik11-5",
      "number": 5,
      "type": "pg",
      "genre": "Kolaborasi Tim",
      "topic": "Mengatasi Perbedaan Pendapat",
      "prompt": "Dalam sebuah kelompok kerja, terjadi perbedaan pendapat ketika menentukan konsep sebuah proyek. Agar kerja sama tetap berjalan dengan baik, sikap yang paling tepat dilakukan adalah ....",
      "options": [
        {
          "key": "A",
          "text": "Memaksakan pendapat pribadi agar segera disetujui"
        },
        {
          "key": "B",
          "text": "Menghindari diskusi dengan anggota kelompok"
        },
        {
          "key": "C",
          "text": "Menghargai setiap pendapat dan mencari kesepakatan bersama"
        },
        {
          "key": "D",
          "text": "Menyerahkan seluruh keputusan kepada satu orang"
        },
        {
          "key": "E",
          "text": "Membiarkan konflik terus berlangsung"
        }
      ],
      "answer": "C",
      "explanation": "Kerja sama tim (teamwork) yang sehat menuntut sikap saling menghormati pendapat anggota dan bermusyawarah mencari solusi atau kesepakatan terbaik bersama (C)."
    },
    {
      "id": "kik11-6",
      "number": 6,
      "type": "pgk",
      "genre": "PG Kompleks (MCMA)",
      "topic": "Analisis SWOT Usaha",
      "prompt": "Kelompok siswa SMK berencana membuka usaha minuman herbal. Mereka memiliki resep unik dan bahan baku yang mudah diperoleh. Namun, modal usaha terbatas dan terdapat banyak pesaing yang menjual minuman serupa.\nPernyataan yang tepat berdasarkan analisis SWOT adalah ....",
      "options": [
        {
          "key": "A",
          "text": "Resep unik merupakan kekuatan usaha (strength)."
        },
        {
          "key": "B",
          "text": "Modal terbatas merupakan kelemahan usaha (weakness)."
        },
        {
          "key": "C",
          "text": "Ketersediaan bahan baku yang mudah diperoleh dapat menjadi kekuatan usaha."
        },
        {
          "key": "D",
          "text": "Banyaknya pesaing merupakan peluang usaha (opportunity)."
        },
        {
          "key": "E",
          "text": "Ketelitian dalam menghitung"
        }
      ],
      "answer": [
        "A",
        "B",
        "C"
      ],
      "explanation": "Dalam analisis SWOT: faktor internal positif (Strength) meliputi resep unik (A) dan ketersediaan bahan baku mudah (C); faktor internal negatif (Weakness) adalah modal terbatas (B). Banyaknya pesaing tergolong ancaman eksternal (Threat), bukan Opportunity (D salah), dan E bukan pernyataan SWOT yang relevan."
    },
    {
      "id": "kik11-7",
      "number": 7,
      "type": "pgk",
      "genre": "PG Kompleks (MCMA)",
      "topic": "Tujuan Riset Pasar",
      "prompt": "Sebelum memproduksi keripik pisang, kelompok siswa melakukan wawancara kepada calon konsumen, mengamati produk pesaing, dan membandingkan harga produk sejenis.\nTujuan dan manfaat kegiatan tersebut adalah ....",
      "options": [
        {
          "key": "A",
          "text": "Mencari laba yang banyak"
        },
        {
          "key": "B",
          "text": "Menentukan harga jual berdasarkan kondisi pasar."
        },
        {
          "key": "C",
          "text": "Memastikan produk akan selalu terjual habis."
        },
        {
          "key": "D",
          "text": "Mengetahui peluang dan persaingan usaha."
        },
        {
          "key": "E",
          "text": "Mengetahui kebutuhan dan preferensi konsumen"
        }
      ],
      "answer": [
        "B",
        "D",
        "E"
      ],
      "explanation": "Ketiga aktivitas riset pasar pada soal langsung berkorespondensi dengan tiga manfaat utamanya: (1) membandingkan harga sejenis untuk menentukan harga jual sesuai kondisi pasar (B); (2) mengamati produk pesaing untuk mengetahui peluang dan tingkat persaingan usaha (D); dan (3) mewawancarai calon konsumen untuk mengetahui kebutuhan serta preferensi mereka (E)."
    },
    {
      "id": "kik11-8",
      "number": 8,
      "type": "kategori",
      "genre": "Matriks B/S",
      "topic": "Studi Kasus Growth Mindset (Andi)",
      "prompt": "Andi kesulitan dalam membuat laporan keuangan sederhana, andi bertanya kepada ibu guru, kemudian berlatih mandiri dan belajar bersama teman sebaya.",
      "columns": [
        "Benar",
        "Salah"
      ],
      "rows": [
        {
          "id": "r1",
          "text": "A. Kemampuan andi berkembang melalui belajar dan Latihan",
          "answer": "Benar"
        },
        {
          "id": "r2",
          "text": "B. Growth mindseat bisa mengatasi semua masalah",
          "answer": "Salah"
        },
        {
          "id": "r3",
          "text": "C. Growth mindseat bisa tercipta dengan selalu belajar.",
          "answer": "Benar"
        }
      ],
      "explanation": "1) Benar: Tindakan Andi bertanya kepada guru, berlatih mandiri, dan belajar sebaya membuat kemampuannya meningkat melalui proses belajar dan latihan. 2) Salah: Growth mindset memang membantu menghadapi tantangan dan terus berkembang, tetapi pernyataan mutlak \"bisa mengatasi semua masalah\" berlebihan karena keberhasilan juga dipengaruhi sumber daya, kondisi eksternal, serta faktor teknis lainnya. 3) Benar: Pola pikir bertumbuh terbentuk melalui kebiasaan terus belajar, menerima umpan balik, dan tidak takut berlatih."
    },
    {
      "id": "kik11-9",
      "number": 9,
      "type": "pg",
      "genre": "Kreativitas",
      "topic": "Pengertian Kreativitas",
      "passage": "Sekelompok siswa SMK menemukan banyak botol plastik bekas minuman di area kantin dan lingkungan sekolah. Alih-alih membiarkannya berserakan, mereka berinisiatif mengolah botol tersebut menjadi barang fungsional seperti pot tanaman hias, lampu hias estetik, hingga tempat alat tulis. Dalam prosesnya, mereka tidak ragu untuk saling bertanya, berani mencoba memotong serta merakit pola baru, serta siap menerima kritik dan masukan dari anggota kelompok lain demi menyempurnakan karya mereka. Salah satu siswa bahkan mengusulkan kombinasi warna baru yang unik setelah mendengarkan saran dari teman sekelompoknya.",
      "prompt": "Berdasarkan tindakan kelompok siswa yang mengolah botol plastik bekas menjadi berbagai karya baru yang unik dan bermanfaat, pengertian kreativitas yang paling tepat adalah...",
      "options": [
        {
          "key": "A",
          "text": "Kemampuan meniru produk yang sudah ada di pasaran agar cepat laku"
        },
        {
          "key": "B",
          "text": "Proses menghasilkan keuntungan finansial secara instan dalam berwirausaha"
        },
        {
          "key": "C",
          "text": "Kemampuan melahirkan gagasan baru atau menggabungkan hal lama menjadi kombinasi unik dan bermanfaat"
        },
        {
          "key": "D",
          "text": "Tindakan menciptakan teknologi ilmiah mutakhir yang belum pernah ada di dunia"
        },
        {
          "key": "E",
          "text": "Kegiatan rutin membersihkan lingkungan sekolah tanpa tujuan ekonomis"
        }
      ],
      "answer": "C",
      "explanation": "Kreativitas adalah kemampuan berpikir dan berkreasi untuk melahirkan ide baru atau mengombinasikan unsur yang sudah ada (seperti botol bekas) menjadi karya baru yang unik serta fungsional/bermanfaat (C)."
    },
    {
      "id": "kik11-10",
      "number": 10,
      "type": "pg",
      "genre": "Kreativitas",
      "topic": "Ciri-ciri Orang Kreatif",
      "passage": "Sekelompok siswa SMK menemukan banyak botol plastik bekas minuman di area kantin dan lingkungan sekolah. Alih-alih membiarkannya berserakan, mereka berinisiatif mengolah botol tersebut menjadi barang fungsional seperti pot tanaman hias, lampu hias estetik, hingga tempat alat tulis. Dalam prosesnya, mereka tidak ragu untuk saling bertanya, berani mencoba memotong serta merakit pola baru, serta siap menerima kritik dan masukan dari anggota kelompok lain demi menyempurnakan karya mereka. Salah satu siswa bahkan mengusulkan kombinasi warna baru yang unik setelah mendengarkan saran dari teman sekelompoknya.",
      "prompt": "Perilaku siswa SMK yang selalu ingin tahu cara mengolah botol, berani mencoba eksperimen baru, tidak takut gagal, serta terbuka menerima masukan dari teman lain mencerminkan karakteristik dari...",
      "options": [
        {
          "key": "A",
          "text": "Faktor penghambat kreativitas individu"
        },
        {
          "key": "B",
          "text": "Ciri-ciri orang kreatif"
        },
        {
          "key": "C",
          "text": "Proses invensi teknologi ilmiah murni"
        },
        {
          "key": "D",
          "text": "Teknik analisis pasar dalam kewirausahaan"
        },
        {
          "key": "E",
          "text": "Perencanaan produksi massal pabrik"
        }
      ],
      "answer": "B",
      "explanation": "Rasa ingin tahu yang besar, berani bereksperimen, tidak takut gagal, dan terbuka terhadap masukan merupakan ciri-ciri orang kreatif (B)."
    },
    {
      "id": "kik11-11",
      "number": 11,
      "type": "pg",
      "genre": "Kreativitas",
      "topic": "Sikap Berpikir Terbuka",
      "passage": "Sekelompok siswa SMK menemukan banyak botol plastik bekas minuman di area kantin dan lingkungan sekolah. Alih-alih membiarkannya berserakan, mereka berinisiatif mengolah botol tersebut menjadi barang fungsional seperti pot tanaman hias, lampu hias estetik, hingga tempat alat tulis. Dalam prosesnya, mereka tidak ragu untuk saling bertanya, berani mencoba memotong serta merakit pola baru, serta siap menerima kritik dan masukan dari anggota kelompok lain demi menyempurnakan karya mereka. Salah satu siswa bahkan mengusulkan kombinasi warna baru yang unik setelah mendengarkan saran dari teman sekelompoknya.",
      "prompt": "Ketika salah seorang siswa mengusulkan ide tambahan berupa kombinasi bentuk dan warna baru setelah mendengarkan kritik serta saran dari kelompoknya, hal tersebut menunjukkan penerapan salah satu ciri orang kreatif, yaitu...",
      "options": [
        {
          "key": "A",
          "text": "Selalu terpaku pada kebiasaan lama"
        },
        {
          "key": "B",
          "text": "Takut menghadapi kritik dari orang lain"
        },
        {
          "key": "C",
          "text": "Berpikir terbuka serta siap menerima ide dari sudut pandang orang lain"
        },
        {
          "key": "D",
          "text": "Bekerja secara individu tanpa membutuhkan bantuan orang lain"
        },
        {
          "key": "E",
          "text": "Menolak segala bentuk perubahan dalam proses pembuatan produk"
        }
      ],
      "answer": "C",
      "explanation": "Kesediaan mendengarkan kritik dan saran kelompok lalu memanfaatkannya untuk melahirkan kombinasi desain baru mencerminkan keterbukaan pikiran (open-mindedness) dalam ciri-ciri orang kreatif (C)."
    },
    {
      "id": "kik11-12",
      "number": 12,
      "type": "pg",
      "genre": "Teknik Ideasi & Kreativitas",
      "topic": "Brainstorming & SCAMPER",
      "passage": "Siswa SMK Jurusan Tata Busana berencana memanfaatkan limbah perca kain konveksi di sekitar mereka untuk dijadikan produk bernilai jual. Untuk memulai, mereka melakukan sesi diskusi kelompok secara cepat guna mengumpulkan berbagai ide alternatif. Selanjutnya, mereka menyusun peta pikiran secara visual untuk merancang model tas. Setelah memilih desain terbaik, mereka memodifikasi bentuk tas kain tersebut dengan menambahkan pernak-pernik bordir lokal agar tampil lebih menarik (SCAMPER). Hasil produk tas ini kemudian dipasarkan melalui media sosial. Penemuan bahan bioplastik pertama dari sari singkong yang dikembangkan oleh ilmuwan lain juga menginspirasi mereka bahwa pengembangan produk harus terus berjalan.",
      "prompt": "Dalam kegiatan pembuatan tas dari limbah kain tersebut, siswa merancang model tas menggunakan metode visual berupa peta pikiran dan memodifikasi desain produk yang sudah ada agar lebih menarik. Teknik pengembangan kreativitas yang digunakan oleh para siswa tersebut adalah...",
      "options": [
        {
          "key": "A",
          "text": "Brainstorming dan SCAMPER"
        },
        {
          "key": "B",
          "text": "Imitasi dan Duplikasi"
        },
        {
          "key": "C",
          "text": "Invensi dan Eksplorasi murni"
        },
        {
          "key": "D",
          "text": "Auditing dan Financial review"
        },
        {
          "key": "E",
          "text": "Monopoli dan Konsumsi massal"
        }
      ],
      "answer": "A",
      "explanation": "Dalam stimulus dijelaskan siswa mengadakan diskusi cepat mengumpulkan ide (Brainstorming), menyusun peta pikiran (Mind Mapping), lalu memodifikasi bentuk tas kain agar tampil lebih menarik (SCAMPER). Di antara opsi, A (Brainstorming dan SCAMPER) merupakan teknik pengembangan kreativitas yang tepat."
    },
    {
      "id": "kik11-13",
      "number": 13,
      "type": "pg",
      "genre": "Inovasi & Kreativitas",
      "topic": "Definisi Inovasi",
      "passage": "Siswa SMK Jurusan Tata Busana berencana memanfaatkan limbah perca kain konveksi di sekitar mereka untuk dijadikan produk bernilai jual. Untuk memulai, mereka melakukan sesi diskusi kelompok secara cepat guna mengumpulkan berbagai ide alternatif. Selanjutnya, mereka menyusun peta pikiran secara visual untuk merancang model tas. Setelah memilih desain terbaik, mereka memodifikasi bentuk tas kain tersebut dengan menambahkan pernak-pernik bordir lokal agar tampil lebih menarik (SCAMPER). Hasil produk tas ini kemudian dipasarkan melalui media sosial. Penemuan bahan bioplastik pertama dari sari singkong yang dikembangkan oleh ilmuwan lain juga menginspirasi mereka bahwa pengembangan produk harus terus berjalan.",
      "prompt": "Berdasarkan pemahaman mengenai perbedaan konsep dalam modul, pembuatan tas keren dari limbah kain yang dijual di media sosial dikategorikan sebagai inovasi. Alasan yang paling tepat untuk mendefinisikan hal tersebut adalah...",
      "options": [
        {
          "key": "A",
          "text": "Inovasi merupakan penciptaan teknologi atau temuan ilmiah baru yang belum pernah ada"
        },
        {
          "key": "B",
          "text": "Inovasi adalah kemampuan murni melahirkan ide atau gagasan baru tanpa wujud"
        },
        {
          "key": "C",
          "text": "Inovasi adalah penerapan praktis ide kreatif menjadi produk atau jasa yang bernilai ekonomi"
        },
        {
          "key": "D",
          "text": "Inovasi merupakan tindakan meniru mentah-mentah produk luar negeri"
        },
        {
          "key": "E",
          "text": "Inovasi adalah proses mengumpulkan ide secara cepat tanpa hasil nyata"
        }
      ],
      "answer": "C",
      "explanation": "Perbedaan mendasar kreativitas dan inovasi: kreativitas melahirkan gagasan baru (A/B hanya tahap ide atau invensi ilmiah), sedangkan inovasi menerapkannya menjadi produk/jasa nyata yang siap dipasarkan dan bernilai ekonomi (C)."
    },
    {
      "id": "kik11-14",
      "number": 14,
      "type": "pg",
      "genre": "Teknik Ideasi",
      "topic": "Brainstorming",
      "passage": "Siswa SMK Jurusan Tata Busana berencana memanfaatkan limbah perca kain konveksi di sekitar mereka untuk dijadikan produk bernilai jual. Untuk memulai, mereka melakukan sesi diskusi kelompok secara cepat guna mengumpulkan berbagai ide alternatif. Selanjutnya, mereka menyusun peta pikiran secara visual untuk merancang model tas. Setelah memilih desain terbaik, mereka memodifikasi bentuk tas kain tersebut dengan menambahkan pernak-pernik bordir lokal agar tampil lebih menarik (SCAMPER). Hasil produk tas ini kemudian dipasarkan melalui media sosial. Penemuan bahan bioplastik pertama dari sari singkong yang dikembangkan oleh ilmuwan lain juga menginspirasi mereka bahwa pengembangan produk harus terus berjalan.",
      "prompt": "Ketika kelompok siswa tersebut mengadakan sesi pengumpulan ide cepat secara bersama-sama di awal diskusi untuk mencari sebanyak-banyaknya alternatif model tas dari kain perca, teknik ideasi yang mereka terapkan disebut...",
      "options": [
        {
          "key": "A",
          "text": "Mind Mapping"
        },
        {
          "key": "B",
          "text": "Brainstorming"
        },
        {
          "key": "C",
          "text": "SCAMPER"
        },
        {
          "key": "D",
          "text": "Invensi"
        },
        {
          "key": "E",
          "text": "Imitasi"
        }
      ],
      "answer": "B",
      "explanation": "Sesi diskusi kelompok secara cepat untuk mengumpulkan sebanyak-banyaknya alternatif ide disebut curah pendapat atau Brainstorming (B). Mind Mapping memetakan ide secara visual, sedangkan SCAMPER memodifikasi produk yang sudah ada."
    },
    {
      "id": "kik11-15",
      "number": 15,
      "type": "pg",
      "genre": "Kreativitas",
      "topic": "Hambatan Kreativitas",
      "passage": "Sebagian siswa SMK melihat banyak tumpukan koran bekas dan sisa kain di lingkungan sekitar yang terbengkalai. Mereka sebenarnya memiliki keinginan besar untuk mengubah barang-barang tersebut menjadi produk kerajinan tangan bernilai jual tinggi. Namun, beberapa anggota kelompok merasa ragu, takut gagal saat mencoba, serta khawatir hasil karya mereka akan dikritik pedas oleh teman-teman sekelasnya. Melihat situasi ini, ketua kelompok mencoba membangun lingkungan yang suportif dengan memberikan dorongan semangat agar anggota kelompok berani memanfaatkan pengetahuan luas yang mereka miliki untuk mengubah masalah limbah tersebut menjadi peluang usaha kreatif.",
      "prompt": "Hambatan psikologis yang dialami oleh sebagian siswa berupa rasa takut gagal dan takut dikritik oleh orang lain dalam proses merintis kerajinan koran bekas dikategorikan dalam modul pembelajaran sebagai...",
      "options": [
        {
          "key": "A",
          "text": "Faktor pendorong kreativitas"
        },
        {
          "key": "B",
          "text": "Faktor penghambat kreativitas"
        },
        {
          "key": "C",
          "text": "Teknik dasar Brainstorming"
        },
        {
          "key": "D",
          "text": "Ciri-ciri utama individu kreatif"
        },
        {
          "key": "E",
          "text": "Konsep dasar sebuah invensi teknologi"
        }
      ],
      "answer": "B",
      "explanation": "Rasa takut gagal, takut salah, minder, dan takut mendapat kritik negatif menghalangi seseorang untuk mencoba ide baru, sehingga masuk ke dalam faktor penghambat kreativitas (B)."
    },
    {
      "id": "kik11-16",
      "number": 16,
      "type": "pg",
      "genre": "Peluang Usaha",
      "topic": "Mengubah Masalah Menjadi Peluang",
      "passage": "Sebagian siswa SMK melihat banyak tumpukan koran bekas dan sisa kain di lingkungan sekitar yang terbengkalai. Mereka sebenarnya memiliki keinginan besar untuk mengubah barang-barang tersebut menjadi produk kerajinan tangan bernilai jual tinggi. Namun, beberapa anggota kelompok merasa ragu, takut gagal saat mencoba, serta khawatir hasil karya mereka akan dikritik pedas oleh teman-teman sekelasnya. Melihat situasi ini, ketua kelompok mencoba membangun lingkungan yang suportif dengan memberikan dorongan semangat agar anggota kelompok berani memanfaatkan pengetahuan luas yang mereka miliki untuk mengubah masalah limbah tersebut menjadi peluang usaha kreatif.",
      "prompt": "Wirausahawan sukses tidak menunggu masalah di sekitar selesai sendiri, melainkan melihat setiap masalah sebagai peluang bisnis. Berdasarkan narasi tersebut, tindakan siswa SMK yang berupaya mengolah koran bekas dan sisa kain menjadi produk bernilai jual menunjukkan adanya penerapan...",
      "options": [
        {
          "key": "A",
          "text": "Kreativitas dalam mengubah masalah di sekitar menjadi peluang usaha"
        },
        {
          "key": "B",
          "text": "Penolakan terhadap pemanfaatan barang bekas di lingkungan sekolah"
        },
        {
          "key": "C",
          "text": "Proses menciptakan temuan ilmiah murni berskala global (invensi)"
        },
        {
          "key": "D",
          "text": "Ketergantungan penuh pada bahan baku impor yang mahal"
        },
        {
          "key": "E",
          "text": "Sikap pasif dalam menghadapi keterbatasan modal usaha"
        }
      ],
      "answer": "A",
      "explanation": "Melihat tumpukan limbah koran bekas dan sisa kain terbengkalai bukan sebagai keluhan semata, melainkan mengolahnya menjadi kerajinan tangan bernilai jual adalah inti kreativitas mengubah masalah menjadi peluang usaha (A)."
    },
    {
      "id": "kik11-17",
      "number": 17,
      "type": "pgk",
      "genre": "PG Kompleks (MCMA)",
      "topic": "Penerapan Konsep Kreativitas (Kasus Rian)",
      "prompt": "Rian dan kelompoknya dari kelas XI SMK Jurusan Tata Boga mengamati tingginya hasil panen singkong di desa sekitar sekolah yang sering kali melimpah namun dijual dengan harga sangat murah tanpa pengolahan lebih lanjut. Tergerak untuk mengubah situasi tersebut, Rian tidak langsung menyerah pada keterbatasan modal. Ia bersama timnya mulai berpikir terbuka dan mengadakan diskusi cepat untuk mengumpulkan berbagai alternatif ide menu. Mereka menciptakan produk inovatif berupa keripik singkong dengan variasi balutan saus cokelat lumer dan keju parut, serta mengemasnya menggunakan pouch kedap udara yang estetik. Melalui langkah ini, produk mereka berhasil menarik minat pembeli di kalangan remaja dan mendatangkan keuntungan ekonomi yang signifikan.\nBerdasarkan stimulus tersebut, pernyataan manakah yang menunjukkan penerapan konsep kreativitas secara tepat?",
      "options": [
        {
          "key": "A",
          "text": "Tindakan Rian dan kelompoknya mengolah singkong murah menjadi produk bernilai jual tinggi mencerminkan hubungan antara kreativitas dan peluang usaha serta inovasi produk."
        },
        {
          "key": "B",
          "text": "Sikap Rian yang berpikiran terbuka serta berani mencari berbagai alternatif ide pengolahan singkong menunjukkan karakteristik individu yang kreatif."
        },
        {
          "key": "C",
          "text": "Penggunaan kemasan pouch kedap udara yang estetik pada keripik singkong merupakan bentuk penerapan indikator elaborasi dalam memperkaya detail produk kreatif."
        },
        {
          "key": "D",
          "text": "Rasa puas langsung pada ide pertama pengolahan singkong menunjukkan penerapan teknik berpikir konvergen yang maksimal dalam kewirausahaan."
        },
        {
          "key": "E",
          "text": "Tindakan menerima harga murah singkong tanpa melakukan pengolahan apa pun merupakan wujud dari faktor pendorong kreativitas eksternal."
        }
      ],
      "answer": [
        "A",
        "B",
        "C"
      ],
      "explanation": "Ketiga pernyataan yang benar adalah A, B, dan C: Rian mengubah singkong berharga murah menjadi produk inovatif bernilai jual tinggi (A), bersikap terbuka dan mengumpulkan banyak alternatif ide (B), serta memperkaya detail produk melalui kemasan pouch estetik sebagai wujud indikator elaborasi (C). Opsi D dan E bertentangan dengan isi teks dan prinsip kreativitas."
    },
    {
      "id": "kik11-18",
      "number": 18,
      "type": "pg",
      "genre": "Konsep Inovasi",
      "topic": "Pengertian Inovasi",
      "prompt": "Dalam dunia usaha, inovasi sangat dibutuhkan agar produk atau jasa yang ditawarkan dapat terus berkembang dan mampu bersaing dengan produk lainnya. Inovasi dilakukan dengan cara menciptakan, ide, gagasan, atau sesuatu yang baru maupun mengembangkan sesuatu yang sudah ada agar menjadi lebih baik. Berdasarkan penjelasan tersebut, apa yang dimaksud dengan inovasi ?",
      "options": [
        {
          "key": "A",
          "text": "Kegiatan menjual produk sebanyak-banyaknya kepada konsumen"
        },
        {
          "key": "B",
          "text": "Proses menciptakan atau mengembangkan ide baru untuk meningkatkan kualitas"
        },
        {
          "key": "C",
          "text": "Kegiatan meniru seluruh produk milik perusahaan lain"
        },
        {
          "key": "D",
          "text": "Proses mengurangi jumlah karyawan dalam perusahaan"
        },
        {
          "key": "E",
          "text": "Kegiatan memproduksi barang tanpa memperhatikan kebutuhan konsumen"
        }
      ],
      "answer": "B",
      "explanation": "Mengacu langsung pada penjelasan dalam soal, inovasi berarti proses menciptakan gagasan atau sesuatu yang baru maupun mengembangkan produk/jasa yang sudah ada agar kualitas dan daya saingnya meningkat (B)."
    },
    {
      "id": "kik11-19",
      "number": 19,
      "type": "pg",
      "genre": "Konsep Inovasi",
      "topic": "Tahapan Pengembangan Inovasi",
      "prompt": "Berikut tahapan pengembangan inovasi :\n1) Riset dan pengembangan ide\n2) Identifikasi masalah atau kebutuhan\n3) Pembuatan prototipe (desain dan pengembangan)\n4) Komersialisasi\n5) Validasi dan pengujian\nLangkah yang benar dari proses pengembangan inovasi adalah ....",
      "promptHtml": "<p>Berikut tahapan pengembangan inovasi:</p><ol class=\"list-decimal pl-5 my-2 space-y-0.5\"><li>Riset dan pengembangan ide</li><li>Identifikasi masalah atau kebutuhan</li><li>Pembuatan prototipe (desain dan pengembangan)</li><li>Komersialisasi</li><li>Validasi dan pengujian</li></ol><p>Langkah yang benar dari proses pengembangan inovasi adalah ....</p>",
      "options": [
        {
          "key": "A",
          "text": "2, 1,3,5,4"
        },
        {
          "key": "B",
          "text": "3,1,2,4,5"
        },
        {
          "key": "C",
          "text": "2,1,3,5,4"
        },
        {
          "key": "D",
          "text": "3,2,1,4,5"
        },
        {
          "key": "E",
          "text": "2,1,5,3,4"
        }
      ],
      "answer": "A",
      "explanation": "Urutan logis proses pengembangan inovasi adalah: (2) Identifikasi masalah/kebutuhan → (1) Riset dan pengembangan ide → (3) Pembuatan prototipe → (5) Validasi dan pengujian prototipe → (4) Komersialisasi ke pasar, yaitu 2, 1, 3, 5, 4 (opsi A; pada naskah asli opsi C menuliskan urutan angka yang sama)."
    },
    {
      "id": "kik11-20",
      "number": 20,
      "type": "pg",
      "genre": "Konsep Inovasi",
      "topic": "Jenis Inovasi (Sintetis / Synthesis)",
      "prompt": "Seorang pengusahan menggabungkan ide minuman kopi dan match menjadi produk baru yang memiliki citarasa berbeda. Jenis inovasi tersebut disebut ….",
      "options": [
        {
          "key": "A",
          "text": "Penemuan"
        },
        {
          "key": "B",
          "text": "Pengembangan"
        },
        {
          "key": "C",
          "text": "Sintetis"
        },
        {
          "key": "D",
          "text": "Duplikasi"
        },
        {
          "key": "E",
          "text": "Produksi"
        }
      ],
      "answer": "C",
      "explanation": "Dalam pengelompokan jenis inovasi Kuratani/modul kewirausahaan (Penemuan/Invention, Pengembangan/Extension, Duplikasi, dan Sintesis): mengombinasikan dua konsep atau produk yang sudah ada (kopi dan matcha) menjadi formula baru yang unik disebut inovasi sintesis atau sintetis (C)."
    },
    {
      "id": "kik11-21",
      "number": 21,
      "type": "pg",
      "genre": "Design Thinking",
      "topic": "Tahapan Design Thinking",
      "prompt": "Desaign Thinking merupakan salah satu metode yang dapat digunakan untuk menciptakan inovasi dengan berfokus pada kebutuhan dan permasalahan pengguna. Dalam metode ini, terdapat beberapa tahapan yang harus dilakukan secara berurutan agar solusi yang dihasilkan sesuai dengan kebutuhan pengguna. Tahap pertama dalam metode Design Thinking adalah ....",
      "options": [
        {
          "key": "A",
          "text": "Prototype"
        },
        {
          "key": "B",
          "text": "Testing"
        },
        {
          "key": "C",
          "text": "Ideate"
        },
        {
          "key": "D",
          "text": "Define"
        },
        {
          "key": "E",
          "text": "Empathise"
        }
      ],
      "answer": "E",
      "explanation": "Lima tahap berurutan dalam metode Design Thinking adalah: (1) Empathise (memahami pengguna secara mendalam), (2) Define (merumuskan masalah), (3) Ideate (menggali ide), (4) Prototype (membuat purwarupa), dan (5) Testing (menguji). Maka tahap pertamanya adalah Empathise (E)."
    },
    {
      "id": "kik11-22",
      "number": 22,
      "type": "pg",
      "genre": "Design Thinking & Ideasi",
      "topic": "Teknik Brainstorming",
      "prompt": "Mengumpulkan ide, menghasilkan ide atau solusi kreatif dalam waktu singkat dengan cara menampung semua gagasan secara spontan tanpa langsung mengkritik atau menghakiminya. Merupakan eksplorasi dan menciptakan gagasan dalam bentuk ....",
      "options": [
        {
          "key": "A",
          "text": "Prototype"
        },
        {
          "key": "B",
          "text": "Ideate"
        },
        {
          "key": "C",
          "text": "Brainstorming"
        },
        {
          "key": "D",
          "text": "Define"
        },
        {
          "key": "E",
          "text": "Empathise"
        }
      ],
      "answer": "C",
      "explanation": "Prinsip menampung seluruh gagasan spontan dalam waktu singkat tanpa mengkritik atau menghakiminya secara langsung merupakan aturan dasar teknik Brainstorming (C), yang biasa digunakan pada tahap Ideate."
    },
    {
      "id": "kik11-23",
      "number": 23,
      "type": "pg",
      "genre": "Pemasaran Digital",
      "topic": "E-commerce",
      "prompt": "Perkembangan teknologi memberikan banyak kemudahan bagi para pelaku usaha dalam memasarkan dan menjual produknya. Salah satu contohnya adalah penggunaan plaform digital yang memungkinkan penjual menawarkan barang kepada konsumen tanpa harus bertemu secara langsung. Dengan tekonologi tersebut, jangkauan pemasaran menjadi lebih luas dan proses transaksi dapat dilakukan secara online. Teknologi yang dimaksud adalah ....",
      "options": [
        {
          "key": "A",
          "text": "Mesin produksi"
        },
        {
          "key": "B",
          "text": "E – commerce"
        },
        {
          "key": "C",
          "text": "Mesin fotokopi"
        },
        {
          "key": "D",
          "text": "Teknologi komunikasi tradisional"
        },
        {
          "key": "E",
          "text": "Alat transportasi"
        }
      ],
      "answer": "B",
      "explanation": "Platform digital yang menghubungkan penjual dan pembeli secara daring tanpa tatap muka langsung untuk menawarkan produk serta melakukan transaksi disebut E-commerce (B)."
    },
    {
      "id": "kik11-24",
      "number": 24,
      "type": "pg",
      "genre": "Hakikat Kewirausahaan",
      "topic": "Perilaku Wirausaha (Kasus Rina)",
      "prompt": "Rina merupakan siswi SMK yang melihat banyak teman sekolahnya tidak sempat sarapan karena harus berangkat pagi. Ia kemudian memiliki ide menjual roti isi dengan berbagai varian rasa. Rina melakukan survei sederhana untuk mengetahui rasa yang disukai teman-temannya, menghitung biaya produksi, menentukan harga jual, dan mempromosikan produknya melalui media sosial. Meskipun pada awalnya hanya sedikit yang membeli, Rina terus memperbaiki kualitas produknya.\n\nBerdasarkan kasus tersebut, perilaku Rina yang paling mencerminkan hakikat kewirausahaan adalah ....",
      "options": [
        {
          "key": "A",
          "text": "Menjual produk sebanyak-banyaknya tanpa mempertimbangkan kebutuhan konsumen."
        },
        {
          "key": "B",
          "text": "Memanfaatkan peluang usaha melalui kreativitas, inovasi, dan keberanian mengambil risiko."
        },
        {
          "key": "C",
          "text": "Mengikuti usaha orang lain agar tidak perlu melakukan pengembangan produk."
        },
        {
          "key": "D",
          "text": "Mengutamakan keuntungan dengan mengurangi kualitas bahan baku."
        },
        {
          "key": "E",
          "text": "Menjalankan usaha hanya ketika memiliki modal yang besar."
        }
      ],
      "answer": "B",
      "explanation": "Rina jeli melihat masalah teman yang tidak sempat sarapan menjadi peluang usaha roti isi, berinovasi rasa, melakukan survei dan perhitungan biaya, serta tekun memperbaiki mutu meski awal penjualan masih sedikit—itulah hakikat kewirausahaan (B)."
    },
    {
      "id": "kik11-25",
      "number": 25,
      "type": "pg",
      "genre": "Peluang Usaha",
      "topic": "Identifikasi Pasar & Sumber Daya (Andi)",
      "prompt": "Andi memperhatikan bahwa di lingkungan tempat tinggalnya terdapat banyak pekerja yang tidak memiliki waktu untuk memasak. Di sisi lain, banyak ibu rumah tangga yang memiliki kemampuan memasak tetapi belum mempunyai penghasilan tambahan. Andi kemudian merencanakan usaha katering rumahan dengan melibatkan ibu-ibu tersebut sebagai mitra produksi. Ia juga menyediakan layanan pemesanan melalui WhatsApp.\n\nPertanyaan: Faktor utama yang menjadi dasar Andi dalam menciptakan peluang usaha adalah ...",
      "options": [
        {
          "key": "A",
          "text": "Keinginan untuk meniru usaha katering yang sudah terkenal."
        },
        {
          "key": "B",
          "text": "Ketersediaan modal besar dari lingkungan sekitar."
        },
        {
          "key": "C",
          "text": "Kemampuan mengidentifikasi kebutuhan pasar dan memanfaatkan potensi sumber daya yang tersedia."
        },
        {
          "key": "D",
          "text": "Keinginan memperoleh keuntungan tanpa memperhatikan kemampuan produksi."
        },
        {
          "key": "E",
          "text": "Banyaknya pesaing usaha makanan di lingkungan tempat tinggalnya."
        }
      ],
      "answer": "C",
      "explanation": "Andi menggabungkan dua hal sekaligus: kebutuhan pasar (pekerja sibuk yang butuh makanan) dan potensi sumber daya lokal yang belum tergarap (ibu rumah tangga terampil memasak). Jadi faktor utamanya adalah identifikasi kebutuhan pasar dan pemanfaatan potensi sumber daya (C)."
    },
    {
      "id": "kik11-26",
      "number": 26,
      "type": "pg",
      "genre": "Karakteristik Wirausaha",
      "topic": "Pantang Menyerah & Inovatif (Dewi)",
      "prompt": "Dewi membuka usaha keripik pisang dengan modal terbatas. Pada bulan pertama, produknya kurang diminati karena kemasannya sederhana dan rasanya kurang bervariasi. Dewi tidak menyerah. Ia meminta masukan pelanggan, mengikuti pelatihan pengemasan produk, mencoba beberapa varian rasa, serta memperbaiki desain kemasan. Setelah tiga bulan, penjualan produknya mulai meningkat.\n\nKarakteristik seorang wirausahawan yang paling menonjol dari tindakan Dewi adalah ....",
      "options": [
        {
          "key": "A",
          "text": "Mudah puas terhadap hasil usaha yang diperoleh."
        },
        {
          "key": "B",
          "text": "Berorientasi pada keuntungan jangka pendek."
        },
        {
          "key": "C",
          "text": "Menghindari perubahan untuk mempertahankan kebiasaan lama."
        },
        {
          "key": "D",
          "text": "Pantang menyerah, kreatif, inovatif, dan mau belajar dari kegagalan."
        },
        {
          "key": "E",
          "text": "Mengutamakan persaingan dengan menjatuhkan usaha orang lain."
        }
      ],
      "answer": "D",
      "explanation": "Dewi tidak putus asa ketika produknya sepi di bulan pertama, justru belajar lewat pelatihan, mendengarkan konsumen, berinovasi varian rasa, dan memperbarui kemasan. Ini mencerminkan karakter pantang menyerah, kreatif, inovatif, dan mau belajar dari kegagalan (D)."
    },
    {
      "id": "kik11-27",
      "number": 27,
      "type": "pg",
      "genre": "Pengelolaan Risiko",
      "topic": "Calculated Risk Taking (Budi)",
      "prompt": "Budi berencana membuka usaha minuman cokelat kekinian di dekat sekolah. Sebelum memulai usaha, ia melakukan survei harga bahan baku, menghitung biaya operasional, mengamati pesaing, dan mencoba menjual produknya dalam jumlah kecil. Dari hasil percobaan, ia mengetahui bahwa beberapa varian minuman kurang diminati sehingga ia memutuskan untuk mengurangi produksinya.\n\nPertanyaan: Tindakan Budi menunjukkan bahwa seorang wirausahawan sebaiknya ...",
      "options": [
        {
          "key": "A",
          "text": "Menghindari seluruh risiko dengan tidak memulai usaha."
        },
        {
          "key": "B",
          "text": "Berani mengambil risiko tanpa mempertimbangkan kemungkinan kerugian."
        },
        {
          "key": "C",
          "text": "Mengambil risiko yang telah diperhitungkan melalui analisis dan perencanaan usaha."
        },
        {
          "key": "D",
          "text": "Menggunakan seluruh modal untuk memperbesar produksi sejak awal."
        },
        {
          "key": "E",
          "text": "Mengikuti keputusan pesaing tanpa melakukan analisis pasar."
        }
      ],
      "answer": "C",
      "explanation": "Survei bahan baku, perhitungan biaya, uji coba skala kecil, dan evaluasi varian yang kurang laku adalah penerapan prinsip pengambilan risiko terukur (calculated risk), bukan nekat ataupun menghindari usaha sama sekali (C)."
    },
    {
      "id": "kik11-28",
      "number": 28,
      "type": "pg",
      "genre": "Tujuan Kewirausahaan",
      "topic": "Nilai Ekonomi, Sosial & Lingkungan",
      "prompt": "Sekelompok siswa SMK mengembangkan usaha tas dari kain perca. Mereka bekerja sama dengan penjahit lokal untuk memanfaatkan sisa kain yang sebelumnya tidak digunakan. Produk tersebut dipasarkan secara daring dengan desain yang menarik. Selain memperoleh keuntungan, usaha ini juga membantu mengurangi limbah tekstil dan memberikan tambahan penghasilan kepada masyarakat sekitar.\n\nPertanyaan: Berdasarkan kasus tersebut, tujuan kewirausahaan yang diterapkan kelompok siswa adalah ....",
      "options": [
        {
          "key": "A",
          "text": "Menciptakan keuntungan pribadi tanpa memperhatikan lingkungan."
        },
        {
          "key": "B",
          "text": "Mengembangkan usaha yang hanya berorientasi pada peningkatan jumlah produksi."
        },
        {
          "key": "C",
          "text": "Menciptakan nilai ekonomi sekaligus memberikan manfaat sosial dan lingkungan."
        },
        {
          "key": "D",
          "text": "Menghasilkan produk dengan harga murah tanpa memperhatikan kualitas."
        },
        {
          "key": "E",
          "text": "Menguasai pasar dengan menghilangkan keberadaan usaha kecil lainnya."
        }
      ],
      "answer": "C",
      "explanation": "Usaha kelompok siswa tersebut meraih tiga dampak sekaligus: keuntungan finansial (nilai ekonomi), tambahan penghasilan bagi penjahit lokal (manfaat sosial), dan pengurangan limbah kain perca (manfaat lingkungan) (C)."
    },
    {
      "id": "kik11-29",
      "number": 29,
      "type": "pg",
      "genre": "Konsep Kewirausahaan",
      "topic": "Sociopreneurship",
      "prompt": "Berdasarkan ilustrasi tersebut, konsep penerapan wirausaha yang paling menonjol dilakukan oleh kelompok siswa SMK tersebut adalah ....",
      "options": [
        {
          "key": "A",
          "text": "Business to Business (B2B) dengan fokus pada penguasaan rantai pasok bahan baku tekstil"
        },
        {
          "key": "B",
          "text": "Dropshipping yang mengandalkan sistem pemasaran digital tanpa harus memproduksi barang sendiri"
        },
        {
          "key": "C",
          "text": "Sociopreneurship karena mengintegrasikan keuntungan finansial dengan solusi masalah sosial dan lingkungan"
        },
        {
          "key": "D",
          "text": "Franchising dengan memberdayakan penjahit lokal sebagai mitra pemegang lisensi merek usaha"
        },
        {
          "key": "E",
          "text": "Mass Production untuk menekan biaya produksi serendah mungkin melalui pemanfaatan bahan sisa"
        }
      ],
      "answer": "C",
      "explanation": "Kewirausahaan sosial (Sociopreneurship) memadukan model bisnis yang menghasilkan laba dengan misi nyata menyelesaikan masalah sosial (pemberdayaan penjahit) dan lingkungan (mengurangi limbah kain perca) (C)."
    },
    {
      "id": "kik11-30",
      "number": 30,
      "type": "kategori",
      "genre": "Matriks B/S",
      "topic": "Evaluasi Peluang, Inovasi & Makna Wirausaha (Lala)",
      "prompt": "Lala, seorang siswi SMK, melihat meningkatnya minat teman-temannya terhadap makanan penutup berbahan cokelat. Ia kemudian memiliki ide membuat dessert box dengan berbagai varian rasa dan ukuran. Sebelum memulai usaha, Lala melakukan survei minat konsumen, menghitung biaya produksi, menentukan harga jual, serta mencoba beberapa resep. Dalam menjalankan usahanya, Lala menghadapi persaingan dengan produk sejenis. Ia kemudian melakukan inovasi pada rasa, kemasan, dan strategi pemasaran agar produknya memiliki keunggulan dibandingkan pesaing.\nTentukan benar atau salah pada setiap pernyataan berikut!",
      "columns": [
        "Benar",
        "Salah"
      ],
      "rows": [
        {
          "id": "r1",
          "text": "Tindakan Lala melakukan survei minat konsumen menunjukkan adanya kemampuan mengidentifikasi peluang usaha.",
          "answer": "Benar"
        },
        {
          "id": "r2",
          "text": "Inovasi rasa dan kemasan merupakan salah satu cara menciptakan nilai tambah dan keunggulan produk.",
          "answer": "Benar"
        },
        {
          "id": "r3",
          "text": "Lala dapat dikatakan sebagai wirausahawan hanya apabila usahanya sudah menghasilkan keuntungan besar.",
          "answer": "Salah"
        }
      ],
      "explanation": "1) Benar: Survei minat konsumen dilakukan untuk memvalidasi dan mengidentifikasi peluang usaha yang sesuai kebutuhan pasar. 2) Benar: Inovasi rasa, kemasan, dan strategi pemasaran menciptakan nilai tambah (value added) serta diferensiasi dibanding pesaing. 3) Salah: Seseorang disebut wirausahawan sejak berani mengenali peluang, merencanakan usaha, berinovasi, dan mengelola risiko—tidak harus menunggu untung besar terlebih dahulu."
    }
  ],
  "grade": "11"
};
