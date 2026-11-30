import type { DatasetMap } from '../types/quiz';

export const XII_DATASETS: DatasetMap = {
  "pai": {
    "id": "pai",
    "title": "PAI & Budi Pekerti — Kelas XII",
    "subtitle": "PSAS Gasal 2026/2027",
    "sourceLabel": "Sumber: PAI/PSAS Gasal 2026_2027-PAI-KELAS XII.pdf & PAI/jawaban-agama.txt",
    "keyNote": "Seluruh 30 butir soal beserta kunci jawaban cocok 100% dengan berkas PAI/jawaban-agama.txt dan PDF soal, dilengkapi pembahasan materi ajar PAI.",
    "defaultMinutes": 60,
    "instructions": [
      "Nomor 1–25 (Pilihan Ganda): Pilih satu jawaban yang paling tepat.",
      "Nomor 26–28 (PG Kompleks / MCMA): Pilih dua atau lebih jawaban benar.",
      "Nomor 29–30 (Kategori Matriks): Pilih satu kategori untuk setiap baris pernyataan."
    ],
    "questions": [
      {
        "id": "pai-1",
        "number": 1,
        "type": "pg",
        "genre": "Studi Kasus",
        "topic": "Sabar & Kepedulian Sosial",
        "prompt": "Hujan deras selama beberapa hari menyebabkan banjir bandang di sebuah kecamatan. Banyak keluarga kehilangan rumah dan mata pencaharian. Sebagian warga bergotong royong mendirikan dapur umum, sementara di media sosial muncul komentar bahwa korban tertimpa bencana karena kurang beribadah. Jika kamu menjadi koordinator relawan remaja masjid, keputusan paling tepat berdasarkan iman, sabar, dan tanggung jawab sosial adalah ....",
        "options": [
          {
            "key": "A",
            "text": "membiarkan komentar karena setiap orang bebas menafsirkan musibah"
          },
          {
            "key": "B",
            "text": "menghentikan bantuan dan meminta warga hanya beribadah"
          },
          {
            "key": "C",
            "text": "menyalurkan bantuan secara adil, menguatkan korban, tidak menghakimi, serta mengajak warga memperbaiki mitigasi bencana"
          },
          {
            "key": "D",
            "text": "menyatakan musibah pasti hukuman Allah kepada korban"
          },
          {
            "key": "E",
            "text": "membantu hanya warga yang dikenal rajin beribadah"
          }
        ],
        "answer": "C",
        "explanation": "Sikap mukmin menghadapi musibah memadukan empati, keadilan dalam membantu tanpa menghakimi, penguatan mental korban, dan ikhtiar perbaikan mitigasi."
      },
      {
        "id": "pai-2",
        "number": 2,
        "type": "pg",
        "genre": "Analisis Hadis",
        "topic": "Hadis Ujian & Ikhtiar",
        "prompt": "Hadis riwayat Bukhari dan Muslim menjelaskan bahwa keletihan, penyakit, kesedihan, gangguan, bahkan duri yang menusuk seorang muslim dapat menjadi sebab dihapuskannya sebagian dosa. Seorang siswa menyimpulkan bahwa orang sakit tidak perlu berobat karena rasa sakit sudah menjadi penghapus dosa. Penilaian paling tepat terhadap kesimpulan tersebut adalah ....",
        "options": [
          {
            "key": "A",
            "text": "benar, sebab berobat menunjukkan tidak menerima ujian"
          },
          {
            "key": "B",
            "text": "kurang tepat, sebab hadis memberi harapan tentang hikmah ujian, tetapi tidak menghapus kewajiban berikhtiar dan menjaga kesehatan"
          },
          {
            "key": "C",
            "text": "benar, sebab semakin lama sakit pasti semakin tinggi derajatnya"
          },
          {
            "key": "D",
            "text": "kurang tepat, sebab penghapusan dosa hanya berlaku bagi orang yang tidak mengeluh"
          },
          {
            "key": "E",
            "text": "benar, sebab semua penyakit pasti sembuh jika seseorang bersabar"
          }
        ],
        "answer": "B",
        "explanation": "Hadis tersebut menjelaskan hikmah dan penghapusan dosa sebagai hiburan ruhani bagi mukmin, namun Islam tetap memerintahkan berobat sebagai bagian dari ikhtiar menjaga jiwa."
      },
      {
        "id": "pai-3",
        "number": 3,
        "type": "pg",
        "genre": "Analisis Hadis",
        "topic": "Hadis Tirmidzi tentang Ujian",
        "prompt": "Hadis riwayat Tirmidzi menerangkan bahwa besarnya pahala sebanding dengan besarnya ujian dan Allah menguji kaum yang dicintai-Nya. Dalam diskusi, seorang siswa menyatakan bahwa orang yang mengalami ujian berat pasti lebih mulia daripada orang lain. Kesimpulan paling seimbang adalah ....",
        "options": [
          {
            "key": "A",
            "text": "setiap orang yang menderita otomatis lebih mulia tanpa melihat sikapnya"
          },
          {
            "key": "B",
            "text": "ujian berat membuktikan seseorang banyak berdosa"
          },
          {
            "key": "C",
            "text": "kemuliaan hanya diukur dari beratnya musibah"
          },
          {
            "key": "D",
            "text": "ujian dapat menjadi jalan pahala dan peningkatan derajat apabila dihadapi dengan iman, sabar, ridha, dan ikhtiar"
          },
          {
            "key": "E",
            "text": "orang berkecukupan tidak mungkin mendapat pahala besar"
          }
        ],
        "answer": "D",
        "explanation": "Nilai kemuliaan tidak muncul otomatis dari penderitaan, melainkan dari respons iman, kesabaran, keridhaan, dan ikhtiar saat menghadapi ujian tersebut."
      },
      {
        "id": "pai-4",
        "number": 4,
        "type": "pg",
        "genre": "Studi Kasus",
        "topic": "Ikhtiar, Doa & Tawakal",
        "prompt": "Ayah Raka terkena pemutusan hubungan kerja. Raka cemas karena kebutuhan keluarga harus dipenuhi. Ia membantu usaha kecil ibunya, mencari informasi beasiswa, dan tetap berdoa agar diberi jalan keluar. Sikap Raka paling tepat dipahami sebagai ....",
        "options": [
          {
            "key": "A",
            "text": "ikhtiar yang disertai doa dan tawakal"
          },
          {
            "key": "B",
            "text": "pasrah karena tidak memikirkan masa depan"
          },
          {
            "key": "C",
            "text": "penolakan terhadap takdir"
          },
          {
            "key": "D",
            "text": "tindakan sia-sia karena rezeki telah ditentukan"
          },
          {
            "key": "E",
            "text": "ketidaksabaran karena mencari bantuan"
          }
        ],
        "answer": "A",
        "explanation": "Raka melakukan usaha nyata (membantu usaha ibu dan mencari beasiswa) sekaligus berdoa kepada Allah—itulah kombinasi ikhtiar, doa, dan tawakal."
      },
      {
        "id": "pai-5",
        "number": 5,
        "type": "pg",
        "genre": "Studi Kasus",
        "topic": "Konsep Tawakal",
        "prompt": "Saat gempa terjadi, seseorang menolak evakuasi dengan alasan semua sudah ditakdirkan. Orang lain mengikuti arahan petugas, mengamankan keluarga, berdoa, dan menerima hasil dengan lapang dada. Analisis yang tepat adalah ....",
        "options": [
          {
            "key": "A",
            "text": "keduanya sama-sama tawakal karena menerima kemungkinan"
          },
          {
            "key": "B",
            "text": "orang pertama lebih beriman karena tidak berusaha mengubah takdir"
          },
          {
            "key": "C",
            "text": "orang kedua tidak percaya takdir karena mengikuti evakuasi"
          },
          {
            "key": "D",
            "text": "orang pertama sabar, sedangkan orang kedua ragu"
          },
          {
            "key": "E",
            "text": "orang kedua lebih mencerminkan tawakal karena menggabungkan ikhtiar dan penyerahan diri kepada Allah"
          }
        ],
        "answer": "E",
        "explanation": "Tawakal dalam Islam bukan pasrah tanpa usaha (fatalisme), melainkan berusaha menyelamatkan diri sesuai prosedur lalu berserah diri kepada Allah."
      },
      {
        "id": "pai-6",
        "number": 6,
        "type": "pg",
        "genre": "Studi Kasus",
        "topic": "Akhlak Sosial & Empati",
        "prompt": "Seorang teman kehilangan anggota keluarga akibat kecelakaan. Beberapa siswa ingin mengunggah foto keluarga dan kisah dukanya agar banyak orang memberi perhatian. Sebagai pengurus kelas, tindakan yang paling sesuai dengan akhlak Islam adalah ....",
        "options": [
          {
            "key": "A",
            "text": "mengunggah semua informasi agar bantuan cepat terkumpul"
          },
          {
            "key": "B",
            "text": "meminta izin keluarga, menawarkan bantuan secara santun, dan menjaga privasi"
          },
          {
            "key": "C",
            "text": "meminta teman tidak bersedih karena semua manusia akan meninggal"
          },
          {
            "key": "D",
            "text": "menjadikan peristiwa sebagai bahan diskusi tanpa memikirkan perasaan keluarga"
          },
          {
            "key": "E",
            "text": "menghindari keluarga agar tidak ikut sedih"
          }
        ],
        "answer": "B",
        "explanation": "Takziah dan membantu saudara yang tertimpa musibah harus menjaga kehormatan, adab, izin, serta privasi keluarga yang sedang berduka."
      },
      {
        "id": "pai-7",
        "number": 7,
        "type": "pg",
        "genre": "Konsep Ajaran",
        "topic": "Hubungan Ikhtiar, Doa & Tawakal",
        "prompt": "Seorang pasien menjalani pengobatan, mematuhi saran dokter, memperbanyak doa, dan berprasangka baik kepada Allah. Ia memahami hasil pengobatan tidak sepenuhnya berada dalam kendalinya. Hubungan ikhtiar, doa, dan tawakal adalah ....",
        "options": [
          {
            "key": "A",
            "text": "doa menggantikan pengobatan"
          },
          {
            "key": "B",
            "text": "tawakal berarti memastikan hasil sesuai keinginan"
          },
          {
            "key": "C",
            "text": "ikhtiar sebagai usaha, doa sebagai permohonan, dan tawakal sebagai penyerahan hasil kepada Allah"
          },
          {
            "key": "D",
            "text": "pengobatan menunjukkan kurang yakin kepada Allah"
          },
          {
            "key": "E",
            "text": "doa hanya dilakukan setelah usaha gagal"
          }
        ],
        "answer": "C",
        "explanation": "Ketiganya berurutan dan saling melengkapi: ikhtiar berupa usaha maksimal, doa berupa permohonan pertolongan, dan tawakal berupa penyerahan hasil akhir kepada Allah."
      },
      {
        "id": "pai-8",
        "number": 8,
        "type": "pg",
        "genre": "Studi Kasus",
        "topic": "Hikmah Musibah & Introspeksi",
        "prompt": "Setelah bencana, warga menyadari saluran air tidak terawat dan sampah sering dibuang sembarangan. Mereka memperbaiki lingkungan, membuat sistem peringatan dini, dan tetap berdoa. Hikmah ujian yang tampak adalah ....",
        "options": [
          {
            "key": "A",
            "text": "menyalahkan kelompok tertentu"
          },
          {
            "key": "B",
            "text": "meyakini manusia tidak bertanggung jawab terhadap lingkungan"
          },
          {
            "key": "C",
            "text": "menunggu musibah berikutnya untuk berubah"
          },
          {
            "key": "D",
            "text": "menjadikan musibah sebagai introspeksi dan dorongan memperbaiki perilaku serta pencegahan"
          },
          {
            "key": "E",
            "text": "menghindari pembahasan penyebab bencana"
          }
        ],
        "answer": "D",
        "explanation": "Musibah menjadi sarana muhasabah (introspeksi) untuk memperbaiki kelalaian manusia terhadap amanah lingkungan sekaligus memperkuat ikhtiar mitigasi."
      },
      {
        "id": "pai-9",
        "number": 9,
        "type": "pg",
        "genre": "Studi Kasus",
        "topic": "Keseimbangan Ibadah & Ikhtiar",
        "prompt": "Nadia sakit menjelang ujian akhir. Ia berdoa, berkonsultasi dengan tenaga kesehatan, mengikuti pengobatan, dan mengatur waktu belajar sesuai kemampuan. Temannya menyarankan berhenti berobat dan hanya beribadah. Tanggapan paling tepat adalah ....",
        "options": [
          {
            "key": "A",
            "text": "menggabungkan ibadah dengan ikhtiar pengobatan dan belajar sesuai kondisi kesehatan"
          },
          {
            "key": "B",
            "text": "mengabaikan tenaga kesehatan"
          },
          {
            "key": "C",
            "text": "tidak perlu belajar karena sakit pasti mendapat nilai baik"
          },
          {
            "key": "D",
            "text": "memaksakan diri agar dianggap sabar"
          },
          {
            "key": "E",
            "text": "tidak boleh berdoa ketika berobat"
          }
        ],
        "answer": "A",
        "explanation": "Islam menyeimbangkan dimensi spiritual (ibadah dan doa) dengan ikhtiar medis serta persiapan akademik secara proporsional."
      },
      {
        "id": "pai-10",
        "number": 10,
        "type": "pg",
        "genre": "Studi Kasus",
        "topic": "Makna Ridha",
        "prompt": "Setelah gagal seleksi perguruan tinggi, Fajar menerima hasil, meminta masukan, memperbaiki strategi belajar, dan mencoba jalur lain. Makna ridha dalam perilakunya adalah ....",
        "options": [
          {
            "key": "A",
            "text": "menganggap kegagalan alasan berhenti mencoba"
          },
          {
            "key": "B",
            "text": "menerima ketentuan Allah dengan lapang dada sambil memperbaiki usaha"
          },
          {
            "key": "C",
            "text": "menyembunyikan kekecewaan karena orang beriman tidak boleh sedih"
          },
          {
            "key": "D",
            "text": "menyalahkan panitia tanpa bukti"
          },
          {
            "key": "E",
            "text": "berhenti membuat rencana masa depan"
          }
        ],
        "answer": "B",
        "explanation": "Ridha berarti menerima ketetapan Allah tanpa mengeluh atau putus asa, sekaligus tetap produktif mengevaluasi dan memperbaiki langkah berikutnya."
      },
      {
        "id": "pai-11",
        "number": 11,
        "type": "pg",
        "genre": "Konsep Ajaran",
        "topic": "Hakikat Iman",
        "prompt": "Guru meminta siswa menjelaskan mengapa iman tidak cukup hanya diucapkan. Jawaban yang sesuai dengan pengertian iman adalah ....",
        "options": [
          {
            "key": "A",
            "text": "pengakuan lisan saja"
          },
          {
            "key": "B",
            "text": "pengetahuan sejarah agama saja"
          },
          {
            "key": "C",
            "text": "keyakinan dalam hati, diikrarkan dengan lisan, dan dibuktikan melalui amal"
          },
          {
            "key": "D",
            "text": "diukur dari simbol keagamaan"
          },
          {
            "key": "E",
            "text": "tidak berhubungan dengan perilaku sosial"
          }
        ],
        "answer": "C",
        "explanation": "Menurut definisi syariat, iman mencakup tiga unsur utuh: tashdiq bil qalbi (pembenaran hati), iqrar bil lisan (ikrar lisan), dan amal bil arkan (pembuktian perbuatan)."
      },
      {
        "id": "pai-12",
        "number": 12,
        "type": "pg",
        "genre": "Studi Kasus",
        "topic": "Iman kepada Qada & Qadar",
        "prompt": "Dimas gagal memperoleh nilai yang diharapkan meskipun telah belajar. Ia mengevaluasi metode, meminta bimbingan guru, dan menyusun jadwal baru. Ia tidak menyalahkan takdir dan tidak menganggap hasil sepenuhnya dalam kendalinya. Ini menunjukkan iman kepada qada dan qadar karena ....",
        "options": [
          {
            "key": "A",
            "text": "manusia menentukan semua hasil tanpa ketentuan Allah"
          },
          {
            "key": "B",
            "text": "takdir membuat usaha tidak berguna"
          },
          {
            "key": "C",
            "text": "hasil yang tidak sesuai harapan berarti Allah tidak menyukai seseorang"
          },
          {
            "key": "D",
            "text": "manusia wajib berusaha dan bertanggung jawab, sedangkan hasil akhir diterima sebagai ketentuan Allah"
          },
          {
            "key": "E",
            "text": "iman kepada takdir melarang evaluasi diri"
          }
        ],
        "answer": "D",
        "explanation": "Beriman kepada qada dan qadar menuntut manusia bertanggung jawab atas ikhtiarnya serta berlapang dada terhadap ketentuan Allah atas hasil akhirnya."
      },
      {
        "id": "pai-13",
        "number": 13,
        "type": "pg",
        "genre": "Studi Kasus",
        "topic": "Islam & Akhlak Sosial",
        "prompt": "Di sekolah, seorang siswa rajin mengikuti kegiatan keagamaan, tetapi masih merundung teman yang berbeda kemampuan. Jika Islam dipahami sebagai ketundukan dan ketaatan kepada Allah, evaluasi paling tepat adalah ....",
        "options": [
          {
            "key": "A",
            "text": "ketaatan harus tercermin dalam akhlak; perundungan bertentangan dengan nilai Islam"
          },
          {
            "key": "B",
            "text": "perundungan tidak berkaitan dengan agama"
          },
          {
            "key": "C",
            "text": "kegiatan keagamaan cukup membuktikan kualitas Islam"
          },
          {
            "key": "D",
            "text": "perundungan dibenarkan kepada teman yang lemah"
          },
          {
            "key": "E",
            "text": "Islam hanya mengatur hubungan manusia dengan Allah"
          }
        ],
        "answer": "A",
        "explanation": "Ketundukan kepada Allah (Islam) mencakup ibadah ritual sekaligus muamalah dan akhlak terhadap sesama; perundungan menyalahi prinsip rahmat dan adab Islam."
      },
      {
        "id": "pai-14",
        "number": 14,
        "type": "pg",
        "genre": "Konsep Ajaran",
        "topic": "Rukun Islam",
        "prompt": "Siswa membuat presentasi rukun Islam dan memasukkan iman kepada malaikat, salat, puasa, zakat, dan haji. Guru meminta perbaikan. Perbaikan yang benar adalah ....",
        "options": [
          {
            "key": "A",
            "text": "mengganti salat dengan iman kepada kitab"
          },
          {
            "key": "B",
            "text": "mengganti iman kepada malaikat dengan dua kalimat syahadat"
          },
          {
            "key": "C",
            "text": "menghapus zakat"
          },
          {
            "key": "D",
            "text": "mengganti puasa dengan iman kepada hari akhir"
          },
          {
            "key": "E",
            "text": "mengganti iman kepada malaikat dengan puasa Ramadan dan mencantumkan syahadat"
          }
        ],
        "answer": "B",
        "explanation": "Rukun Islam ada lima: dua kalimat syahadat, salat, zakat, puasa Ramadan, dan haji. Iman kepada malaikat termasuk rukun iman, sehingga harus diganti dengan dua kalimat syahadat."
      },
      {
        "id": "pai-15",
        "number": 15,
        "type": "pg",
        "genre": "Analisis Hadis",
        "topic": "Konsep Ihsan (Hadis Jibril)",
        "prompt": "Dalam hadis Jibril, ihsan adalah beribadah seakan-akan melihat Allah; jika tidak, yakin bahwa Allah melihat kita. Siswa menerapkan prinsip itu dengan tetap jujur saat mengerjakan tugas meskipun tidak diawasi. Analisis tepat adalah ....",
        "options": [
          {
            "key": "A",
            "text": "jujur karena takut dihukum sekolah"
          },
          {
            "key": "B",
            "text": "menunjukkan ihsan melalui kesadaran bahwa Allah selalu mengawasi"
          },
          {
            "key": "C",
            "text": "menunjukkan iman hanya jika mendapat nilai tinggi"
          },
          {
            "key": "D",
            "text": "berbuat baik untuk pujian"
          },
          {
            "key": "E",
            "text": "tidak membutuhkan aturan sekolah"
          }
        ],
        "answer": "B",
        "explanation": "Kesadaran muraqabah (merasa diawasi Allah setiap saat) merupakan inti ihsan yang melahirkan kejujuran tanpa bergantung pada pengawasan manusia."
      },
      {
        "id": "pai-16",
        "number": 16,
        "type": "pg",
        "genre": "Studi Kasus",
        "topic": "Integrasi Iman, Islam & Ihsan",
        "prompt": "Siswa menyumbangkan uang saku, membagikan makanan, dan membersihkan rumah warga terdampak banjir. Mereka yakin Allah memerintahkan kepedulian, menjalankan ajaran agama, dan tidak mencari pujian. Peristiwa tersebut menunjukkan ....",
        "options": [
          {
            "key": "A",
            "text": "iman saja karena niat tidak perlu diwujudkan"
          },
          {
            "key": "B",
            "text": "Islam saja karena kegiatan sosial tidak berkaitan dengan ihsan"
          },
          {
            "key": "C",
            "text": "integrasi iman, Islam, dan ihsan dalam keyakinan, ketaatan, dan kualitas amal"
          },
          {
            "key": "D",
            "text": "ihsan tidak relevan dalam kerja kelompok"
          },
          {
            "key": "E",
            "text": "amal baik bernilai jika diumumkan"
          }
        ],
        "answer": "C",
        "explanation": "Keyakinan atas perintah Allah (Iman), aksi nyata ketaatan membantu sesama (Islam), dan ketulusan tanpa mencari pujian (Ihsan) berjalan terpadu."
      },
      {
        "id": "pai-17",
        "number": 17,
        "type": "pg",
        "genre": "Studi Kasus",
        "topic": "Amanah & Muraqabah",
        "prompt": "Arman menemukan dompet berisi uang dan kartu identitas di halaman sekolah. Ia menyerahkannya kepada petugas, tetapi temannya menyarankan uang dibagi karena pemilik belum tahu. Alasan terkuat menolak saran tersebut adalah ....",
        "options": [
          {
            "key": "A",
            "text": "barang temuan boleh dimiliki tanpa saksi"
          },
          {
            "key": "B",
            "text": "kejujuran hanya perlu jika pemilik dikenal"
          },
          {
            "key": "C",
            "text": "uang sedikit boleh diambil"
          },
          {
            "key": "D",
            "text": "amanah adalah kewajiban dan bagian dari kesadaran bahwa Allah mengetahui tindakan manusia"
          },
          {
            "key": "E",
            "text": "dompet disimpan sampai ada hadiah"
          }
        ],
        "answer": "D",
        "explanation": "Menjaga amanah dan mengembalikan barang temuan mencerminkan integritas seorang mukmin yang menyadari pengawasan Allah."
      },
      {
        "id": "pai-18",
        "number": 18,
        "type": "pg",
        "genre": "Konsep Ajaran",
        "topic": "Relasi Iman, Islam & Ihsan",
        "prompt": "Seorang siswa menyatakan iman, Islam, dan ihsan berdiri sendiri; cukup memiliki keyakinan tanpa ibadah dan akhlak. Tanggapan paling tepat adalah ....",
        "options": [
          {
            "key": "A",
            "text": "ketiganya saling melengkapi: iman dasar keyakinan, Islam wujud ketundukan dan amal, ihsan kualitas terbaik dalam pengamalan"
          },
          {
            "key": "B",
            "text": "benar karena iman tidak perlu dibuktikan"
          },
          {
            "key": "C",
            "text": "ihsan menggantikan seluruh kewajiban Islam"
          },
          {
            "key": "D",
            "text": "Islam hanya aturan sosial"
          },
          {
            "key": "E",
            "text": "ketiganya hanya diperlukan saat musibah"
          }
        ],
        "answer": "A",
        "explanation": "Dalam ajaran Islam (Hadis Jibril), Iman, Islam, dan Ihsan merupakan satu kesatuan utuh agama yang tidak bisa dipisahkan."
      },
      {
        "id": "pai-19",
        "number": 19,
        "type": "pg",
        "genre": "Studi Kasus",
        "topic": "Etika Bermedia Sosial & Ihsan",
        "prompt": "Pesan berantai menyebut suatu kelompok tertimpa musibah karena tidak taat beragama. Pesan tidak memiliki sumber jelas dan berpotensi memicu kebencian. Penerapan ihsan di media sosial adalah ....",
        "options": [
          {
            "key": "A",
            "text": "meneruskan pesan agar waspada"
          },
          {
            "key": "B",
            "text": "menulis komentar keras"
          },
          {
            "key": "C",
            "text": "memeriksa kebenaran, tidak menyebarkan tuduhan, dan mengingatkan dengan santun"
          },
          {
            "key": "D",
            "text": "menyimpan lalu meneruskan ke grup lain"
          },
          {
            "key": "E",
            "text": "membuat berita tandingan tanpa bukti"
          }
        ],
        "answer": "C",
        "explanation": "Prinsip tabayyun (verifikasi) dan menjaga lisan/tulisan secara santun adalah wujud ihsan dalam bermedia sosial."
      },
      {
        "id": "pai-20",
        "number": 20,
        "type": "pg",
        "genre": "Studi Kasus",
        "topic": "Kejujuran & Muraqabah",
        "prompt": "Saat pengawas ujian keluar kelas, beberapa siswa mengajak Sinta membuka catatan. Sinta menolak karena yakin Allah mengetahui perbuatannya. Landasan utama tindakan Sinta adalah ....",
        "options": [
          {
            "key": "A",
            "text": "takut kepada teman"
          },
          {
            "key": "B",
            "text": "kesadaran ihsan atau muraqabah bahwa Allah melihat setiap perbuatan"
          },
          {
            "key": "C",
            "text": "ingin dipuji guru"
          },
          {
            "key": "D",
            "text": "hasil ujian tidak penting"
          },
          {
            "key": "E",
            "text": "semua siswa pasti menyontek"
          }
        ],
        "answer": "B",
        "explanation": "Sinta menahan diri dari kecurangan meski tidak ada pengawas karena kesadaran muraqabah—inti dari ihsan."
      },
      {
        "id": "pai-21",
        "number": 21,
        "type": "pg",
        "genre": "Tafsir Ayat",
        "topic": "QS. Al-Baqarah 155–156",
        "prompt": "Bencana banjir melanda sebuah desa sehingga sejumlah warga kehilangan tempat tinggal dan mata pencaharian. Sebagian warga mulai putus asa, sedangkan warga lainnya berusaha menerima keadaan dengan sabar, tetap berdoa, dan bekerja sama membantu korban. Mereka juga melakukan berbagai upaya untuk memperbaiki kondisi lingkungan agar bencana serupa dapat diminimalkan.\n\nBerdasarkan kandungan QS. Al-Baqarah ayat 155–156, sikap yang paling tepat dalam menghadapi peristiwa tersebut adalah ....",
        "options": [
          {
            "key": "A",
            "text": "Menganggap musibah sebagai hukuman Allah sehingga tidak perlu melakukan upaya perbaikan."
          },
          {
            "key": "B",
            "text": "Menerima musibah dengan sabar, berikhtiar mengatasi dampaknya, dan bertawakal kepada Allah Swt."
          },
          {
            "key": "C",
            "text": "Menyalahkan keadaan dan orang lain karena musibah telah merugikan kehidupan masyarakat."
          },
          {
            "key": "D",
            "text": "Menghindari semua kegiatan sosial agar tidak ikut mengalami kesulitan."
          },
          {
            "key": "E",
            "text": "Menunggu bantuan datang tanpa melakukan usaha apa pun."
          }
        ],
        "answer": "B",
        "explanation": "QS. Al-Baqarah: 155–156 memberi kabar gembira bagi orang-orang yang sabar ketika ditimpa musibah, yang tetap berikhtiar dan berserah diri kepada Allah."
      },
      {
        "id": "pai-22",
        "number": 22,
        "type": "pg",
        "genre": "Tafsir Ayat",
        "topic": "Kalimat Istirja (QS. Al-Baqarah: 156)",
        "prompt": "Ketika ayahnya meninggal dunia, seorang siswa merasa sangat kehilangan. Namun, ia berusaha mengendalikan kesedihannya, tetap menjalankan kewajiban agama, dan membantu ibunya memenuhi kebutuhan keluarga. Ia menyadari bahwa setiap manusia berasal dari Allah Swt. dan pada akhirnya akan kembali kepada-Nya.\n\nPerilaku siswa tersebut menunjukkan pemahaman yang tepat terhadap kalimat Inna lillahi wa inna ilaihi raji'un, yaitu ....",
        "options": [
          {
            "key": "A",
            "text": "Manusia tidak perlu bersedih ketika kehilangan sesuatu karena semua sudah menjadi takdir."
          },
          {
            "key": "B",
            "text": "Setiap musibah harus diterima tanpa melakukan usaha untuk memperbaiki keadaan."
          },
          {
            "key": "C",
            "text": "Segala sesuatu merupakan milik Allah Swt., sehingga manusia harus bersabar dan menyadari bahwa kehidupan akan kembali kepada-Nya."
          },
          {
            "key": "D",
            "text": "Kehilangan merupakan tanda bahwa Allah Swt. tidak lagi memberikan kasih sayang kepada manusia."
          },
          {
            "key": "E",
            "text": "Musibah hanya dialami oleh orang-orang yang kurang bersyukur."
          }
        ],
        "answer": "C",
        "explanation": "Kalimat istirja menegaskan kepemilikan mutlak Allah atas segala sesuatu dan kepastian kembali kepada-Nya, sehingga melahirkan kesabaran serta ketegaran."
      },
      {
        "id": "pai-23",
        "number": 23,
        "type": "pg",
        "genre": "Studi Kasus",
        "topic": "Hikmah Ujian & Kegagalan",
        "prompt": "Seorang pengusaha muda mengalami kegagalan dalam menjalankan usahanya. Ia kemudian mengevaluasi penyebab kegagalan, memperbaiki strategi, meningkatkan keterampilan, dan mencoba kembali dengan tetap berdoa kepada Allah Swt. Ia tidak menjadikan kegagalan sebagai alasan untuk menyerah, tetapi sebagai pengalaman untuk menjadi lebih baik.\n\nBerdasarkan materi sabar dalam menghadapi musibah dan ujian, hikmah yang dapat diambil dari sikap pengusaha tersebut adalah ....",
        "options": [
          {
            "key": "A",
            "text": "Kegagalan membuktikan bahwa seseorang tidak memiliki kemampuan untuk berhasil."
          },
          {
            "key": "B",
            "text": "Setiap kegagalan harus dihindari dengan tidak mencoba hal-hal baru."
          },
          {
            "key": "C",
            "text": "Kesabaran berarti menerima keadaan tanpa perlu melakukan perubahan."
          },
          {
            "key": "D",
            "text": "Ujian dapat menjadi sarana meningkatkan kedewasaan, memperkuat keimanan, dan mendorong seseorang untuk terus berusaha."
          },
          {
            "key": "E",
            "text": "Keberhasilan hanya ditentukan oleh doa tanpa disertai usaha."
          }
        ],
        "answer": "D",
        "explanation": "Ujian melatih ketangguhan mental, memperdalam iman, dan menjadi pemicu evaluasi serta perbaikan usaha."
      },
      {
        "id": "pai-24",
        "number": 24,
        "type": "pg",
        "genre": "Studi Kasus",
        "topic": "Integrasi Iman, Islam & Ihsan",
        "prompt": "Dalam kehidupan sekolah, seorang siswa selalu berusaha menjaga keyakinannya kepada Allah Swt., melaksanakan salat tepat waktu, bersikap jujur saat ujian, serta mengerjakan tugas dengan sungguh-sungguh meskipun tidak diawasi oleh guru. Ia meyakini bahwa setiap perbuatannya diketahui oleh Allah Swt.\n\nJika dikaitkan dengan materi iman, Islam, dan ihsan, perilaku siswa tersebut menunjukkan ....",
        "options": [
          {
            "key": "A",
            "text": "Iman hanya diwujudkan melalui keyakinan dalam hati tanpa tindakan nyata."
          },
          {
            "key": "B",
            "text": "Islam cukup dilaksanakan melalui kegiatan ibadah ritual saja."
          },
          {
            "key": "C",
            "text": "Ihsan merupakan perilaku baik yang hanya dilakukan ketika mendapat pujian."
          },
          {
            "key": "D",
            "text": "Iman, Islam, dan ihsan merupakan tiga hal yang tidak memiliki hubungan dalam kehidupan manusia."
          },
          {
            "key": "E",
            "text": "Keterpaduan keyakinan, pelaksanaan ajaran agama, dan kesadaran berbuat terbaik karena merasa diawasi Allah Swt."
          }
        ],
        "answer": "E",
        "explanation": "Menjaga keyakinan (Iman), salat tepat waktu (Islam), dan jujur/sungguh-sungguh karena merasa diawasi Allah (Ihsan) memperlihatkan keterpaduan ketiganya."
      },
      {
        "id": "pai-25",
        "number": 25,
        "type": "pg",
        "genre": "Studi Kasus",
        "topic": "Karakter Mukmin Terpadu",
        "prompt": "Di sebuah lingkungan masyarakat, terdapat seorang pemuda yang aktif dalam kegiatan keagamaan dan sosial. Ia rajin beribadah, menghormati orang tua, membantu tetangga yang mengalami kesulitan, menjaga kejujuran dalam bekerja, serta tidak membeda-bedakan orang berdasarkan status sosial. Ia melakukan semua itu bukan untuk mendapatkan pujian, melainkan sebagai bentuk pengabdian kepada Allah Swt.\n\nBerdasarkan konsep iman, Islam, dan ihsan, karakter yang paling tepat menggambarkan perilaku pemuda tersebut adalah ....",
        "options": [
          {
            "key": "A",
            "text": "Pribadi yang hanya mengutamakan hubungan dengan Allah tanpa memperhatikan sesama manusia."
          },
          {
            "key": "B",
            "text": "Pribadi yang beribadah untuk memperoleh penghargaan dari masyarakat."
          },
          {
            "key": "C",
            "text": "Pribadi yang mengintegrasikan keimanan, ketaatan beragama, dan akhlak mulia dalam kehidupan sehari-hari."
          },
          {
            "key": "D",
            "text": "Pribadi yang menganggap keberhasilan dunia lebih penting daripada tanggung jawab agama."
          },
          {
            "key": "E",
            "text": "Pribadi yang membatasi kebaikan hanya kepada orang-orang yang memiliki hubungan dekat dengannya."
          }
        ],
        "answer": "C",
        "explanation": "Perpaduan ibadah, bakti kepada orang tua, keadilan sosial, kejujuran, dan keikhlasan menunjukkan integrasi iman, ketaatan beragama, dan akhlak mulia."
      },
      {
        "id": "pai-26",
        "number": 26,
        "type": "pgk",
        "genre": "MCMA",
        "topic": "Tanggap Bencana & Tawakal",
        "prompt": "Setelah tanah longsor, warga menghadapi kerusakan rumah dan akses jalan terputus. Remaja menggalang bantuan, membantu evakuasi sesuai arahan petugas, dan menjaga kesehatan. Tindakan yang tepat berdasarkan sabar, ikhtiar, tawakal, dan kepedulian adalah ....",
        "options": [
          {
            "key": "A",
            "text": "Mengikuti prosedur keselamatan dan membantu evakuasi sesuai kemampuan."
          },
          {
            "key": "B",
            "text": "Menganggap pencegahan tidak diperlukan karena bencana adalah takdir."
          },
          {
            "key": "C",
            "text": "Menguatkan korban, berdoa, dan tetap berusaha memulihkan keadaan."
          },
          {
            "key": "D",
            "text": "Menyalahkan korban karena kurang beribadah."
          },
          {
            "key": "E",
            "text": "Menyalurkan bantuan secara adil dengan memperhatikan kelompok rentan."
          }
        ],
        "answer": [
          "A",
          "C",
          "E"
        ],
        "explanation": "Tindakan yang benar memadukan ikhtiar keselamatan (A), sabar-doa-pemulihan (C), dan kepedulian sosial yang adil (E). Pilihan B fatalistis dan D menghakimi korban."
      },
      {
        "id": "pai-27",
        "number": 27,
        "type": "pgk",
        "genre": "MCMA",
        "topic": "Hadis Ujian (Bukhari-Muslim & Tirmidzi)",
        "prompt": "Dalam pembelajaran hadis tentang ujian, pernyataan yang sesuai dengan hadis Bukhari-Muslim dan Tirmidzi adalah ....",
        "options": [
          {
            "key": "A",
            "text": "Kesulitan seorang muslim dapat menjadi sebab dihapuskannya sebagian dosa."
          },
          {
            "key": "B",
            "text": "Setiap musibah pasti bukti Allah membenci korbannya."
          },
          {
            "key": "C",
            "text": "Ujian dapat menjadi jalan pahala apabila dihadapi dengan iman dan sikap benar."
          },
          {
            "key": "D",
            "text": "Besarnya ujian berkaitan dengan besarnya pahala sehingga muslim didorong sabar dan ridha."
          },
          {
            "key": "E",
            "text": "Orang yang diuji tidak perlu berusaha karena semua telah ditentukan."
          }
        ],
        "answer": [
          "A",
          "C",
          "D"
        ],
        "explanation": "Hadis Bukhari-Muslim menegaskan penghapusan dosa akibat kesulitan (A), sedangkan hadis Tirmidzi menegaskan kaitan besarnya ujian dengan pahala dan cinta Allah bila disikapi dengan iman, sabar, dan ridha (C, D)."
      },
      {
        "id": "pai-28",
        "number": 28,
        "type": "pgk",
        "genre": "MCMA",
        "topic": "Integrasi Iman, Islam & Ihsan",
        "prompt": "OSIS mengadakan pelayanan masyarakat agar tidak sekadar menjadi acara seremonial. Tindakan yang menunjukkan integrasi iman, Islam, dan ihsan adalah ....",
        "options": [
          {
            "key": "A",
            "text": "Menyadari membantu sesama merupakan tanggung jawab sebagai hamba Allah."
          },
          {
            "key": "B",
            "text": "Menjalankan ibadah dan kewajiban dengan tertib selama kegiatan."
          },
          {
            "key": "C",
            "text": "Memilih penerima bantuan hanya berdasarkan kedekatan dengan panitia."
          },
          {
            "key": "D",
            "text": "Melayani penerima bantuan dengan hormat, tulus, dan tidak merendahkan martabatnya."
          },
          {
            "key": "E",
            "text": "Menyebarkan data pribadi penerima bantuan agar acara terlihat transparan."
          }
        ],
        "answer": [
          "A",
          "B",
          "D"
        ],
        "explanation": "A mencerminkan kesadaran Iman, B menjaga ketaatan Islam selama beraktivitas, dan D mewujudkan kualitas terbaik serta adab Ihsan dalam melayani sesama."
      },
      {
        "id": "pai-29",
        "number": 29,
        "type": "kategori",
        "genre": "Matriks",
        "topic": "Dimensi Iman, Islam, atau Ihsan",
        "prompt": "Panitia kelas mengevaluasi kebiasaan peserta didik. Tentukan dimensi utama setiap perilaku: Iman, Islam, atau Ihsan.",
        "columns": [
          "Islam",
          "Ihsan",
          "Iman"
        ],
        "rows": [
          {
            "id": "r1",
            "text": "Yakin bahwa Allah mengetahui seluruh perbuatan manusia, yang tampak maupun tersembunyi.",
            "answer": "Iman"
          },
          {
            "id": "r2",
            "text": "Melaksanakan salat lima waktu sebagai bentuk ketaatan kepada Allah.",
            "answer": "Islam"
          },
          {
            "id": "r3",
            "text": "Tetap jujur mengerjakan tugas meskipun tidak ada guru yang mengawasi.",
            "answer": "Ihsan"
          }
        ],
        "explanation": "Keyakinan hati termasuk dimensi Iman; pelaksanaan ibadah fardu seperti salat lima waktu adalah dimensi Islam; jujur saat tidak diawasi karena merasa diawasi Allah (muraqabah) merupakan dimensi Ihsan."
      },
      {
        "id": "pai-30",
        "number": 30,
        "type": "kategori",
        "genre": "Matriks",
        "topic": "Respons Menghadapi Musibah",
        "prompt": "Klasifikasikan respons menghadapi musibah ke kategori Sabar/Ridha, Ikhtiar, atau Doa.",
        "columns": [
          "Sabar / Ridha",
          "Ikhtiar",
          "Doa"
        ],
        "rows": [
          {
            "id": "r1",
            "text": "Memeriksakan diri dan mengikuti pengobatan yang dianjurkan ketika sakit.",
            "answer": "Ikhtiar"
          },
          {
            "id": "r2",
            "text": "Menerima hasil yang belum sesuai harapan dengan lapang dada dan tidak berputus asa.",
            "answer": "Sabar / Ridha"
          },
          {
            "id": "r3",
            "text": "Memohon pertolongan Allah dan menyerahkan hasil setelah melakukan usaha terbaik.",
            "answer": "Doa"
          }
        ],
        "explanation": "Berobat adalah wujud ikhtiar nyata; menerima hasil dengan lapang dada tanpa putus asa adalah sabar/ridha; memohon pertolongan Allah dan berserah diri adalah doa/tawakal."
      }
    ],
    "grade": "12"
  },
  "bindo": {
    "id": "bindo",
    "title": "Bahasa Indonesia — Kelas XII",
    "subtitle": "PSAS Gasal 2026/2027",
    "sourceLabel": "Sumber: BINDO/PSAS GASAL 2026_2027-BAHASA INDONESIA-KELAS XII.pdf & BINDO/jawaban-bindo.txt",
    "keyNote": "Seluruh 20 butir soal beserta kunci jawaban diambil langsung dari berkas PDF soal dan jawaban-bindo.txt, dilengkapi pembahasan kaidah kebahasaan & literasi teks.",
    "defaultMinutes": 45,
    "instructions": [
      "Pilihan Ganda (10 butir): Pilih satu jawaban yang paling tepat.",
      "PG Kompleks / Centang (5 butir): Pilih dua atau lebih pernyataan/kalimat yang benar.",
      "Matriks Kategori / Benar-Salah (5 butir): Tentukan kolom yang sesuai (Benar/Salah, Tepat/Tidak tepat, atau Sesuai/Tidak Sesuai) pada setiap baris pernyataan."
    ],
    "questions": [
      {
        "id": "bindo-1",
        "number": 1,
        "type": "pg",
        "topic": "Teks Biografi & Pesan Moral",
        "genre": "Biografi",
        "passage": "Pak Kasur, atau Soerjono, lahir di Purbalingga, Jawa Tengah, pada 26 Juli 1912. Nama panggilannya, \"Pak Kasur\", berasal dari sebutan \"Kak Soer\" ketika ia aktif di gerakan kepanduan. Kariernya dimulai sebagai guru di HIS Ardjoena School, Bantul, Yogyakarta, dan kemudian melanjutkan pendidikan di HIK Bandung. Setelah Indonesia merdeka, Pak Kasur menjadi pembawa acara anak-anak di RRI Jakarta, dan kemudian di TVRI melalui program Taman Indria, yang dibawakan bersama istrinya, Bu Kasur (Sandiah).\n\nSebagai pencipta lagu, Pak Kasur telah menulis lebih dari 150–200 lagu anak-anak yang mendidik dan terkenal, seperti \"Bangun Tidur\", \"Naik Delman\", \"Kebunku\", \"Dua Mataku\", \"Balonku\", dan \"Potong Bebek Angsa\". Bersama istrinya, ia mendirikan Taman Kanak-Kanak Mini, Taman Indria, dan berbagai lembaga pendidikan lain di bawah Yayasan Setia Balita.\n\nDengan pendekatannya yang ceria dan kreatif, Pak Kasur berhasil meninggalkan kesan mendalam di hati anak-anak. Ia dianggap pelopor pendidikan prasekolah di Indonesia dan mewariskan lagu-lagu anak yang tetap dikenang hingga sekarang.",
        "prompt": "Berdasarkan kutipan biografi tersebut, pesan moral yang paling sesuai untuk membentuk karakter siswa adalah ....",
        "options": [
          {
            "key": "A",
            "text": "mengandalkan bakat dan ilmu agar dapat menjadi pendidik andal"
          },
          {
            "key": "B",
            "text": "mengikuti jejak orang lain sebagai inspirasi agar terkenal"
          },
          {
            "key": "C",
            "text": "dedikasi di bidang pendidikan anak merupakan cita-cita yang mulia"
          },
          {
            "key": "D",
            "text": "menghasilkan karya sebanyak mungkin agar terus dikenang dan bermanfaat"
          },
          {
            "key": "E",
            "text": "semangat untuk mengenyam pendidikan dan kreatif dalam menciptakan karya"
          }
        ],
        "answer": "E",
        "explanation": "Biografi tersebut menonjolkan ketekunan Pak Kasur menempuh pendidikan (HIS hingga HIK Bandung) sekaligus kreativitasnya dalam menciptakan 150–200 lagu anak dan lembaga pendidikan—nilai yang paling relevan untuk pembentukan karakter siswa."
      },
      {
        "id": "bindo-2",
        "number": 2,
        "type": "pg",
        "topic": "Citraan Puisi",
        "genre": "Puisi",
        "passage": "Setelah Padang Rumput Terbakar\nKarya: Mustofa W. Hasyim\n\nSetelah padang rumput terbakar\nburung-burung keluar dari balik awan\nserangga keluar dari balik batu\nkuda-kuda keluar dari balik kabut doa\npenggembala keluar dari balik cakrawala\nlangit mencuci asap\ndengan hujan deras lima musim\nmenghidupkan kembali\nsisa-sisa akar yang diselamatkan sunyi\nmerayakan pesta angin\ndatang satu abad sekali",
        "prompt": "Citraan yang dominan dalam puisi tersebut adalah ....",
        "options": [
          {
            "key": "A",
            "text": "visual, sebab menghadirkan gambaran yang dapat dilihat, seperti burung keluar dari awan dan langit mencuci asap"
          },
          {
            "key": "B",
            "text": "kinestetik, sebab menggambarkan gerakan makhluk hidup secara eksplisit"
          },
          {
            "key": "C",
            "text": "auditori, sebab menggambarkan bunyi atau suara dalam peristiwa yang terjadi"
          },
          {
            "key": "D",
            "text": "emosional, sebab menggambarkan perasaan sedih atau kehilangan akibat kebakaran"
          },
          {
            "key": "E",
            "text": "olfaktori, sebab menggambarkan aroma setelah kebakaran di padang rumput"
          }
        ],
        "answer": "A",
        "explanation": "Citraan visual (penglihatan) mendominasi keseluruhan larik melalui lukisan pemandangan alam yang seolah-olah dapat disaksikan mata: burung keluar dari balik awan, serangga dari balik batu, hingga langit mencuci asap."
      },
      {
        "id": "bindo-3",
        "number": 3,
        "type": "pgk",
        "topic": "Konjungsi Intrakalimat",
        "genre": "Teks Deskripsi",
        "passage": "Ruang hijau di SMK Nusantara mencakup 30% dari total luas lahan sekolah. Ruang hijau tersebut terdiri atas taman depan yang ditanami bunga kertas dan bugenvil, taman tengah yang ditumbuhi ketapang kencana, serta kebun belakang yang berisi tanaman obat keluarga, seperti jahe dan kunyit. Ruang hijau ini berfungsi sebagai tempat istirahat siswa, sarana belajar di luar kelas, dan area resapan air. Selain itu, ruang hijau ini juga memiliki manfaat ekologis, yaitu untuk menurunkan suhu, menyerap debu, dan meningkatkan kualitas udara. Secara kuantitas, ruang hijau sudah memenuhi ketentuan minimal sekolah ramah lingkungan. Namun, beberapa area memerlukan perawatan lebih intensif agar keindahan dan fungsinya tetap terjaga.",
        "prompt": "Berdasarkan teks tersebut, tentukan kalimat-kalimat berikut yang mengandung konjungsi intrakalimat. (Jawaban benar lebih dari satu)",
        "options": [
          {
            "key": "A",
            "text": "Secara kuantitas, ruang hijau sudah memenuhi ketentuan minimal sekolah ramah lingkungan."
          },
          {
            "key": "B",
            "text": "Ruang hijau di SMK Nusantara mencakup 30% dari total luas lahan sekolah."
          },
          {
            "key": "C",
            "text": "Selain itu, ruang hijau ini juga memiliki manfaat ekologis, yaitu untuk menurunkan suhu, menyerap debu, dan meningkatkan kualitas udara."
          },
          {
            "key": "D",
            "text": "Ruang hijau ini berfungsi sebagai tempat istirahat siswa, sarana belajar di luar kelas, dan area resapan air."
          },
          {
            "key": "E",
            "text": "Ruang hijau tersebut terdiri atas taman depan yang ditanami bunga kertas dan bugenvil, taman tengah yang ditumbuhi ketapang kencana, serta kebun belakang yang berisi tanaman obat keluarga, seperti jahe dan kunyit."
          }
        ],
        "answer": [
          "C",
          "D",
          "E"
        ],
        "explanation": "Konjungsi intrakalimat menghubungkan unsur di dalam satu kalimat (seperti dan, serta, untuk, yaitu). Kalimat C (untuk, dan), D (dan), dan E (dan, serta) mengandung konjungsi intrakalimat, sedangkan A dan B merupakan kalimat tunggal tanpa konjungsi penghubung unsur."
      },
      {
        "id": "bindo-4",
        "number": 4,
        "type": "pg",
        "topic": "Makna Kata Serapan",
        "genre": "Teks Cerita",
        "passage": "Pada lomba memasak yang diselenggarakan di SMK Karya Cita, kelompok 3 berhasil meraih juara pertama dengan bobot nilai tertinggi, yaitu 92,5. Mereka menyajikan menu khas Minangkabau yang lengkap, dengan rendang sebagai hidangan utama, ditemani nasi dan sayur daun singkong. Aroma dan kekayaan rasa masakan ini menuai pujian dari para juri. \"Saya langsung teringat kampung halaman saat mencicipi rendang ini,\" ujar salah satu juri. Sebagai makanan penutup, mereka menghadirkan lapek bugih, kue tradisional bercita rasa manis legit yang dibungkus dengan daun pisang.",
        "prompt": "Makna kata serapan bobot dalam teks tersebut adalah ....",
        "options": [
          {
            "key": "A",
            "text": "takaran dalam satuan kilogram"
          },
          {
            "key": "B",
            "text": "hasil akhir dari perlombaan"
          },
          {
            "key": "C",
            "text": "bagian terpenting dari lomba"
          },
          {
            "key": "D",
            "text": "nilai atau skor hasil penilaian"
          },
          {
            "key": "E",
            "text": "ukuran berat benda secara fisik"
          }
        ],
        "answer": "D",
        "explanation": "Berdasarkan konteks kalimat \"dengan bobot nilai tertinggi, yaitu 92,5\", kata bobot bermakna nilai, mutu, atau skor hasil penilaian juri."
      },
      {
        "id": "bindo-5",
        "number": 5,
        "type": "pgk",
        "topic": "Istilah Teknis",
        "genre": "Laporan Observasi",
        "passage": "Flamingo adalah burung yang dikenal karena keunikan warna tubuhnya, yaitu merah muda. Burung ini hidup di wilayah berair dangkal, seperti laguna, danau, dan rawa-rawa, terutama di daerah tropis dan subtropis. Flamingo memiliki tubuh yang tinggi dengan kaki panjang dan paruh yang melengkung ke bawah untuk menyaring makanan. Warna merah muda pada tubuh flamingo berasal dari pigmen karotenoid yang berasal dari makanannya, seperti udang kecil dan alga. Flamingo hidup berkelompok dalam koloni besar dan dikenal memiliki solidaritas kuat. Flamingo merupakan burung yang tidak hanya unik dari segi warna dan bentuk, tetapi juga relasi dengan habitatnya. Keberadaan flamingo merupakan penanda adanya keseimbangan ekosistem di perairan dangkal.",
        "prompt": "Tentukan pernyataan berikut yang mengandung istilah teknis. (Jawaban benar lebih dari satu)",
        "options": [
          {
            "key": "A",
            "text": "Warna merah muda pada tubuh flamingo berasal dari pigmen karotenoid yang berasal dari makanannya, seperti udang kecil dan alga."
          },
          {
            "key": "B",
            "text": "Flamingo memiliki tubuh yang tinggi dengan kaki panjang dan paruh yang melengkung ke bawah untuk menyaring makanan."
          },
          {
            "key": "C",
            "text": "Burung ini hidup di wilayah berair dangkal, seperti laguna, danau, dan rawa-rawa, terutama di daerah tropis dan subtropis."
          },
          {
            "key": "D",
            "text": "Flamingo adalah burung yang dikenal karena keunikan warna tubuhnya, yaitu merah muda."
          },
          {
            "key": "E",
            "text": "Flamingo merupakan burung yang tidak hanya unik dari segi warna dan bentuk, tetapi juga relasi dengan habitatnya."
          }
        ],
        "answer": [
          "A",
          "C",
          "E"
        ],
        "explanation": "Istilah teknis (bidang biologi/geografi/ekologi) muncul pada A (pigmen, karotenoid, alga), C (laguna, tropis, subtropis), dan E (habitat)."
      },
      {
        "id": "bindo-6",
        "number": 6,
        "type": "kategori",
        "topic": "Kata Serapan (Benar / Salah)",
        "genre": "Artikel Eksposisi",
        "passage": "Perkembangan teknologi informasi telah membawa perubahan besar dalam cara manusia berkomunikasi dan memperoleh informasi. Gawai, internet, dan media sosial kini menjadi bagian tak terpisahkan dari aktivitas sehari-hari, terutama di kalangan pelajar dan mahasiswa. Namun, kemudahan ini juga menyimpan risiko. Tanpa bekal literasi digital yang memadai, pengguna rentan terjebak dalam hoaks, misinformasi, serta penyalahgunaan data pribadi. Di sisi lain, literasi digital bukan hanya soal kemampuan menggunakan perangkat, melainkan juga keterampilan berpikir kritis dalam menyaring konten. Tidak semua informasi di platform digital dapat dipercaya. Dengan literasi yang baik, masyarakat tidak sekadar menjadi konsumen pasif, tetapi dapat berperan sebagai kontributor yang bijak dan bertanggung jawab.\n\nOleh karena itu, peran pemerintah dan institusi pendidikan sangat penting. Edukasi literasi digital perlu ditanamkan sejak dini melalui kurikulum yang tidak hanya mengajarkan cara menggunakan aplikasi, tetapi juga menekankan pemahaman tentang privasi, etika berinternet, dan cara menghindari perundungan siber. Dengan demikian, generasi muda akan lebih siap menghadapi tantangan dunia digital yang terus berkembang.",
        "prompt": "Tentukan kalimat berikut yang mengandung kata serapan. Berilah tanda pada kolom Benar atau Salah.",
        "columns": [
          "Benar",
          "Salah"
        ],
        "rows": [
          {
            "id": "r1",
            "text": "Perkembangan teknologi informasi telah membawa perubahan besar dalam cara manusia berkomunikasi dan memperoleh informasi.",
            "answer": "Benar"
          },
          {
            "id": "r2",
            "text": "Oleh karena itu, peran pemerintah dan institusi pendidikan sangat penting.",
            "answer": "Benar"
          }
        ],
        "explanation": "Kalimat pertama mengandung kata serapan teknologi, informasi, dan komunikasi; kalimat kedua mengandung kata serapan institusi."
      },
      {
        "id": "bindo-7",
        "number": 7,
        "type": "pg",
        "topic": "Kalimat Definitif",
        "genre": "Laporan Observasi",
        "passage": "(1) Harimau sumatra merupakan salah satu spesies langka yang masih bertahan hidup di Indonesia. (2) Populasinya terus menurun akibat maraknya perburuan dan eksploitasi habitat yang tidak terbendung. (3) Harimau ini memiliki ciri khas berupa tubuh yang relatif lebih kecil dibandingkan spesies harimau lainnya, dengan pola garis hitam yang rapat di seluruh tubuh. (4) Sebagai karnivora, harimau sumatra menempati posisi puncak dalam rantai makanan. (5) Hewan ini biasanya berburu pada malam hari. Mangsa utamanya meliputi babi hutan, rusa, dan berbagai jenis burung.",
        "prompt": "Kalimat definitif dalam teks tersebut ditunjukkan nomor ....",
        "options": [
          {
            "key": "A",
            "text": "(5)"
          },
          {
            "key": "B",
            "text": "(4)"
          },
          {
            "key": "C",
            "text": "(1)"
          },
          {
            "key": "D",
            "text": "(3)"
          },
          {
            "key": "E",
            "text": "(2)"
          }
        ],
        "answer": "C",
        "explanation": "Kalimat definitif ditandai penggunaan kopula definisi/penggolongan seperti \"adalah\", \"ialah\", \"merupakan\", atau \"yaitu\". Pada teks, kalimat (1) menggunakan kata \"merupakan\"."
      },
      {
        "id": "bindo-8",
        "number": 8,
        "type": "kategori",
        "topic": "Kata Tidak Baku (Tepat / Tidak Tepat)",
        "genre": "Teks Pidato",
        "passage": "Teman-teman yang saya banggakan, Di sekolah ini, kita sedang menapakki jalan menuju masa depan. Jalan yang membawa kita pada banyak persimpangan. Ada jalan yang tampak mudah, tapi menyesatkan dan ada pula yang berat, tapi penuh kebaikan. Sebagai siswa yang akan memilih jalan-jalan itu, kita perlu hati-hati. Jangan sampai salah memilih atau mengambil keputusan. Sebab, kesalahan kecil yang kita buat hari ini dapat berdampak besar di kemudian hari.\n\nSikap selektiv juga perlu diterapkan dalam memilih teman, menentukan jurusan, dan menjalani kegiatan sehari-hari. Untuk itu, jangan mudah tergoda oleh kenyamanan sesaat, kesenangan semu, atau trend yang menyesatkan. Masa depan bukan ditentukan oleh orang tua, guru, atau teman, melainkan oleh pilihan kita sendiri. Oleh karena itu, mari tanamkan disiplin, jujur, dan rajin dalam diri kita mulai hari ini.\n\nDemikian yang dapat saya sampaikan. Semoga kita termasuk orang-orang yang mampu memilih masa depan dengan bijak.",
        "prompt": "Berdasarkan teks tersebut, tentukan pernyataan-pernyataan berikut yang mengandung kata tidak baku. Pilih Tepat atau Tidak tepat.",
        "columns": [
          "Tepat",
          "Tidak tepat"
        ],
        "rows": [
          {
            "id": "r1",
            "text": "Di sekolah ini, kita sedang menapakki jalan menuju masa depan.",
            "answer": "Tepat"
          },
          {
            "id": "r2",
            "text": "Sikap selektiv juga perlu diterapkan dalam memilih teman, menentukan jurusan, dan menjalani kegiatan sehari-hari.",
            "answer": "Tepat"
          },
          {
            "id": "r3",
            "text": "Untuk itu, jangan mudah tergoda oleh kenyamanan sesaat, kesenangan semu, atau trend yang menyesatkan.",
            "answer": "Tepat"
          }
        ],
        "explanation": "Ketiga kalimat memang mengandung kata tidak baku menurut KBBI/EYD V: \"menapakki\" (baku: menapaki), \"selektiv\" (baku: selektif), dan \"trend\" (baku: tren)."
      },
      {
        "id": "bindo-9",
        "number": 9,
        "type": "pg",
        "topic": "Jenis Paragraf",
        "genre": "Eksposisi Ilmiah",
        "passage": "Bayam merupakan salah satu sayuran yang banyak dikonsumsi masyarakat Indonesia. Pertumbuhan tanaman bayam dipengaruhi oleh berbagai faktor, salah satunya ketersediaan air. Air memiliki peran penting dalam proses fotosintesis, transpirasi, dan distribusi unsur hara. Oleh karena itu, penelitian ini bertujuan mengetahui intensitas penyiraman yang paling optimal bagi pertumbuhan bayam.\n\nPenelitian ini menggunakan metode eksperimen dengan rancangan acak sederhana. Tiga kelompok perlakuan diterapkan, yaitu P1 (penyiraman 1x sehari), P2 (penyiraman 2x sehari), dan P3 (penyiraman 3x sehari), masing-masing terdiri atas 10 sampel tanaman. Pengamatan dilakukan setiap 5 hari sekali untuk mengukur tinggi tanaman, jumlah daun, dan warna daun.",
        "prompt": "Berdasarkan isinya, jenis paragraf tersebut adalah ....",
        "options": [
          {
            "key": "A",
            "text": "argumentasi"
          },
          {
            "key": "B",
            "text": "persuasi"
          },
          {
            "key": "C",
            "text": "narasi"
          },
          {
            "key": "D",
            "text": "deskripsi"
          },
          {
            "key": "E",
            "text": "eksposisi"
          }
        ],
        "answer": "E",
        "explanation": "Paragraf tersebut memaparkan fakta ilmiah serta menjelaskan langkah metode eksperimen secara objektif untuk menambah pengetahuan pembaca, yang merupakan ciri teks eksposisi."
      },
      {
        "id": "bindo-10",
        "number": 10,
        "type": "pg",
        "topic": "Proposal Kegiatan",
        "genre": "Proposal",
        "passage": "Rendahnya minat baca di kalangan pelajar merupakan tantangan yang membutuhkan perhatian serius. Padahal, membaca merupakan kunci untuk membentuk pola pikir kritis sekaligus memperluas wawasan.\n\nAgar budaya literasi di sekolah makin kuat, diperlukan kegiatan yang tidak hanya edukatif, tetapi juga menarik dan melibatkan siswa secara aktif. Salah satu cara yang efektif adalah menyelenggarakan \"Lomba Resensi Buku\". Melalui lomba ini, siswa tidak hanya terdorong untuk membaca, tetapi juga dapat melatih kemampuan menulis, menganalisis isi bacaan, dan menyampaikan pendapat secara terstruktur. Dengan demikian, kegiatan ini diharapkan menjadi langkah nyata untuk meningkatkan minat baca di kalangan pelajar.",
        "prompt": "Tujuan yang sesuai dengan latar belakang proposal tersebut adalah ....",
        "options": [
          {
            "key": "A",
            "text": "Mengembangkan kemampuan pelajar dalam menulis dan menyusun karya sastra."
          },
          {
            "key": "B",
            "text": "Menumbuhkan budaya literasi melalui kegiatan yang melibatkan siswa secara aktif."
          },
          {
            "key": "C",
            "text": "Memberikan penghargaan kepada siswa yang memiliki kemampuan meresensi buku."
          },
          {
            "key": "D",
            "text": "Mendorong siswa untuk membaca buku sebagai bagian dari tugas pembelajaran rutin."
          },
          {
            "key": "E",
            "text": "Meningkatkan daya saing siswa dalam bidang akademik melalui kegiatan perlombaan."
          }
        ],
        "answer": "B",
        "explanation": "Paragraf kedua secara eksplisit menegaskan tujuan penyelenggaraan lomba agar budaya literasi makin kuat lewat kegiatan edukatif, menarik, dan melibatkan siswa secara aktif."
      },
      {
        "id": "bindo-11",
        "number": 11,
        "type": "pg",
        "topic": "Pola Pengembangan Paragraf",
        "genre": "Artikel",
        "passage": "Urgensi Perpustakaan Sekolah yang Memadai\n\nPerpustakaan merupakan fasilitas penting yang seharusnya ada di setiap sekolah. Fungsinya tidak hanya mendukung kegiatan belajar mengajar, tetapi juga menumbuhkan budaya literasi di kalangan siswa.\n\nDengan adanya perpustakaan yang memadai, siswa dapat lebih mudah mengakses berbagai sumber bacaan yang beragam dan berkualitas.\n\nPerpustakaan yang memadai memegang peranan penting dalam mendukung proses belajar mengajar di sekolah. Pertama, perpustakaan yang lengkap dan nyaman memudahkan siswa mencari referensi yang menunjang pembelajaran. Sumber-sumber bacaan, seperti buku pelajaran, ensiklopedia, dan materi lainnya, membantu siswa memperdalam pemahaman terhadap materi yang diajarkan di kelas. Kedua, suasana tenang di perpustakaan menciptakan ruang ideal bagi siswa untuk belajar, baik secara mandiri maupun berkelompok. Ketiga, keberagaman bacaan mendorong minat baca siswa secara sukarela, bukan hanya karena tugas sekolah. Keempat, perpustakaan yang dikelola dengan baik dapat menjadi pusat kegiatan literasi, misalnya lomba resensi buku, pojok baca, dan pelatihan menulis.\n\nDengan demikian, perpustakaan yang lengkap tidak hanya membuat siswa lebih sukses secara akademik, tetapi juga membentuk mereka menjadi pembaca yang kritis, kreatif, dan berwawasan luas. Oleh karena itu, sekolah perlu memberikan perhatian serius terhadap pengelolaan dan pengembangan perpustakaan sebagai jantung pendidikan.\n\nDiolah dari berbagai sumber",
        "prompt": "Pola pengembangan paragraf pertama ke paragraf kedua pada teks tersebut adalah ....",
        "options": [
          {
            "key": "A",
            "text": "kronologis, sebab menjelaskan urutan waktu secara runtut"
          },
          {
            "key": "B",
            "text": "deduktif, sebab dimulai dari gagasan umum, lalu diikuti penjelasan terperinci"
          },
          {
            "key": "C",
            "text": "sebab-akibat, sebab menjelaskan hubungan antara permasalahan dan solusinya"
          },
          {
            "key": "D",
            "text": "induktif, sebab dimulai dari penjabaran terperinci, lalu diakhiri dengan gagasan umum"
          },
          {
            "key": "E",
            "text": "campuran, sebab diawali dengan kalimat utama dan diakhiri penegasan ulang"
          }
        ],
        "answer": "B",
        "explanation": "Gagasan umum mengenai pentingnya perpustakaan di bagian awal dijabarkan menjadi rincian poin-poin pendukung (pertama hingga keempat), sehingga polanya bersifat deduktif."
      },
      {
        "id": "bindo-12",
        "number": 12,
        "type": "pg",
        "topic": "Akurasi Informasi Teks Berita",
        "genre": "Teks Berita",
        "passage": "Nelayan di Kebumen Terpaksa Libur Melaut Akibat Gelombang Tinggi\n\nKEBUMEN, KOMPAS.com — Gelombang tinggi dan angin kencang menerjang pesisir Kebumen pada Selasa (29/7/2025). Akibatnya, lima belas kapal nelayan terdampar, hilang, dan mengalami kerusakan parah. Meskipun tidak ada korban jiwa, musibah ini menyebabkan kerugian material yang diperkirakan mencapai ratusan juta rupiah. Bencana cuaca ekstrem ini memaksa para anak buah kapal (ABK) untuk meninggalkan perahu mereka di tengah laut demi keselamatan. Dari lima belas kapal yang terdampak, lima di antaranya masih berada di tengah laut, tujuh berhasil dievakuasi, dan tiga lainnya rusak parah. Setiap kapal yang terdampak diperkirakan merugi sekitar Rp45.000.000, yang mencakup kerusakan pada perahu dan alat tangkap.\n\nTotal nilai kerusakan ditaksir mencapai Rp630.000.000, sementara nelayan juga mengalami kerugian lain sebesar Rp140.000.000. Saat ini, sekitar 350 kapal nelayan di Tempat Pelelangan Ikan (TPI) Pasir tidak dapat melaut akibat kondisi cuaca yang belum stabil.\n\nKepala Pelaksana BPBD Kebumen, Udy Cahyono, mengungkapkan bahwa tim gabungan telah memulai evakuasi. Udy juga menegaskan bahwa pihaknya akan berupaya melanjutkan evakuasi jika cuaca membaik dan telah menghubungi Basarnas untuk bantuan evakuasi. Bupati Kebumen, Lilis Nuryani, juga meninjau lokasi terdampak di TPI Pasir dan menyerahkan bantuan kepada para nelayan. Dalam kunjungannya, Bupati didampingi oleh sejumlah pejabat terkait, termasuk Kepala Dinas Lingkungan Hidup Kelautan dan Perikanan Asep Nurdiana dan unsur Forkopimcam Ayah. \"Saya ikut prihatin dan merasa sedih atas musibah gelombang tinggi yang menimpa nelayan-nelayan kita di Pantai Pasir. Ini bukan kejadian yang ringan. Tidak hanya kapal yang rusak atau hilang, tapi juga penghidupan, mata pencarian, dan rasa aman yang ikut terdampak,\" ujar Bupati Lilis. Pemerintah Kabupaten Kebumen berkomitmen untuk terus mendampingi nelayan yang terdampak. \"Dinas-dinas terkait sudah diturunkan ke lapangan, dan kami terus berkoordinasi untuk memberikan bantuan secepat dan sebaik mungkin. Mulai dari bantuan logistik, pendataan kerusakan kapal, hingga solusi jangka panjang supaya nelayan kita bisa melaut dengan lebih aman di masa depan,\" tambah Bupati.\n\nBantuan logistik yang telah diserahkan meliputi 20 paket sembako dari BPBD, 15 paket dari PMI, dan 20 paket dari Bupati. Bupati juga menekankan pentingnya optimalisasi sistem peringatan dini untuk menghadapi cuaca ekstrem di masa mendatang. \"Kita tidak bisa melawan alam, tapi kita bisa saling menguatkan dan saling bantu. Musibah ini memang membuat kita sedih, tapi kita tidak boleh kehilangan harapan. Kita harus tetap kuat, saling bantu, dan semangat. Saya yakin, dari musibah ini akan lahir kekuatan baru dan kebersamaan yang lebih erat,\" pungkasnya.\n\nSumber: https://regional.kompas.com/read/2025/08/01/130529878/350-nelayan-di-kebumen-terpaksa-libur-melaut-akibat-gelombang-tinggi-15.",
        "prompt": "Pernyataan yang paling akurat berdasarkan teks tersebut adalah ....",
        "options": [
          {
            "key": "A",
            "text": "Kepala BPBD Kebumen menyatakan bahwa seluruh kapal berhasil diselamatkan dengan kondisi utuh."
          },
          {
            "key": "B",
            "text": "Lima belas kapal nelayan rusak parah dan belum dapat dievakuasi karena angin kencang di Kebumen."
          },
          {
            "key": "C",
            "text": "Sebanyak tiga ratus lima puluh kapal nelayan di TPI Pasir tidak dapat melaut karena cuaca ekstrem."
          },
          {
            "key": "D",
            "text": "Pemerintah daerah telah memberikan bantuan logistik, tetapi belum meninjau langsung lokasi kejadian."
          },
          {
            "key": "E",
            "text": "Total kerugian nelayan mencapai lebih dari satu miliar rupiah."
          }
        ],
        "answer": "C",
        "explanation": "Paragraf kedua menyebut secara eksplisit: \"Saat ini, sekitar 350 kapal nelayan di Tempat Pelelangan Ikan (TPI) Pasir tidak dapat melaut akibat kondisi cuaca yang belum stabil.\" Opsi lain bertentangan dengan fakta berita."
      },
      {
        "id": "bindo-13",
        "number": 13,
        "type": "pg",
        "topic": "Pola Pengembangan Resensi Buku",
        "genre": "Resensi",
        "passage": "Buku Filosofi Teras merupakan karya Henry Manampiring yang diterbitkan oleh Kompas Gramedia pada 2018. Dengan tebal 320 halaman, buku ini menyajikan materi pengembangan diri yang dikemas melalui filsafat stoa (stoisisme) sehingga cocok bagi pembaca yang ingin memahami filsafat dengan bahasa sederhana.\n\nDalam bukunya, Henry memperkenalkan filsafat stoa sebagai panduan praktis untuk mengelola emosi, mengurangi kekhawatiran, dan membangun ketangguhan mental. Ia memulai pembahasan dengan menceritakan pengalaman pribadinya sebelum mengenal stoisisme, kemudian menjelaskan prinsip-prinsip penting, seperti dikotomi kendali, pengelolaan persepsi, dan fokus pada hal-hal yang berada dalam kendali. Ajaran filsafat kuno ini dikaitkan dengan situasi modern, termasuk tekanan media sosial, hubungan sosial, dan persaingan karier.\n\nMeskipun membahas topik yang serius, penyampaian materi dilakukan dengan bahasa ringan dan mudah dipahami, bahkan bagi pembaca yang belum pernah mempelajari filsafat. Contoh-contoh yang diberikan relevan dengan kehidupan sehari-hari disertai sentuhan humor yang membuat isi buku terasa hidup. Penulis juga menyertakan panduan praktis agar pembaca dapat menerapkan prinsip stoisisme dalam kehidupan nyata.\n\nNamun, beberapa bagian buku terasa berulang, khususnya di tengah pembahasan sehingga pembaca mungkin merasa materi yang disampaikan kurang variatif. Selain itu, penjelasan mengenai tokoh-tokoh stoisisme hanya singkat sehingga pembaca yang ingin lebih mendalami perlu mencari referensi tambahan.\n\nSecara keseluruhan, Filosofi Teras adalah buku yang bermanfaat bagi siapa saja yang ingin hidup lebih tenang, rasional, dan fokus pada hal-hal yang dapat dikendalikan. Buku ini sangat direkomendasikan untuk remaja, mahasiswa, dan orang dewasa yang ingin mengelola emosi secara sehat di tengah tantangan kehidupan modern.",
        "prompt": "Pola pengembangan paragraf ketiga adalah ....",
        "options": [
          {
            "key": "A",
            "text": "pertentangan"
          },
          {
            "key": "B",
            "text": "sebab-akibat"
          },
          {
            "key": "C",
            "text": "penambahan"
          },
          {
            "key": "D",
            "text": "pengurangan"
          },
          {
            "key": "E",
            "text": "perbandingan"
          }
        ],
        "answer": "A",
        "explanation": "Paragraf ketiga dibuka dengan konjungsi pertentangan/konsesif \"Meskipun membahas topik yang serius, penyampaian materi dilakukan dengan bahasa ringan...\"."
      },
      {
        "id": "bindo-14",
        "number": 14,
        "type": "pg",
        "topic": "Kepaduan & Koherensi Paragraf",
        "genre": "Teks Pidato",
        "passage": "(1) Hadirin yang saya hormati, pendidikan merupakan bekal penting untuk membentuk generasi yang berakhlak mulia dan berilmu.\n(2) Kita harus bijak memanfaatkan teknologi sebagai sarana mencari ilmu, bukan hanya untuk hiburan.\n(3) Semoga dengan usaha ini, kita dapat mencetak generasi yang cerdas, berkarakter, dan mampu bersaing di era global.\n(4) Oleh karena itu, mari kita kembangkan semangat belajar dan disiplin dalam menggunakan waktu.\n(5) Namun, perkembangan teknologi yang begitu pesat membawa tantangan tersendiri bagi para pelajar, terutama dalam mengelola waktu belajar.",
        "prompt": "Urutan kalimat-kalimat tersebut agar menjadi paragraf yang padu adalah ....",
        "options": [
          {
            "key": "A",
            "text": "(1) - (4) - (2) - (4) - (3)"
          },
          {
            "key": "B",
            "text": "(1) - (5) - (3) - (4) - (2)"
          },
          {
            "key": "C",
            "text": "(1) - (3) - (2) - (5) - (3)"
          },
          {
            "key": "D",
            "text": "(1) - (2) - (5) - (4) - (3)"
          },
          {
            "key": "E",
            "text": "(1) - (5) - (4) - (2) - (3)"
          }
        ],
        "answer": "E",
        "explanation": "Urutan logis: pembuka sapaan & topik pendidikan (1) → tantangan perkembangan teknologi dalam mengelola waktu belajar (5) → ajakan disiplin waktu (4) → pemanfaatan teknologi secara bijak (2) → harapan penutup (3)."
      },
      {
        "id": "bindo-15",
        "number": 15,
        "type": "pgk",
        "topic": "Kalimat Pasif",
        "genre": "Laporan Observasi",
        "passage": "Berdasarkan hasil observasi terhadap 20 siswa, ditemukan bahwa 12 siswa yang memiliki kebiasaan membaca minimal 30 menit setiap hari memperoleh nilai rata-rata ulangan di atas 85. Sebaliknya, 8 siswa yang jarang membaca menunjukkan nilai rata-rata di bawah 75. Perbedaan ini dapat dilihat dari hasil yang diperoleh dalam ulangan harian.\n\nAda beberapa alasan yang memperkuat temuan tersebut. Wawasan siswa diperluas melalui kegiatan membaca rutin sehingga mereka lebih mudah memahami materi pelajaran. Konsentrasi dan daya ingat pun dilatih melalui teks-teks yang dibaca setiap hari. Selain itu, rasa percaya diri dapat dibentuk karena siswa terbiasa menerima informasi dari berbagai sumber bacaan. Semua faktor tersebut secara tidak langsung meningkatkan kualitas belajar dan pencapaian akademik siswa.",
        "prompt": "Tentukan kalimat-kalimat berikut yang merupakan kalimat pasif. (Jawaban benar lebih dari satu)",
        "options": [
          {
            "key": "A",
            "text": "Wawasan siswa diperluas melalui kegiatan membaca rutin."
          },
          {
            "key": "B",
            "text": "Konsentrasi dan daya ingat pun dilatih melalui teks-teks yang dibaca setiap hari."
          },
          {
            "key": "C",
            "text": "Semua faktor tersebut secara tidak langsung meningkatkan kualitas belajar dan pencapaian akademik murid."
          },
          {
            "key": "D",
            "text": "Perbedaan ini dapat dilihat dari hasil yang diperoleh dalam ulangan harian."
          }
        ],
        "answer": [
          "A",
          "B",
          "D"
        ],
        "explanation": "Kalimat pasif memiliki subjek yang dikenai tindakan dengan predikat verba berimbuhan di-: \"diperluas\" (A), \"dilatih/dibaca\" (B), dan \"dilihat/diperoleh\" (D). Kalimat C berpredikat aktif \"meningkatkan\"."
      },
      {
        "id": "bindo-16",
        "number": 16,
        "type": "pgk",
        "topic": "Menilai Kualitas Artikel",
        "genre": "Teks Diskusi",
        "passage": "Maya: Artikel tentang polusi udara yang dipresentasikan kelompok Hana sangat berisi, ya. Banyak informasi tentang dampak polusi bagi kesehatan.\n\nRafi: Iya, cara penyampaiannya juga mudah dimengerti. Jadi pembaca umum juga bisa paham.\n\nNina: Betul. Tapi menurutku akan lebih menarik kalau ditambahkan data dari lembaga resmi atau penelitian terbaru.",
        "prompt": "Berdasarkan percakapan tersebut, mengapa pendapat Nina sangat baik dalam menilai kualitas artikel yang dipresentasikan? (Jawaban benar lebih dari satu)",
        "options": [
          {
            "key": "A",
            "text": "Nina menilai pentingnya data pendukung yang aktual."
          },
          {
            "key": "B",
            "text": "Nina mempertimbangkan unsur objektivitas dan keandalan sumber."
          },
          {
            "key": "C",
            "text": "Nina meminta pendapat dari pakar untuk memperkuat informasi."
          },
          {
            "key": "D",
            "text": "Nina mengutamakan bahasa yang mudah dipahami pembaca."
          },
          {
            "key": "E",
            "text": "Nina menyetujui informasi yang disajikan."
          }
        ],
        "answer": [
          "A",
          "B"
        ],
        "explanation": "Nina menyarankan penambahan \"data dari lembaga resmi\" (unsur objektivitas & keandalan sumber) dan \"penelitian terbaru\" (aktualitas data pendukung)."
      },
      {
        "id": "bindo-17",
        "number": 17,
        "type": "pgk",
        "topic": "Amanat Teks",
        "genre": "Teks Ceramah",
        "passage": "Teman-teman, kita semua tahu bahwa meraih prestasi akademik merupakan sebuah kebanggaan. Namun, apakah prestasi saja cukup untuk menjadikan seseorang pribadi yang baik? Jawabannya tentu tidak. Prestasi tanpa budi pekerti justru bisa menimbulkan dampak negatif, baik bagi diri sendiri maupun orang lain. Seseorang yang cerdas tetapi tidak berkepribadian baik pada akhirnya akan kehilangan kepercayaan dan penghargaan dari orang-orang di sekitarnya. Oleh karena itu, prestasi akademik harus selalu diimbangi dengan budi pekerti yang mulia. Mari kita berusaha menyeimbangkan antara kecerdasan dan akhlak, sebab keduanya saling melengkapi dalam membentuk pribadi yang tidak hanya berilmu, tetapi juga bermanfaat bagi lingkungan.",
        "prompt": "Tentukan pernyataan berikut yang merupakan amanat dari teks tersebut. (Jawaban benar lebih dari satu)",
        "options": [
          {
            "key": "A",
            "text": "Prestasi akademik harus diimbangi dengan budi pekerti."
          },
          {
            "key": "B",
            "text": "Kecerdasan tanpa kepribadian akan kehilangan kepercayaan."
          },
          {
            "key": "C",
            "text": "Di dunia kerja, prestasi lebih dipertimbangkan dibandingkan budi pekerti."
          },
          {
            "key": "D",
            "text": "Prestasi dan budi pekerti saling melengkapi dalam membentuk pribadi yang bermanfaat."
          },
          {
            "key": "E",
            "text": "Prestasi akademik sangat diperlukan agar disenangi banyak orang."
          }
        ],
        "answer": [
          "A",
          "D"
        ],
        "explanation": "Amanat/pesan ajakan utama pembicara ditekankan pada dua kalimat terakhir: mengimbangi prestasi akademik dengan budi pekerti (A) karena keduanya saling melengkapi membentuk pribadi bermanfaat (D)."
      },
      {
        "id": "bindo-18",
        "number": 18,
        "type": "kategori",
        "topic": "Proposal Market Day (Tepat / Tidak Tepat)",
        "genre": "Proposal",
        "passage": "Market Day merupakan kegiatan pembelajaran berbasis proyek yang bertujuan menumbuhkan jiwa kewirausahaan di kalangan siswa. Dalam kegiatan ini, siswa dibimbing untuk merancang, memproduksi, dan menjual produk hasil karya sendiri, baik berupa makanan, minuman, kerajinan tangan, maupun produk kreatif lainnya. Melalui kegiatan ini, siswa tidak hanya belajar teori kewirausahaan, tetapi juga langsung mempraktikkannya. Selain melatih keterampilan berwirausaha, kegiatan ini juga menumbuhkan sikap tanggung jawab, kerja sama, kreativitas, dan kejujuran dalam berbisnis.",
        "prompt": "Berdasarkan latar belakang proposal kegiatan tersebut, tentukan manfaat penyelenggaraan Market Day berikut Tepat atau Tidak Tepat.",
        "columns": [
          "Tepat",
          "Tidak Tepat"
        ],
        "rows": [
          {
            "id": "r1",
            "text": "Mendorong siswa mengembangkan keterampilan berwirausaha sejak dini.",
            "answer": "Tepat"
          },
          {
            "id": "r2",
            "text": "Membiasakan sikap tanggung jawab dan kerja sama dalam melaksanakan suatu kegiatan.",
            "answer": "Tepat"
          },
          {
            "id": "r3",
            "text": "Membiasakan siswa bersaing dan melegalkan berbagai cara demi mendapatkan keuntungan yang besar.",
            "answer": "Tidak Tepat"
          }
        ],
        "explanation": "Proposal menekankan keterampilan berwirausaha, tanggung jawab, kerja sama, kreativitas, dan kejujuran—bertentangan dengan melegalkan segala cara demi keuntungan besar."
      },
      {
        "id": "bindo-19",
        "number": 19,
        "type": "kategori",
        "topic": "Pola Pengembangan Biografi (Benar / Salah)",
        "genre": "Biografi Sejarah",
        "passage": "Tuanku Imam Bonjol lahir dengan nama Muhammad Shahab di Bonjol, Minangkabau, Sumatra Barat. Ia dikenal sebagai seorang ulama sekaligus pejuang besar. Sejak muda, ia dihormati karena pengetahuannya yang mendalam tentang ajaran Islam dan perannya dalam membimbing masyarakat. Perjalanan hidupnya kemudian membawanya ke panggung sejarah, terutama saat ia memimpin Perang Padri (1803–1837).\n\nAwalnya, perang ini merupakan konflik internal antara kaum Padri, yaitu para ulama pembaru Islam, dan kaum adat Minangkabau. Namun, ketika Belanda ikut campur dan berusaha memanfaatkan perpecahan tersebut, Imam Bonjol bersama para ulama Padri mengalihkan perjuangan mereka menjadi perlawanan terhadap penjajahan. Dalam sejarah, Imam Bonjol dikenang sebagai pemimpin yang tangguh, cerdas, dan berani, sekaligus simbol perlawanan rakyat Minangkabau terhadap kolonialisme.",
        "prompt": "Berdasarkan teks tersebut, tentukan pola pengembangan berikut Benar atau Salah.",
        "columns": [
          "Benar",
          "Salah"
        ],
        "rows": [
          {
            "id": "r1",
            "text": "Paragraf dikembangkan dengan pola perbandingan karena membandingkan dua tokoh secara langsung.",
            "answer": "Salah"
          },
          {
            "id": "r2",
            "text": "Antara kalimat satu dan kalimat lainnya memiliki pola sebab-akibat karena menjelaskan latar belakang perang.",
            "answer": "Benar"
          },
          {
            "id": "r3",
            "text": "Paragraf dikembangkan dengan pola kronologis karena menyajikan urutan peristiwa.",
            "answer": "Benar"
          }
        ],
        "explanation": "Biografi Tuanku Imam Bonjol disusun secara runtut waktu (kronologis) dan memuat sebab-akibat perubahan arah perang akibat campur tangan Belanda, namun tidak membandingkan dua tokoh secara langsung."
      },
      {
        "id": "bindo-20",
        "number": 20,
        "type": "kategori",
        "topic": "Nilai Moral Anekdot (Sesuai / Tidak Sesuai)",
        "genre": "Anekdot",
        "passage": "Ujian dan Doa Kilat\n\nAndi merupakan murid yang dikenal sangat santai. Ketika ujian Matematika sudah di depan mata, sehari sebelumnya dia masih asyik main game. Katanya, \"Tenang saja, besok pagi belajar kilat juga bisa.\"\n\nKeesokan paginya, Andi bangun kesiangan. Dengan mata setengah terbuka, dia berdoa, \"Ya Tuhan, semoga soal-soalnya mudah, pengawas ujiannya baik, dan otakku mendadak encer.\"\n\nDi depan ruang ujian, suasana tegang. Seluruh siswa sibuk membaca catatan, kecuali Andi. Dia duduk tenang sambil komat-kamit. Bukan membaca rumus, melainkan berdoa. Katanya, \"Doaku sudah maksimal, sekarang tinggal berserah.\"\n\nUjian dimulai. Guru membagikan lembar soal. Andi melihat lembar soal, lalu tersenyum tipis. Ia membalik lembar demi lembar. Semua masih penuh angka dan simbol. Tidak ada satu pun yang akrab di hati, apalagi di kepala.\n\nAndi menunduk, lantas berdoa lebih khusyuk, \"Ya Tuhan, kalau ini ujian hidup, aku pasrah. Tapi kalau ini ujian Matematika, tolong beri aku mukjizat.\"\n\nSampai waktu habis, Andi hanya bisa menulis nama dan satu kalimat di pojok kanan bawah, \"Bu Guru, doa sudah saya panjatkan. Perihal jawaban, mohon dimaafkan.\"",
        "prompt": "Berdasarkan teks tersebut, tentukan nilai moral berikut Sesuai atau Tidak Sesuai dengan cerita.",
        "columns": [
          "Sesuai",
          "Tidak Sesuai"
        ],
        "rows": [
          {
            "id": "r1",
            "text": "Doa harus diiringi dengan usaha agar mendapatkan hasil yang baik.",
            "answer": "Sesuai"
          },
          {
            "id": "r2",
            "text": "Ketenangan saat melaksanakan ujian ditentukan oleh kekhusyukan doa.",
            "answer": "Tidak Sesuai"
          },
          {
            "id": "r3",
            "text": "Tekun belajar merupakan bagian dari upaya agar sukses dalam ujian.",
            "answer": "Sesuai"
          }
        ],
        "explanation": "Kisah satir Andi menegaskan bahwa doa tanpa belajar tidak akan membuahkan hasil saat ujian; kesuksesan ujian menuntut ketekunan belajar yang diiringi doa."
      }
    ],
    "grade": "12"
  }
};
