import type { Dataset } from '../../types/quiz';

export const XI_PKN_DATASET: Dataset = {
  "id": "pkn",
  "title": "PKn / Pendidikan Pancasila — Kelas XI",
  "subtitle": "PSAS Gasal 2026/2027",
  "sourceLabel": "Sumber: 11/PKN11/PSAS Gasal 2026_2027 - Mapel _ Pendidikan kewarganegaraan (1 & 2).pdf & XI/jawaban-pkn-xi.txt",
  "keyNote": "Seluruh 30 butir soal bersumber dari dua berkas naskah PSAS Pendidikan Kewarganegaraan Kelas XI, lengkap dengan bacaan materi Ideologi Pancasila, Hierarki Perundang-undangan (UU No. 12/2011 jo. UU No. 13/2022), serta pembahasan yuridis.",
  "defaultMinutes": 70,
  "instructions": [
    "Nomor 1–25 (Pilihan Ganda): Pilih satu jawaban yang paling tepat berdasarkan bacaan dan UUD NRI Tahun 1945.",
    "Nomor 26–28 (PG Kompleks / MCMA): Pilih tepat tiga jawaban yang benar sesuai ketentuan UU No. 12 Tahun 2011.",
    "Nomor 29–30 (Benar / Salah): Tentukan Benar atau Salah pernyataan hukum tata negara."
  ],
  "questions": [
    {
      "id": "pkn11-1",
      "number": 1,
      "type": "pg",
      "genre": "Ideologi Pancasila",
      "topic": "Etimologi Ideologi",
      "passage": "Ideologi berasal dari kata idea (gagasan, konsep, pengertian dasar, atau cita-cita) dan logos (ilmu atau pengetahuan). Secara etimologis, ideologi berarti ilmu tentang ide-ide atau ajaran tentang pengertian dasar. Secara hakikat, ideologi merupakan suatu sistem nilai, norma, pandangan hidup, atau keyakinan yang dianut oleh suatu bangsa, kelompok, atau individu untuk dijadikan pedoman dalam bersikap, bertindak, dan menjawab berbagai persoalan hidup bermasyarakat, berbangsa, dan bernegara.\n\nMenurut seorang pakar ilmu politik, Ramlan Surbakti, unsur esensial yang membentuk suatu ideologi meliputi tiga hal utama: keyakinan (kepercayaan atas kebenaran ajaran ideologi tersebut), pengetahuan (pemahaman terhadap nilai-nilai yang terkandung di dalamnya), dan loyalitas (kesetiaan serta komitmen untuk memperjuangkan dan mewujudkannya). Selain itu, menurut Soerjanto Poespowardojo, struktur atau isi ideologi biasanya mengandung tiga unsur penting, yaitu mitos (ajaran optimistis bahwa tujuan pasti tercapai), loyalitas (keterlibatan peserta dan rasa tanggung jawab), dan program (langkah operasional untuk mewujudkan cita-cita tersebut).\n\nBagi suatu negara seperti Indonesia, ideologi tidak hanya berfungsi sebagai landasan sistem politik atau identitas nasional, tetapi juga berfungsi memberi arah dan tujuan hidup bersama, menjadi pedoman hidup, serta sebagai alat kritik dan evaluasi terhadap penyelenggaraan negara agar tetap berada di jalur cita-cita kemerdekaan.",
      "prompt": "Berdasarkan bacaan di atas, secara etimologis kata \"ideologi\" terbentuk dari gabungan dua kata dalam bahasa Yunani, yaitu idea dan logos yang masing-masing berarti...",
      "options": [
        {
          "key": "A",
          "text": "Cita-cita dan sistem pemerintahan"
        },
        {
          "key": "B",
          "text": "Gagasan/cita-cita dan ilmu/pengetahuan"
        },
        {
          "key": "C",
          "text": "Keyakinan dan kesetiaan rakyat"
        },
        {
          "key": "D",
          "text": "Pandangan hidup dan aturan hukum"
        },
        {
          "key": "E",
          "text": "Norma sosial dan ilmu politik"
        }
      ],
      "answer": "B",
      "explanation": "Paragraf pertama teks menjelaskan secara eksplisit: \"Ideologi berasal dari kata idea (gagasan, konsep, pengertian dasar, atau cita-cita) dan logos (ilmu atau pengetahuan).\" Oleh karena itu jawaban yang tepat adalah B."
    },
    {
      "id": "pkn11-2",
      "number": 2,
      "type": "pg",
      "genre": "Ideologi Pancasila",
      "topic": "Hakikat dan Unsur Ideologi",
      "passage": "Ideologi berasal dari kata idea (gagasan, konsep, pengertian dasar, atau cita-cita) dan logos (ilmu atau pengetahuan). Secara etimologis, ideologi berarti ilmu tentang ide-ide atau ajaran tentang pengertian dasar. Secara hakikat, ideologi merupakan suatu sistem nilai, norma, pandangan hidup, atau keyakinan yang dianut oleh suatu bangsa, kelompok, atau individu untuk dijadikan pedoman dalam bersikap, bertindak, dan menjawab berbagai persoalan hidup bermasyarakat, berbangsa, dan bernegara.\n\nMenurut seorang pakar ilmu politik, Ramlan Surbakti, unsur esensial yang membentuk suatu ideologi meliputi tiga hal utama: keyakinan (kepercayaan atas kebenaran ajaran ideologi tersebut), pengetahuan (pemahaman terhadap nilai-nilai yang terkandung di dalamnya), dan loyalitas (kesetiaan serta komitmen untuk memperjuangkan dan mewujudkannya). Selain itu, menurut Soerjanto Poespowardojo, struktur atau isi ideologi biasanya mengandung tiga unsur penting, yaitu mitos (ajaran optimistis bahwa tujuan pasti tercapai), loyalitas (keterlibatan peserta dan rasa tanggung jawab), dan program (langkah operasional untuk mewujudkan cita-cita tersebut).\n\nBagi suatu negara seperti Indonesia, ideologi tidak hanya berfungsi sebagai landasan sistem politik atau identitas nasional, tetapi juga berfungsi memberi arah dan tujuan hidup bersama, menjadi pedoman hidup, serta sebagai alat kritik dan evaluasi terhadap penyelenggaraan negara agar tetap berada di jalur cita-cita kemerdekaan.",
      "prompt": "Merujuk pada pendapat Ramlan Surbakti dalam bacaan tersebut, unsur-unsur esensial yang membentuk suatu ideologi adalah...",
      "options": [
        {
          "key": "A",
          "text": "Alat pemerintah untuk membatasi seluruh kebebasan individu secara mutlak"
        },
        {
          "key": "B",
          "text": "Kumpulan adat istiadat kuno yang wajib dilestarikan tanpa perubahan"
        },
        {
          "key": "C",
          "text": "Sistem nilai, norma, dan pandangan hidup yang menjadi pedoman dalam bersikap dan bertindak"
        },
        {
          "key": "D",
          "text": "Aturan hukum tertulis yang memiliki sanksi pidana berat"
        },
        {
          "key": "E",
          "text": "Sarana pemecah belah kelompok masyarakat demi kepentingan golongan"
        }
      ],
      "answer": "C",
      "explanation": "Di antara lima pilihan yang tersedia, hanya C yang merupakan konsep benar tentang ideologi sesuai bacaan paragraf pertama (\"sistem nilai, norma, pandangan hidup, atau keyakinan yang dijadikan pedoman dalam bersikap dan bertindak\"), sedangkan A, B, D, dan E seluruhnya keliru. Sebagai pengayaan materi bacaan, Ramlan Surbakti merinci tiga unsur esensial pembentuk ideologi, yaitu keyakinan, pengetahuan, dan loyalitas."
    },
    {
      "id": "pkn11-3",
      "number": 3,
      "type": "pg",
      "genre": "Ideologi Pancasila",
      "topic": "Unsur Ideologi Soerjanto Poespowardojo",
      "passage": "Ideologi berasal dari kata idea (gagasan, konsep, pengertian dasar, atau cita-cita) dan logos (ilmu atau pengetahuan). Secara etimologis, ideologi berarti ilmu tentang ide-ide atau ajaran tentang pengertian dasar. Secara hakikat, ideologi merupakan suatu sistem nilai, norma, pandangan hidup, atau keyakinan yang dianut oleh suatu bangsa, kelompok, atau individu untuk dijadikan pedoman dalam bersikap, bertindak, dan menjawab berbagai persoalan hidup bermasyarakat, berbangsa, dan bernegara.\n\nMenurut seorang pakar ilmu politik, Ramlan Surbakti, unsur esensial yang membentuk suatu ideologi meliputi tiga hal utama: keyakinan (kepercayaan atas kebenaran ajaran ideologi tersebut), pengetahuan (pemahaman terhadap nilai-nilai yang terkandung di dalamnya), dan loyalitas (kesetiaan serta komitmen untuk memperjuangkan dan mewujudkannya). Selain itu, menurut Soerjanto Poespowardojo, struktur atau isi ideologi biasanya mengandung tiga unsur penting, yaitu mitos (ajaran optimistis bahwa tujuan pasti tercapai), loyalitas (keterlibatan peserta dan rasa tanggung jawab), dan program (langkah operasional untuk mewujudkan cita-cita tersebut).\n\nBagi suatu negara seperti Indonesia, ideologi tidak hanya berfungsi sebagai landasan sistem politik atau identitas nasional, tetapi juga berfungsi memberi arah dan tujuan hidup bersama, menjadi pedoman hidup, serta sebagai alat kritik dan evaluasi terhadap penyelenggaraan negara agar tetap berada di jalur cita-cita kemerdekaan.",
      "prompt": "Dalam unsur isi ideologi menurut Soerjanto Poespowardojo yang disinggung pada teks, elemen yang dimaksud dengan mitos adalah...",
      "options": [
        {
          "key": "A",
          "text": "Cerita rakyat turun-temurun yang bersifat fiktif belaka"
        },
        {
          "key": "B",
          "text": "Simbol-simbol kebudayaan tanpa muatan politis"
        },
        {
          "key": "C",
          "text": "Ajaran atau keyakinan yang bersifat optimistis bahwa tujuan bersama akan dapat dicapai"
        },
        {
          "key": "D",
          "text": "Dogma mutlak yang tidak boleh dikritisi oleh generasi penerus"
        },
        {
          "key": "E",
          "text": "Aturan hukum yang mengatur tata cara pemilu"
        }
      ],
      "answer": "C",
      "explanation": "Paragraf kedua menyebutkan unsur isi ideologi menurut Soerjanto Poespowardojo meliputi mitos, loyalitas, dan program, dengan definisi \"mitos (ajaran optimistis bahwa tujuan pasti tercapai)\". Dalam konteks ilmu politik/filsafat ideologi, mitos berarti keyakinan optimistis akan terwujudnya cita-cita bersama, bukan dongeng fiktif (A)."
    },
    {
      "id": "pkn11-4",
      "number": 4,
      "type": "pg",
      "genre": "Ideologi Pancasila",
      "topic": "Fungsi Ideologi Negara",
      "passage": "Ideologi berasal dari kata idea (gagasan, konsep, pengertian dasar, atau cita-cita) dan logos (ilmu atau pengetahuan). Secara etimologis, ideologi berarti ilmu tentang ide-ide atau ajaran tentang pengertian dasar. Secara hakikat, ideologi merupakan suatu sistem nilai, norma, pandangan hidup, atau keyakinan yang dianut oleh suatu bangsa, kelompok, atau individu untuk dijadikan pedoman dalam bersikap, bertindak, dan menjawab berbagai persoalan hidup bermasyarakat, berbangsa, dan bernegara.\n\nMenurut seorang pakar ilmu politik, Ramlan Surbakti, unsur esensial yang membentuk suatu ideologi meliputi tiga hal utama: keyakinan (kepercayaan atas kebenaran ajaran ideologi tersebut), pengetahuan (pemahaman terhadap nilai-nilai yang terkandung di dalamnya), dan loyalitas (kesetiaan serta komitmen untuk memperjuangkan dan mewujudkannya). Selain itu, menurut Soerjanto Poespowardojo, struktur atau isi ideologi biasanya mengandung tiga unsur penting, yaitu mitos (ajaran optimistis bahwa tujuan pasti tercapai), loyalitas (keterlibatan peserta dan rasa tanggung jawab), dan program (langkah operasional untuk mewujudkan cita-cita tersebut).\n\nBagi suatu negara seperti Indonesia, ideologi tidak hanya berfungsi sebagai landasan sistem politik atau identitas nasional, tetapi juga berfungsi memberi arah dan tujuan hidup bersama, menjadi pedoman hidup, serta sebagai alat kritik dan evaluasi terhadap penyelenggaraan negara agar tetap berada di jalur cita-cita kemerdekaan.",
      "prompt": "Manakah di bawah ini yang merupakan salah satu fungsi utama ideologi bagi kehidupan berbangsa dan bernegara sesuai dengan uraian pada bacaan?",
      "options": [
        {
          "key": "A",
          "text": "Menyeragamkan seluruh adat istiadat dan bahasa daerah"
        },
        {
          "key": "B",
          "text": "Menyebabkan terjadinya persaingan bebas antarwarga"
        },
        {
          "key": "C",
          "text": "Menjadi alat kritik dan evaluasi terhadap penyelenggaraan negara"
        },
        {
          "key": "D",
          "text": "Menghapuskan semua bentuk perbedaan suku dan agama"
        },
        {
          "key": "E",
          "text": "Memberikan kekuasaan mutlak kepada golongan tertentu"
        }
      ],
      "answer": "C",
      "explanation": "Paragraf ketiga menyatakan bahwa ideologi berfungsi memberi arah dan tujuan hidup bersama, menjadi pedoman hidup, serta \"sebagai alat kritik dan evaluasi terhadap penyelenggaraan negara agar tetap berada di jalur cita-cita kemerdekaan\" (C)."
    },
    {
      "id": "pkn11-5",
      "number": 5,
      "type": "pg",
      "genre": "Ideologi Terbuka",
      "topic": "Makna Pancasila Ideologi Terbuka",
      "passage": "Dalam praktik ketatanegaraan Indonesia, Pancasila berkedudukan sebagai ideologi terbuka yang mampu menyesuaikan diri dengan dinamika perkembangan zaman tanpa kehilangan jati dirinya. Keterbukaan Pancasila mengandung pengertian bahwa nilai-nilai dasarnya bersifat tetap dan tidak boleh diubah, namun penjabaran serta pelaksanaannya dapat dikembangkan secara kreatif dan dinamis sesuai dengan kebutuhan masyarakat Indonesia yang terus berkembang. Keterbukaan ini terwujud melalui tiga dimensi utama yang saling melengkapi, yaitu dimensi idealitas, dimensi normatif, dan dimensi realistis.\n\nDimensi idealitas menekankan bahwa nilai-nilai dasar yang terkandung dalam Pancasila—seperti ketuhanan, kemanusiaan, persatuan, kerakyatan, dan keadilan—bersifat sistematis, rasional, dan menyeluruh sehingga mampu memberikan harapan serta optimisme bagi masa depan bangsa. Selanjutnya, dimensi normatif mengharuskan nilai-nilai dasar tersebut dijabarkan ke dalam sistem norma atau aturan hukum yang jelas, seperti Undang-Undang Dasar Negara Republik Indonesia Tahun 1945 dan peraturan perundang-undangan di bawahnya, agar memiliki daya ikat yang kuat. Sementara itu, dimensi realistis mencerminkan kemampuan Pancasila untuk hidup dan berakar dalam realitas kehidupan masyarakat sehari-hari, sehingga tidak sekadar menjadi utopi atau angan-angan belaka.\n\nMeskipun bersifat terbuka, keterbukaan Pancasila memiliki batas-batas yang tidak boleh dilanggar demi menjaga keutuhan Negara Kesatuan Republik Indonesia. Batas-batas tersebut mencakup stabilitas nasional yang dinamis, larangan terhadap ideologi marxisme, leninisme, dan komunisme, mencegah berkembangnya paham liberal yang ekstrem, larangan terhadap pandangan ekstrem yang menggelisahkan kehidupan masyarakat, serta penciptaan norma baru yang harus melalui kesepakatan bersama (konsensus). Dengan memahami dimensi dan batas keterbukaan ini, bangsa Indonesia diharapkan mampu menyaring pengaruh globalisasi secara bijaksana tanpa tercabut dari akar budayanya sendiri.",
      "prompt": "Berdasarkan teks bacaan di atas, makna utama dari kedudukan Pancasila sebagai ideologi terbuka adalah ....",
      "options": [
        {
          "key": "A",
          "text": "nilai-nilai dasar Pancasila dapat diubah sewaktu-waktu mengikuti kehendak penguasa"
        },
        {
          "key": "B",
          "text": "nilai dasar Pancasila bersifat tetap, sedangkan penjabarannya dikembangkan secara dinamis"
        },
        {
          "key": "C",
          "text": "Pancasila menerima seluruh ideologi asing agar Indonesia menjadi negara yang modern"
        },
        {
          "key": "D",
          "text": "pelaksanaan Pancasila tidak memerlukan aturan hukum yang mengikat masyarakat"
        },
        {
          "key": "E",
          "text": "Pancasila hanya berlaku bagi generasi perumus kemerdekaan dan bersifat statis"
        }
      ],
      "answer": "B",
      "explanation": "Paragraf pertama bacaan menjelaskan bahwa keterbukaan Pancasila berarti nilai-nilai dasarnya bersifat tetap dan tidak boleh diubah, namun penjabaran serta pelaksanaannya dapat dikembangkan secara kreatif dan dinamis sesuai kebutuhan zaman (B)."
    },
    {
      "id": "pkn11-6",
      "number": 6,
      "type": "pg",
      "genre": "Ideologi Terbuka",
      "topic": "Dimensi Normatif Pancasila",
      "passage": "Dalam praktik ketatanegaraan Indonesia, Pancasila berkedudukan sebagai ideologi terbuka yang mampu menyesuaikan diri dengan dinamika perkembangan zaman tanpa kehilangan jati dirinya. Keterbukaan Pancasila mengandung pengertian bahwa nilai-nilai dasarnya bersifat tetap dan tidak boleh diubah, namun penjabaran serta pelaksanaannya dapat dikembangkan secara kreatif dan dinamis sesuai dengan kebutuhan masyarakat Indonesia yang terus berkembang. Keterbukaan ini terwujud melalui tiga dimensi utama yang saling melengkapi, yaitu dimensi idealitas, dimensi normatif, dan dimensi realistis.\n\nDimensi idealitas menekankan bahwa nilai-nilai dasar yang terkandung dalam Pancasila—seperti ketuhanan, kemanusiaan, persatuan, kerakyatan, dan keadilan—bersifat sistematis, rasional, dan menyeluruh sehingga mampu memberikan harapan serta optimisme bagi masa depan bangsa. Selanjutnya, dimensi normatif mengharuskan nilai-nilai dasar tersebut dijabarkan ke dalam sistem norma atau aturan hukum yang jelas, seperti Undang-Undang Dasar Negara Republik Indonesia Tahun 1945 dan peraturan perundang-undangan di bawahnya, agar memiliki daya ikat yang kuat. Sementara itu, dimensi realistis mencerminkan kemampuan Pancasila untuk hidup dan berakar dalam realitas kehidupan masyarakat sehari-hari, sehingga tidak sekadar menjadi utopi atau angan-angan belaka.\n\nMeskipun bersifat terbuka, keterbukaan Pancasila memiliki batas-batas yang tidak boleh dilanggar demi menjaga keutuhan Negara Kesatuan Republik Indonesia. Batas-batas tersebut mencakup stabilitas nasional yang dinamis, larangan terhadap ideologi marxisme, leninisme, dan komunisme, mencegah berkembangnya paham liberal yang ekstrem, larangan terhadap pandangan ekstrem yang menggelisahkan kehidupan masyarakat, serta penciptaan norma baru yang harus melalui kesepakatan bersama (konsensus). Dengan memahami dimensi dan batas keterbukaan ini, bangsa Indonesia diharapkan mampu menyaring pengaruh globalisasi secara bijaksana tanpa tercabut dari akar budayanya sendiri.",
      "prompt": "Penjabaran nilai-nilai dasar Pancasila ke dalam Undang-Undang Dasar NRI Tahun 1945 dan berbagai peraturan perundang-undangan lainnya merupakan perwujudan dari ....",
      "options": [
        {
          "key": "A",
          "text": "dimensi idealitas"
        },
        {
          "key": "B",
          "text": "dimensi realistis"
        },
        {
          "key": "C",
          "text": "dimensi normatif"
        },
        {
          "key": "D",
          "text": "dimensi historis"
        },
        {
          "key": "E",
          "text": "dimensi kultural"
        }
      ],
      "answer": "C",
      "explanation": "Teks menyatakan secara langsung: \"dimensi normatif mengharuskan nilai-nilai dasar tersebut dijabarkan ke dalam sistem norma atau aturan hukum yang jelas, seperti UUD NRI Tahun 1945 dan peraturan perundang-undangan di bawahnya\" (C). Dimensi idealitas berkaitan dengan harapan/cita-cita rasional, sedangkan realistis dengan praktik nyata di masyarakat."
    },
    {
      "id": "pkn11-7",
      "number": 7,
      "type": "pg",
      "genre": "Ideologi Terbuka",
      "topic": "Dimensi Realistis Pancasila",
      "passage": "Dalam praktik ketatanegaraan Indonesia, Pancasila berkedudukan sebagai ideologi terbuka yang mampu menyesuaikan diri dengan dinamika perkembangan zaman tanpa kehilangan jati dirinya. Keterbukaan Pancasila mengandung pengertian bahwa nilai-nilai dasarnya bersifat tetap dan tidak boleh diubah, namun penjabaran serta pelaksanaannya dapat dikembangkan secara kreatif dan dinamis sesuai dengan kebutuhan masyarakat Indonesia yang terus berkembang. Keterbukaan ini terwujud melalui tiga dimensi utama yang saling melengkapi, yaitu dimensi idealitas, dimensi normatif, dan dimensi realistis.\n\nDimensi idealitas menekankan bahwa nilai-nilai dasar yang terkandung dalam Pancasila—seperti ketuhanan, kemanusiaan, persatuan, kerakyatan, dan keadilan—bersifat sistematis, rasional, dan menyeluruh sehingga mampu memberikan harapan serta optimisme bagi masa depan bangsa. Selanjutnya, dimensi normatif mengharuskan nilai-nilai dasar tersebut dijabarkan ke dalam sistem norma atau aturan hukum yang jelas, seperti Undang-Undang Dasar Negara Republik Indonesia Tahun 1945 dan peraturan perundang-undangan di bawahnya, agar memiliki daya ikat yang kuat. Sementara itu, dimensi realistis mencerminkan kemampuan Pancasila untuk hidup dan berakar dalam realitas kehidupan masyarakat sehari-hari, sehingga tidak sekadar menjadi utopi atau angan-angan belaka.\n\nMeskipun bersifat terbuka, keterbukaan Pancasila memiliki batas-batas yang tidak boleh dilanggar demi menjaga keutuhan Negara Kesatuan Republik Indonesia. Batas-batas tersebut mencakup stabilitas nasional yang dinamis, larangan terhadap ideologi marxisme, leninisme, dan komunisme, mencegah berkembangnya paham liberal yang ekstrem, larangan terhadap pandangan ekstrem yang menggelisahkan kehidupan masyarakat, serta penciptaan norma baru yang harus melalui kesepakatan bersama (konsensus). Dengan memahami dimensi dan batas keterbukaan ini, bangsa Indonesia diharapkan mampu menyaring pengaruh globalisasi secara bijaksana tanpa tercabut dari akar budayanya sendiri.",
      "prompt": "Agar ideologi Pancasila tidak sekadar menjadi angan-angan atau utopi belaka, Pancasila harus memiliki dimensi realistis yang berarti ....",
      "options": [
        {
          "key": "A",
          "text": "nilai-nilai dasarnya disusun secara sistematis dan rasional oleh para pendiri bangsa"
        },
        {
          "key": "B",
          "text": "aturan hukumnya harus dibuat seketat mungkin untuk membatasi ruang gerak warga"
        },
        {
          "key": "C",
          "text": "mampu mencerminkan dan berakar dalam realitas kehidupan masyarakat sehari-hari"
        },
        {
          "key": "D",
          "text": "dapat digantikan dengan ideologi lain apabila sudah tidak sesuai dengan tren global"
        },
        {
          "key": "E",
          "text": "memberikan harapan yang tinggi meskipun sulit diterapkan dalam kehidupan nyata"
        }
      ],
      "answer": "C",
      "explanation": "Sesuai paragraf kedua bacaan, \"dimensi realistis mencerminkan kemampuan Pancasila untuk hidup dan berakar dalam realitas kehidupan masyarakat sehari-hari, sehingga tidak sekadar menjadi utopi atau angan-angan belaka\" (C)."
    },
    {
      "id": "pkn11-8",
      "number": 8,
      "type": "pg",
      "genre": "Nilai Pancasila",
      "topic": "Nilai Dasar, Instrumental, Praksis",
      "passage": "Transformasi Digital Desa dan Semangat Gotong Royong di Era Modern\n\nDesa Sukamaju dikenal sebagai salah satu desa wisata yang memiliki keragaman latar belakang suku dan agama. Dalam beberapa tahun terakhir, pemerintah desa berupaya meningkatkan kesejahteraan warga melalui digitalisasi layanan publik dan pengembangan UMKM berbasis ekonomi kreatif. Program ini berlandaskan pada komitmen untuk mewujudkan keadilan sosial serta memajukan kesejahteraan umum bagi seluruh lapisan masyarakat tanpa terkecuali, sebagaimana cita-cita luhur bangsa Indonesia.\n\nUntuk menjamin keberlangsungan program tersebut agar memiliki payung hukum yang jelas, Badan Permusyawaratan Desa (BPD) bersama Kepala Desa menyusun Peraturan Desa (Perdes) tentang Pengelolaan Badan Usaha Milik Desa (BUMDes) Digital. Penyusunan Perdes ini merujuk pada Undang-Undang Nomor 6 Tahun 2014 tentang Desa serta amanat Pasal 33 UUD NRI Tahun 1945 yang menegaskan bahwa perekonomian disusun sebagai usaha bersama berdasar atas asas kekeluargaan.\n\nDalam pelaksanaannya di lapangan, warga Desa Sukamaju menunjukkan partisipasi yang sangat tinggi. Para pemuda karang taruna secara sukarela mengadakan pelatihan pemasaran digital bagi pelaku UMKM lansia setiap akhir pekan. Selain itu, ketika terjadi perbedaan pendapat mengenai penentuan lokasi menara pemancar sinyal internet, warga menggelar musyawarah desa yang dihadiri oleh seluruh perwakilan RT dan tokoh agama. Keputusan akhirnya diambil secara mufakat dengan menempatkan menara di tanah kas desa yang jauh dari tempat ibadah maupun permukiman padat, sehingga tidak mengganggu kenyamanan warga dan tetap menjaga kerukunan antarumat beragama.",
      "prompt": "Penyusunan Peraturan Desa (Perdes) tentang Pengelolaan BUMDes Digital yang merujuk pada UU Nomor 6 Tahun 2014 dan Pasal 33 UUD NRI Tahun 1945 merupakan wujud implementasi nilai ideologi Pancasila pada aspek ....",
      "options": [
        {
          "key": "A",
          "text": "Nilai dasar, karena berkaitan langsung dengan hakikat sila kelima Pancasila"
        },
        {
          "key": "B",
          "text": "Nilai instrumental, karena menjabarkan nilai dasar ke dalam bentuk peraturan perundang-undangan"
        },
        {
          "key": "C",
          "text": "Nilai praksis, karena merupakan hasil kesepakatan warga dalam kehidupan sehari-hari"
        },
        {
          "key": "D",
          "text": "Nilai idealitas, karena menggambarkan harapan masa depan masyarakat Desa Sukamaju"
        },
        {
          "key": "E",
          "text": "Nilai realitas, karena bersumber dari budaya asli yang hidup di tengah masyarakat desa"
        }
      ],
      "answer": "B",
      "explanation": "Perdes, Undang-Undang, dan pasal UUD merupakan bentuk aturan hukum tertulis/kebijakan resmi yang menjabarkan nilai dasar Pancasila agar operasional. Penjabaran nilai dasar ke dalam peraturan perundang-undangan disebut nilai instrumental (B)."
    },
    {
      "id": "pkn11-9",
      "number": 9,
      "type": "pg",
      "genre": "Nilai Pancasila",
      "topic": "Aktualisasi Nilai Praksis",
      "passage": "Transformasi Digital Desa dan Semangat Gotong Royong di Era Modern\n\nDesa Sukamaju dikenal sebagai salah satu desa wisata yang memiliki keragaman latar belakang suku dan agama. Dalam beberapa tahun terakhir, pemerintah desa berupaya meningkatkan kesejahteraan warga melalui digitalisasi layanan publik dan pengembangan UMKM berbasis ekonomi kreatif. Program ini berlandaskan pada komitmen untuk mewujudkan keadilan sosial serta memajukan kesejahteraan umum bagi seluruh lapisan masyarakat tanpa terkecuali, sebagaimana cita-cita luhur bangsa Indonesia.\n\nUntuk menjamin keberlangsungan program tersebut agar memiliki payung hukum yang jelas, Badan Permusyawaratan Desa (BPD) bersama Kepala Desa menyusun Peraturan Desa (Perdes) tentang Pengelolaan Badan Usaha Milik Desa (BUMDes) Digital. Penyusunan Perdes ini merujuk pada Undang-Undang Nomor 6 Tahun 2014 tentang Desa serta amanat Pasal 33 UUD NRI Tahun 1945 yang menegaskan bahwa perekonomian disusun sebagai usaha bersama berdasar atas asas kekeluargaan.\n\nDalam pelaksanaannya di lapangan, warga Desa Sukamaju menunjukkan partisipasi yang sangat tinggi. Para pemuda karang taruna secara sukarela mengadakan pelatihan pemasaran digital bagi pelaku UMKM lansia setiap akhir pekan. Selain itu, ketika terjadi perbedaan pendapat mengenai penentuan lokasi menara pemancar sinyal internet, warga menggelar musyawarah desa yang dihadiri oleh seluruh perwakilan RT dan tokoh agama. Keputusan akhirnya diambil secara mufakat dengan menempatkan menara di tanah kas desa yang jauh dari tempat ibadah maupun permukiman padat, sehingga tidak mengganggu kenyamanan warga dan tetap menjaga kerukunan antarumat beragama.",
      "prompt": "Perhatikan peristiwa penyelesaian perbedaan pendapat mengenai lokasi menara pemancar sinyal internet pada paragraf ketiga. Analisis yang paling tepat mengenai hubungan antara nilai dasar, instrumental, dan praksis dalam peristiwa tersebut adalah ....",
      "options": [
        {
          "key": "A",
          "text": "Musyawarah mufakat merupakan nilai instrumental yang dijabarkan melalui Perdes tentang lokasi menara sinyal"
        },
        {
          "key": "B",
          "text": "Keputusan menempatkan menara jauh dari tempat ibadah adalah nilai dasar yang bersifat mutlak dan tidak dapat diubah"
        },
        {
          "key": "C",
          "text": "Nilai dasar kerakyatan dan ketuhanan diaktualisasikan menjadi nilai praksis melalui musyawarah mufakat yang menghormati toleransi beragama"
        },
        {
          "key": "D",
          "text": "Penggunaan tanah kas desa untuk menara pemancar merupakan bentuk nilai dasar yang bertentangan dengan nilai praksis masyarakat"
        },
        {
          "key": "E",
          "text": "Peran tokoh agama dan ketua RT dalam rapat desa menunjukkan bahwa nilai instrumental lebih tinggi kedudukannya daripada nilai dasar"
        }
      ],
      "answer": "C",
      "explanation": "Dalam kehidupan sehari-hari (nilai praksis), warga mempraktikkan musyawarah mufakat (aktualisasi sila ke-4: kerakyatan) dan menempatkan menara jauh dari tempat ibadah demi menjaga kerukunan antarumat beragama (aktualisasi sila ke-1: ketuhanan dan sila ke-3). Musyawarah di lapangan adalah nilai praksis, sedangkan nilai dasar tetap berada di kedudukan paling tinggi."
    },
    {
      "id": "pkn11-10",
      "number": 10,
      "type": "pg",
      "genre": "Nilai Pancasila",
      "topic": "Fungsi Regulasi / Nilai Instrumental",
      "passage": "Transformasi Digital Desa dan Semangat Gotong Royong di Era Modern\n\nDesa Sukamaju dikenal sebagai salah satu desa wisata yang memiliki keragaman latar belakang suku dan agama. Dalam beberapa tahun terakhir, pemerintah desa berupaya meningkatkan kesejahteraan warga melalui digitalisasi layanan publik dan pengembangan UMKM berbasis ekonomi kreatif. Program ini berlandaskan pada komitmen untuk mewujudkan keadilan sosial serta memajukan kesejahteraan umum bagi seluruh lapisan masyarakat tanpa terkecuali, sebagaimana cita-cita luhur bangsa Indonesia.\n\nUntuk menjamin keberlangsungan program tersebut agar memiliki payung hukum yang jelas, Badan Permusyawaratan Desa (BPD) bersama Kepala Desa menyusun Peraturan Desa (Perdes) tentang Pengelolaan Badan Usaha Milik Desa (BUMDes) Digital. Penyusunan Perdes ini merujuk pada Undang-Undang Nomor 6 Tahun 2014 tentang Desa serta amanat Pasal 33 UUD NRI Tahun 1945 yang menegaskan bahwa perekonomian disusun sebagai usaha bersama berdasar atas asas kekeluargaan.\n\nDalam pelaksanaannya di lapangan, warga Desa Sukamaju menunjukkan partisipasi yang sangat tinggi. Para pemuda karang taruna secara sukarela mengadakan pelatihan pemasaran digital bagi pelaku UMKM lansia setiap akhir pekan. Selain itu, ketika terjadi perbedaan pendapat mengenai penentuan lokasi menara pemancar sinyal internet, warga menggelar musyawarah desa yang dihadiri oleh seluruh perwakilan RT dan tokoh agama. Keputusan akhirnya diambil secara mufakat dengan menempatkan menara di tanah kas desa yang jauh dari tempat ibadah maupun permukiman padat, sehingga tidak mengganggu kenyamanan warga dan tetap menjaga kerukunan antarumat beragama.",
      "prompt": "Apabila pemerintah Desa Sukamaju tidak menyusun Peraturan Desa (Perdes) sebagai landasan pengelolaan BUMDes Digital, dampak yang paling mungkin terjadi ditinjau dari dimensi nilai ideologi Pancasila adalah ....",
      "options": [
        {
          "key": "A",
          "text": "Nilai dasar Pancasila akan hilang karena tidak ada lagi semangat gotong royong di kalangan pemuda"
        },
        {
          "key": "B",
          "text": "Nilai praksis di lapangan berpotensi kehilangan arah dan kepastian hukum karena tidak adanya penjabaran nilai instrumental"
        },
        {
          "key": "C",
          "text": "Nilai instrumental akan menggantikan kedudukan nilai dasar sebagai sumber dari segala sumber hukum di desa"
        },
        {
          "key": "D",
          "text": "Masyarakat tidak dapat lagi melaksanakan musyawarah mufakat karena belum diatur dalam undang-undang"
        },
        {
          "key": "E",
          "text": "Nilai ketuhanan dan kemanusiaan tidak akan berlaku dalam kegiatan ekonomi kreatif berbasis digital"
        }
      ],
      "answer": "B",
      "explanation": "Nilai instrumental (seperti Perdes) berfungsi sebagai jembatan aturan main agar nilai dasar dapat dilaksanakan secara tertib. Tanpa adanya penjabaran nilai instrumental, pelaksanaan di lapangan (nilai praksis) kehilangan arah dan kepastian hukum sehingga rawan konflik atau penyalahgunaan wewenang (B)."
    },
    {
      "id": "pkn11-11",
      "number": 11,
      "type": "pg",
      "genre": "Perwujudan Pancasila",
      "topic": "Bidang Politik & Pemerintahan",
      "passage": "Pancasila sebagai ideologi nasional bangsa Indonesia bukan merupakan ideologi yang statis atau tertutup, melainkan ideologi yang terbuka dan dinamis. Sifat terbuka ini mengandung arti bahwa Pancasila mampu beradaptasi dengan perkembangan zaman, ilmu pengetahuan, teknologi, serta dinamika sosial masyarakat tanpa harus kehilangan nilai-nilai dasarnya. Perwujudan nilai-nilai Pancasila dapat dilihat secara nyata dalam berbagai bidang kehidupan bermasyarakat, berbangsa, dan bernegara.\n\nDalam bidang politik dan hukum, perwujudan ini tampak pada sistem demokrasi yang menjunjung tinggi musyawarah mufakat serta pengembangan lembaga-lembaga negara yang sesuai dengan UUD NRI Tahun 1945. Di bidang ekonomi, sistem yang dikembangkan bukan merujuk pada kapitalisme bebas maupun etatisme penuh, melainkan sistem ekonomi kerakyatan yang berasaskan kekeluargaan (Koperasi) sebagaimana diamanatkan Sila Keadilan Sosial. Sementara itu, di bidang sosial budaya, nilai-nilai kemanusiaan dan persatuan diwujudkan melalui sikap saling menghormati keragaman suku, agama, ras, dan antar-golongan (SARA), serta melestarikan budaya bangsa di tengah arus globalisasi. Terakhir, dalam bidang pertahanan dan keamanan, kesadaran bela negara dan sistem pertahanan keamanan rakyat semesta (Sishankamrata) menjadi wujud nyata keterlibatan masyarakat menjaga kedaulatan bangsa. Tantangan modern seperti arus informasi digital, individualisme, dan radikalisme menuntut masyarakat untuk terus mengaktualisasikan nilai-nilai Pancasila tersebut agar tidak tergerus zaman.",
      "prompt": "(Bidang Politik & Demokrasi)\nBerdasarkan bacaan di atas, salah satu bentuk perwujudan nilai Pancasila dalam bidang politik dan pemerintahan adalah...",
      "options": [
        {
          "key": "A",
          "text": "Menerapkan sistem pemilihan umum satu partai demi stabilitas mutlak"
        },
        {
          "key": "B",
          "text": "Mengembangkan sistem demokrasi yang menjunjung tinggi musyawarah mufakat"
        },
        {
          "key": "C",
          "text": "Menyerahkan seluruh kebijakan strategis langsung kepada keputusan presiden"
        },
        {
          "key": "D",
          "text": "Menghapuskan lembaga perwakilan rakyat agar proses kerja lebih cepat"
        },
        {
          "key": "E",
          "text": "Menggunakan sistem politik liberal tanpa batasan norma sosial"
        }
      ],
      "answer": "B",
      "explanation": "Paragraf kedua bacaan menjelaskan bahwa di bidang politik dan hukum, perwujudan Pancasila tampak pada pengembangan demokrasi yang menjunjung tinggi musyawarah mufakat serta pengembangan lembaga negara sesuai UUD NRI Tahun 1945 (B)."
    },
    {
      "id": "pkn11-12",
      "number": 12,
      "type": "pg",
      "genre": "Perwujudan Pancasila",
      "topic": "Sifat Ideologi Pancasila",
      "passage": "Pancasila sebagai ideologi nasional bangsa Indonesia bukan merupakan ideologi yang statis atau tertutup, melainkan ideologi yang terbuka dan dinamis. Sifat terbuka ini mengandung arti bahwa Pancasila mampu beradaptasi dengan perkembangan zaman, ilmu pengetahuan, teknologi, serta dinamika sosial masyarakat tanpa harus kehilangan nilai-nilai dasarnya. Perwujudan nilai-nilai Pancasila dapat dilihat secara nyata dalam berbagai bidang kehidupan bermasyarakat, berbangsa, dan bernegara.\n\nDalam bidang politik dan hukum, perwujudan ini tampak pada sistem demokrasi yang menjunjung tinggi musyawarah mufakat serta pengembangan lembaga-lembaga negara yang sesuai dengan UUD NRI Tahun 1945. Di bidang ekonomi, sistem yang dikembangkan bukan merujuk pada kapitalisme bebas maupun etatisme penuh, melainkan sistem ekonomi kerakyatan yang berasaskan kekeluargaan (Koperasi) sebagaimana diamanatkan Sila Keadilan Sosial. Sementara itu, di bidang sosial budaya, nilai-nilai kemanusiaan dan persatuan diwujudkan melalui sikap saling menghormati keragaman suku, agama, ras, dan antar-golongan (SARA), serta melestarikan budaya bangsa di tengah arus globalisasi. Terakhir, dalam bidang pertahanan dan keamanan, kesadaran bela negara dan sistem pertahanan keamanan rakyat semesta (Sishankamrata) menjadi wujud nyata keterlibatan masyarakat menjaga kedaulatan bangsa. Tantangan modern seperti arus informasi digital, individualisme, dan radikalisme menuntut masyarakat untuk terus mengaktualisasikan nilai-nilai Pancasila tersebut agar tidak tergerus zaman.",
      "prompt": "(Sifat Ideologi Pancasila)\nPancasila disebut sebagai ideologi yang terbuka dan dinamis karena...",
      "options": [
        {
          "key": "A",
          "text": "Nilai-nilainya dapat diubah total mengikuti tren budaya luar yang sedang viral"
        },
        {
          "key": "B",
          "text": "Mampu beradaptasi dengan perkembangan zaman dan teknologi tanpa kehilangan nilai dasarnya"
        },
        {
          "key": "C",
          "text": "Bersifat kaku dan tidak boleh disesuaikan dengan kondisi masyarakat modern"
        },
        {
          "key": "D",
          "text": "Hanya mengatur kehidupan warga negara di bidang ibadah keagamaan saja"
        },
        {
          "key": "E",
          "text": "Merupakan adopsi langsung dari ideologi negara-negara barat pada era kolonial"
        }
      ],
      "answer": "B",
      "explanation": "Paragraf pertama menegaskan bahwa sifat terbuka Pancasila berarti mampu beradaptasi dengan perkembangan zaman, ilmu pengetahuan, teknologi, serta dinamika sosial masyarakat tanpa kehilangan nilai-nilai dasarnya (B)."
    },
    {
      "id": "pkn11-13",
      "number": 13,
      "type": "pg",
      "genre": "Perwujudan Pancasila",
      "topic": "Bidang Pertahanan dan Keamanan",
      "passage": "Pancasila sebagai ideologi nasional bangsa Indonesia bukan merupakan ideologi yang statis atau tertutup, melainkan ideologi yang terbuka dan dinamis. Sifat terbuka ini mengandung arti bahwa Pancasila mampu beradaptasi dengan perkembangan zaman, ilmu pengetahuan, teknologi, serta dinamika sosial masyarakat tanpa harus kehilangan nilai-nilai dasarnya. Perwujudan nilai-nilai Pancasila dapat dilihat secara nyata dalam berbagai bidang kehidupan bermasyarakat, berbangsa, dan bernegara.\n\nDalam bidang politik dan hukum, perwujudan ini tampak pada sistem demokrasi yang menjunjung tinggi musyawarah mufakat serta pengembangan lembaga-lembaga negara yang sesuai dengan UUD NRI Tahun 1945. Di bidang ekonomi, sistem yang dikembangkan bukan merujuk pada kapitalisme bebas maupun etatisme penuh, melainkan sistem ekonomi kerakyatan yang berasaskan kekeluargaan (Koperasi) sebagaimana diamanatkan Sila Keadilan Sosial. Sementara itu, di bidang sosial budaya, nilai-nilai kemanusiaan dan persatuan diwujudkan melalui sikap saling menghormati keragaman suku, agama, ras, dan antar-golongan (SARA), serta melestarikan budaya bangsa di tengah arus globalisasi. Terakhir, dalam bidang pertahanan dan keamanan, kesadaran bela negara dan sistem pertahanan keamanan rakyat semesta (Sishankamrata) menjadi wujud nyata keterlibatan masyarakat menjaga kedaulatan bangsa. Tantangan modern seperti arus informasi digital, individualisme, dan radikalisme menuntut masyarakat untuk terus mengaktualisasikan nilai-nilai Pancasila tersebut agar tidak tergerus zaman.",
      "prompt": "(Bidang Pertahanan dan Keamanan)\nDalam sistem pertahanan dan keamanan negara, bentuk perwujudan keterlibatan seluruh masyarakat Indonesia yang sesuai dengan semangat Pancasila dikenal dengan istilah...",
      "options": [
        {
          "key": "A",
          "text": "Politik luar negeri bebas aktif"
        },
        {
          "key": "B",
          "text": "Sistem Pertahanan Keamanan Rakyat Semesta (Sishankamrata)"
        },
        {
          "key": "C",
          "text": "Sentralisasi militer mutlak"
        },
        {
          "key": "D",
          "text": "Pakta pertahanan regional tertutup"
        },
        {
          "key": "E",
          "text": "Delegasi keamanan kepada pihak asing"
        }
      ],
      "answer": "B",
      "explanation": "Dalam bidang pertahanan dan keamanan (Pasal 30 UUD NRI 1945 dan bacaan di atas), wujud nyata keterlibatan seluruh warga negara menjaga kedaulatan bangsa adalah Sistem Pertahanan dan Keamanan Rakyat Semesta atau Sishankamrata (B)."
    },
    {
      "id": "pkn11-14",
      "number": 14,
      "type": "pg",
      "genre": "Peraturan Perundang-undangan",
      "topic": "Penetapan Perppu",
      "passage": "Dalam negara hukum seperti Indonesia, penyelenggaraan pemerintahan dan kehidupan bermasyarakat diatur melalui sistem peraturan perundang-undangan yang tersusun secara hierarkis. Hierarki ini ditegaskan dalam Pasal 7 ayat (1) Undang-Undang Nomor 12 Tahun 2011 tentang Pembentukan Peraturan Perundang-undangan (yang telah diubah terakhir dengan UU Nomor 13 Tahun 2022). Tata urutan tersebut dimulai dari Undang-Undang Dasar Negara Republik Indonesia Tahun 1945 (UUD NRI Tahun 1945) sebagai hukum dasar tertinggi, diikuti oleh Ketetapan Majelis Permusyawaratan Rakyat (Tap MPR), Undang-Undang (UU) atau Peraturan Pemerintah Pengganti Undang-Undang (Perppu), Peraturan Pemerintah (PP), Peraturan Presiden (Perpres), Peraturan Daerah Provinsi (Perda Provinsi), hingga Peraturan Daerah Kabupaten/Kota (Perda Kabupaten/Kota).\n\nSetiap produk hukum tersebut ditetapkan oleh lembaga yang memiliki kewenangan konstitusional berbeda. UUD NRI Tahun 1945 diubah dan ditetapkan oleh MPR. Undang-Undang dibentuk oleh Dewan Perwakilan Rakyat (DPR) dengan persetujuan bersama Presiden. Namun, dalam hal ihwal kegentingan yang memaksa, Presiden berhak menetapkan Perppu secara sepihak tanpa persetujuan DPR terlebih dahulu. Mekanisme penerapan Perppu ini memiliki batas waktu tertentu; Perppu wajib diajukan ke DPR dalam persidangan yang berikut untuk mendapatkan persetujuan. Jika DPR menyetujuinya, Perppu tersebut ditetapkan menjadi Undang-Undang. Sebaliknya, jika ditolak oleh DPR, Perppu tersebut harus dicabut dan dinyatakan tidak berlaku.\n\nSementara itu, untuk menjalankan Undang-Undang sebagaimana mestinya, Presiden menetapkan Peraturan Pemerintah (PP) dan Peraturan Presiden (Perpres). Pada tingkat daerah, Peraturan Daerah Provinsi dibentuk oleh Dewan Perwakilan Rakyat Daerah (DPRD) Provinsi dengan persetujuan bersama Gubernur, sedangkan Peraturan Daerah Kabupaten/Kota dibentuk oleh DPRD Kabupaten/Kota dengan persetujuan bersama Bupati atau Wali Kota. Seluruh peraturan di bawah undang-undang tidak boleh bertentangan dengan peraturan yang lebih tinggi sesuai asas lex superior derogat legi inferiori. Apabila terjadi pertentangan secara materiil, masyarakat atau pihak yang dirugikan dapat mengajukan uji materiil (judicial review) ke Mahkamah Agung untuk peraturan di bawah UU, atau ke Mahkamah Konstitusi apabila sebuah Undang-Undang dinilai bertentangan dengan UUD NRI Tahun 1945.",
      "prompt": "Berdasarkan bacaan di atas, apabila terjadi kekosongan hukum dalam situasi darurat nasional atau keadaan genting yang memaksa, lembaga yang berwenang menetapkan peraturan setingkat Undang-Undang secara cepat tanpa menunggu persidangan parlemen adalah ....",
      "options": [
        {
          "key": "A",
          "text": "Majelis Permusyawaratan Rakyat melalui Ketetapan MPR"
        },
        {
          "key": "B",
          "text": "Dewan Perwakilan Rakyat melalui Undang-Undang Darurat"
        },
        {
          "key": "C",
          "text": "Presiden melalui Peraturan Pemerintah Pengganti Undang-Undang"
        },
        {
          "key": "D",
          "text": "Mahkamah Konstitusi melalui putusan uji materiil"
        },
        {
          "key": "E",
          "text": "Presiden bersama DPR melalui Peraturan Pemerintah"
        }
      ],
      "answer": "C",
      "explanation": "Sesuai Pasal 22 UUD NRI Tahun 1945 dan paragraf kedua bacaan: dalam hal ihwal kegentingan yang memaksa, Presiden berhak menetapkan Peraturan Pemerintah Pengganti Undang-Undang (Perppu) tanpa menunggu persetujuan DPR terlebih dahulu (C)."
    },
    {
      "id": "pkn11-15",
      "number": 15,
      "type": "pg",
      "genre": "Peraturan Perundang-undangan",
      "topic": "Mekanisme Persetujuan Perppu",
      "passage": "Dalam negara hukum seperti Indonesia, penyelenggaraan pemerintahan dan kehidupan bermasyarakat diatur melalui sistem peraturan perundang-undangan yang tersusun secara hierarkis. Hierarki ini ditegaskan dalam Pasal 7 ayat (1) Undang-Undang Nomor 12 Tahun 2011 tentang Pembentukan Peraturan Perundang-undangan (yang telah diubah terakhir dengan UU Nomor 13 Tahun 2022). Tata urutan tersebut dimulai dari Undang-Undang Dasar Negara Republik Indonesia Tahun 1945 (UUD NRI Tahun 1945) sebagai hukum dasar tertinggi, diikuti oleh Ketetapan Majelis Permusyawaratan Rakyat (Tap MPR), Undang-Undang (UU) atau Peraturan Pemerintah Pengganti Undang-Undang (Perppu), Peraturan Pemerintah (PP), Peraturan Presiden (Perpres), Peraturan Daerah Provinsi (Perda Provinsi), hingga Peraturan Daerah Kabupaten/Kota (Perda Kabupaten/Kota).\n\nSetiap produk hukum tersebut ditetapkan oleh lembaga yang memiliki kewenangan konstitusional berbeda. UUD NRI Tahun 1945 diubah dan ditetapkan oleh MPR. Undang-Undang dibentuk oleh Dewan Perwakilan Rakyat (DPR) dengan persetujuan bersama Presiden. Namun, dalam hal ihwal kegentingan yang memaksa, Presiden berhak menetapkan Perppu secara sepihak tanpa persetujuan DPR terlebih dahulu. Mekanisme penerapan Perppu ini memiliki batas waktu tertentu; Perppu wajib diajukan ke DPR dalam persidangan yang berikut untuk mendapatkan persetujuan. Jika DPR menyetujuinya, Perppu tersebut ditetapkan menjadi Undang-Undang. Sebaliknya, jika ditolak oleh DPR, Perppu tersebut harus dicabut dan dinyatakan tidak berlaku.\n\nSementara itu, untuk menjalankan Undang-Undang sebagaimana mestinya, Presiden menetapkan Peraturan Pemerintah (PP) dan Peraturan Presiden (Perpres). Pada tingkat daerah, Peraturan Daerah Provinsi dibentuk oleh Dewan Perwakilan Rakyat Daerah (DPRD) Provinsi dengan persetujuan bersama Gubernur, sedangkan Peraturan Daerah Kabupaten/Kota dibentuk oleh DPRD Kabupaten/Kota dengan persetujuan bersama Bupati atau Wali Kota. Seluruh peraturan di bawah undang-undang tidak boleh bertentangan dengan peraturan yang lebih tinggi sesuai asas lex superior derogat legi inferiori. Apabila terjadi pertentangan secara materiil, masyarakat atau pihak yang dirugikan dapat mengajukan uji materiil (judicial review) ke Mahkamah Agung untuk peraturan di bawah UU, atau ke Mahkamah Konstitusi apabila sebuah Undang-Undang dinilai bertentangan dengan UUD NRI Tahun 1945.",
      "prompt": "Mekanisme penerapan Peraturan Pemerintah Pengganti Undang-Undang (Perppu) memiliki syarat konstitusional yang ketat setelah ditetapkan. Apa konsekuensi hukum apabila dalam masa persidangan berikutnya DPR menolak Rancangan Undang-Undang tentang penetapan Perppu tersebut?",
      "options": [
        {
          "key": "A",
          "text": "Perppu tetap berlaku selama satu tahun hingga kondisi negara kembali normal"
        },
        {
          "key": "B",
          "text": "Presiden dapat mengeluarkan Perppu baru dengan substansi yang sama persis"
        },
        {
          "key": "C",
          "text": "Perppu tersebut otomatis berubah status menjadi Peraturan Pemerintah"
        },
        {
          "key": "D",
          "text": "Perppu tersebut harus dicabut dan dinyatakan tidak lagi berlaku"
        },
        {
          "key": "E",
          "text": "Mahkamah Konstitusi akan mengambil alih kewenangan untuk mengesahkannya"
        }
      ],
      "answer": "D",
      "explanation": "Pasal 22 ayat (3) UUD NRI Tahun 1945 dan bacaan menjelaskan bahwa jika Perppu yang diajukan dalam masa persidangan berikutnya tidak mendapat persetujuan (ditolak) DPR, maka Perppu tersebut harus dicabut dan dinyatakan tidak berlaku (D)."
    },
    {
      "id": "pkn11-16",
      "number": 16,
      "type": "pg",
      "genre": "Peraturan Perundang-undangan",
      "topic": "Fungsi Peraturan Pemerintah (PP)",
      "passage": "Dalam negara hukum seperti Indonesia, penyelenggaraan pemerintahan dan kehidupan bermasyarakat diatur melalui sistem peraturan perundang-undangan yang tersusun secara hierarkis. Hierarki ini ditegaskan dalam Pasal 7 ayat (1) Undang-Undang Nomor 12 Tahun 2011 tentang Pembentukan Peraturan Perundang-undangan (yang telah diubah terakhir dengan UU Nomor 13 Tahun 2022). Tata urutan tersebut dimulai dari Undang-Undang Dasar Negara Republik Indonesia Tahun 1945 (UUD NRI Tahun 1945) sebagai hukum dasar tertinggi, diikuti oleh Ketetapan Majelis Permusyawaratan Rakyat (Tap MPR), Undang-Undang (UU) atau Peraturan Pemerintah Pengganti Undang-Undang (Perppu), Peraturan Pemerintah (PP), Peraturan Presiden (Perpres), Peraturan Daerah Provinsi (Perda Provinsi), hingga Peraturan Daerah Kabupaten/Kota (Perda Kabupaten/Kota).\n\nSetiap produk hukum tersebut ditetapkan oleh lembaga yang memiliki kewenangan konstitusional berbeda. UUD NRI Tahun 1945 diubah dan ditetapkan oleh MPR. Undang-Undang dibentuk oleh Dewan Perwakilan Rakyat (DPR) dengan persetujuan bersama Presiden. Namun, dalam hal ihwal kegentingan yang memaksa, Presiden berhak menetapkan Perppu secara sepihak tanpa persetujuan DPR terlebih dahulu. Mekanisme penerapan Perppu ini memiliki batas waktu tertentu; Perppu wajib diajukan ke DPR dalam persidangan yang berikut untuk mendapatkan persetujuan. Jika DPR menyetujuinya, Perppu tersebut ditetapkan menjadi Undang-Undang. Sebaliknya, jika ditolak oleh DPR, Perppu tersebut harus dicabut dan dinyatakan tidak berlaku.\n\nSementara itu, untuk menjalankan Undang-Undang sebagaimana mestinya, Presiden menetapkan Peraturan Pemerintah (PP) dan Peraturan Presiden (Perpres). Pada tingkat daerah, Peraturan Daerah Provinsi dibentuk oleh Dewan Perwakilan Rakyat Daerah (DPRD) Provinsi dengan persetujuan bersama Gubernur, sedangkan Peraturan Daerah Kabupaten/Kota dibentuk oleh DPRD Kabupaten/Kota dengan persetujuan bersama Bupati atau Wali Kota. Seluruh peraturan di bawah undang-undang tidak boleh bertentangan dengan peraturan yang lebih tinggi sesuai asas lex superior derogat legi inferiori. Apabila terjadi pertentangan secara materiil, masyarakat atau pihak yang dirugikan dapat mengajukan uji materiil (judicial review) ke Mahkamah Agung untuk peraturan di bawah UU, atau ke Mahkamah Konstitusi apabila sebuah Undang-Undang dinilai bertentangan dengan UUD NRI Tahun 1945.",
      "prompt": "Dalam hierarki peraturan perundang-undangan di Indonesia, hubungan antara Peraturan Pemerintah (PP) dengan Undang-Undang (UU) adalah ....",
      "options": [
        {
          "key": "A",
          "text": "PP berkedudukan lebih tinggi karena dibuat langsung oleh kepala pemerintahan"
        },
        {
          "key": "B",
          "text": "PP dibentuk oleh DPR untuk mengawasi pelaksanaan UU yang dijalankan Presiden"
        },
        {
          "key": "C",
          "text": "PP memiliki kedudukan sejajar dengan UU apabila disetujui oleh Mahkamah Agung"
        },
        {
          "key": "D",
          "text": "PP ditetapkan oleh Presiden untuk menjalankan perintah dari Undang-Undang"
        },
        {
          "key": "E",
          "text": "PP hanya berlaku di tingkat daerah sebelum disahkan menjadi Peraturan Daerah"
        }
      ],
      "answer": "D",
      "explanation": "Berdasarkan Pasal 5 ayat (2) UUD NRI Tahun 1945 dan paragraf ketiga bacaan, Presiden menetapkan Peraturan Pemerintah (PP) untuk menjalankan Undang-Undang sebagaimana mestinya (D). Kedudukan PP berada satu tingkat di bawah UU/Perppu."
    },
    {
      "id": "pkn11-17",
      "number": 17,
      "type": "pg",
      "genre": "Peraturan Perundang-undangan",
      "topic": "Karakteristik Perda Kabupaten/Kota",
      "passage": "Dalam negara hukum seperti Indonesia, penyelenggaraan pemerintahan dan kehidupan bermasyarakat diatur melalui sistem peraturan perundang-undangan yang tersusun secara hierarkis. Hierarki ini ditegaskan dalam Pasal 7 ayat (1) Undang-Undang Nomor 12 Tahun 2011 tentang Pembentukan Peraturan Perundang-undangan (yang telah diubah terakhir dengan UU Nomor 13 Tahun 2022). Tata urutan tersebut dimulai dari Undang-Undang Dasar Negara Republik Indonesia Tahun 1945 (UUD NRI Tahun 1945) sebagai hukum dasar tertinggi, diikuti oleh Ketetapan Majelis Permusyawaratan Rakyat (Tap MPR), Undang-Undang (UU) atau Peraturan Pemerintah Pengganti Undang-Undang (Perppu), Peraturan Pemerintah (PP), Peraturan Presiden (Perpres), Peraturan Daerah Provinsi (Perda Provinsi), hingga Peraturan Daerah Kabupaten/Kota (Perda Kabupaten/Kota).\n\nSetiap produk hukum tersebut ditetapkan oleh lembaga yang memiliki kewenangan konstitusional berbeda. UUD NRI Tahun 1945 diubah dan ditetapkan oleh MPR. Undang-Undang dibentuk oleh Dewan Perwakilan Rakyat (DPR) dengan persetujuan bersama Presiden. Namun, dalam hal ihwal kegentingan yang memaksa, Presiden berhak menetapkan Perppu secara sepihak tanpa persetujuan DPR terlebih dahulu. Mekanisme penerapan Perppu ini memiliki batas waktu tertentu; Perppu wajib diajukan ke DPR dalam persidangan yang berikut untuk mendapatkan persetujuan. Jika DPR menyetujuinya, Perppu tersebut ditetapkan menjadi Undang-Undang. Sebaliknya, jika ditolak oleh DPR, Perppu tersebut harus dicabut dan dinyatakan tidak berlaku.\n\nSementara itu, untuk menjalankan Undang-Undang sebagaimana mestinya, Presiden menetapkan Peraturan Pemerintah (PP) dan Peraturan Presiden (Perpres). Pada tingkat daerah, Peraturan Daerah Provinsi dibentuk oleh Dewan Perwakilan Rakyat Daerah (DPRD) Provinsi dengan persetujuan bersama Gubernur, sedangkan Peraturan Daerah Kabupaten/Kota dibentuk oleh DPRD Kabupaten/Kota dengan persetujuan bersama Bupati atau Wali Kota. Seluruh peraturan di bawah undang-undang tidak boleh bertentangan dengan peraturan yang lebih tinggi sesuai asas lex superior derogat legi inferiori. Apabila terjadi pertentangan secara materiil, masyarakat atau pihak yang dirugikan dapat mengajukan uji materiil (judicial review) ke Mahkamah Agung untuk peraturan di bawah UU, atau ke Mahkamah Konstitusi apabila sebuah Undang-Undang dinilai bertentangan dengan UUD NRI Tahun 1945.",
      "prompt": "Perhatikan pernyataan berikut berdasarkan bacaan:\n1) Dibentuk oleh DPRD Kabupaten/Kota dengan persetujuan bersama Wali Kota.\n2) Berada pada urutan terbawah dalam hierarki Pasal 7 ayat (1) UU Nomor 12 Tahun 2011.\n3) Dapat diuji materiil ke Mahkamah Konstitusi jika bertentangan dengan Undang-Undang.\n4) Isinya tidak boleh bertentangan dengan Peraturan Daerah Provinsi maupun peraturan di atasnya.\nPernyataan yang paling tepat mengenai Peraturan Daerah (Perda) Kabupaten/Kota ditunjukkan oleh nomor ....",
      "promptHtml": "<p>Perhatikan pernyataan berikut berdasarkan bacaan:</p><ol class=\"list-decimal pl-5 my-2 space-y-1\"><li>Dibentuk oleh DPRD Kabupaten/Kota dengan persetujuan bersama Wali Kota.</li><li>Berada pada urutan terbawah dalam hierarki Pasal 7 ayat (1) UU Nomor 12 Tahun 2011.</li><li>Dapat diuji materiil ke Mahkamah Konstitusi jika bertentangan dengan Undang-Undang.</li><li>Isinya tidak boleh bertentangan dengan Peraturan Daerah Provinsi maupun peraturan di atasnya.</li></ol><p>Pernyataan yang paling tepat mengenai Peraturan Daerah (Perda) Kabupaten/Kota ditunjukkan oleh nomor ....</p>",
      "options": [
        {
          "key": "A",
          "text": "1, 2, dan 3"
        },
        {
          "key": "B",
          "text": "1, 2, dan 4"
        },
        {
          "key": "C",
          "text": "1, 3, dan 4"
        },
        {
          "key": "D",
          "text": "2, 3, dan 4"
        },
        {
          "key": "E",
          "text": "1, 2, 3, dan 4"
        }
      ],
      "answer": "B",
      "explanation": "Pernyataan (1) benar sesuai proses pembentukan Perda Kabupaten/Kota oleh DPRD bersama Bupati/Wali Kota; (2) benar karena Perda Kabupaten/Kota berada di urutan ke-7/terbawah pada Pasal 7 ayat (1) UU 12/2011; dan (4) benar sesuai asas lex superior derogat legi inferiori. Pernyataan (3) SALAH karena pengujian peraturan di bawah UU terhadap UU menjadi kewenangan Mahkamah Agung (MA), bukan Mahkamah Konstitusi (MK). Jadi jawaban yang tepat adalah B (1, 2, dan 4)."
    },
    {
      "id": "pkn11-18",
      "number": 18,
      "type": "pg",
      "genre": "Peraturan Perundang-undangan",
      "topic": "Judicial Review Peraturan di Bawah UU",
      "passage": "Dalam negara hukum seperti Indonesia, penyelenggaraan pemerintahan dan kehidupan bermasyarakat diatur melalui sistem peraturan perundang-undangan yang tersusun secara hierarkis. Hierarki ini ditegaskan dalam Pasal 7 ayat (1) Undang-Undang Nomor 12 Tahun 2011 tentang Pembentukan Peraturan Perundang-undangan (yang telah diubah terakhir dengan UU Nomor 13 Tahun 2022). Tata urutan tersebut dimulai dari Undang-Undang Dasar Negara Republik Indonesia Tahun 1945 (UUD NRI Tahun 1945) sebagai hukum dasar tertinggi, diikuti oleh Ketetapan Majelis Permusyawaratan Rakyat (Tap MPR), Undang-Undang (UU) atau Peraturan Pemerintah Pengganti Undang-Undang (Perppu), Peraturan Pemerintah (PP), Peraturan Presiden (Perpres), Peraturan Daerah Provinsi (Perda Provinsi), hingga Peraturan Daerah Kabupaten/Kota (Perda Kabupaten/Kota).\n\nSetiap produk hukum tersebut ditetapkan oleh lembaga yang memiliki kewenangan konstitusional berbeda. UUD NRI Tahun 1945 diubah dan ditetapkan oleh MPR. Undang-Undang dibentuk oleh Dewan Perwakilan Rakyat (DPR) dengan persetujuan bersama Presiden. Namun, dalam hal ihwal kegentingan yang memaksa, Presiden berhak menetapkan Perppu secara sepihak tanpa persetujuan DPR terlebih dahulu. Mekanisme penerapan Perppu ini memiliki batas waktu tertentu; Perppu wajib diajukan ke DPR dalam persidangan yang berikut untuk mendapatkan persetujuan. Jika DPR menyetujuinya, Perppu tersebut ditetapkan menjadi Undang-Undang. Sebaliknya, jika ditolak oleh DPR, Perppu tersebut harus dicabut dan dinyatakan tidak berlaku.\n\nSementara itu, untuk menjalankan Undang-Undang sebagaimana mestinya, Presiden menetapkan Peraturan Pemerintah (PP) dan Peraturan Presiden (Perpres). Pada tingkat daerah, Peraturan Daerah Provinsi dibentuk oleh Dewan Perwakilan Rakyat Daerah (DPRD) Provinsi dengan persetujuan bersama Gubernur, sedangkan Peraturan Daerah Kabupaten/Kota dibentuk oleh DPRD Kabupaten/Kota dengan persetujuan bersama Bupati atau Wali Kota. Seluruh peraturan di bawah undang-undang tidak boleh bertentangan dengan peraturan yang lebih tinggi sesuai asas lex superior derogat legi inferiori. Apabila terjadi pertentangan secara materiil, masyarakat atau pihak yang dirugikan dapat mengajukan uji materiil (judicial review) ke Mahkamah Agung untuk peraturan di bawah UU, atau ke Mahkamah Konstitusi apabila sebuah Undang-Undang dinilai bertentangan dengan UUD NRI Tahun 1945.",
      "prompt": "Suatu daerah menerbitkan Peraturan Daerah (Perda) tentang retribusi perizinan usaha. Namun, para pelaku usaha menilai bahwa isi Perda tersebut bertentangan dengan Undang-Undang Cipta Kerja yang kedudukannya lebih tinggi. Berdasarkan mekanisme penyelesaian sengketa norma hukum dalam bacaan, langkah hukum yang tepat untuk membatalkan Perda tersebut adalah ....",
      "options": [
        {
          "key": "A",
          "text": "Mengajukan uji materiil (judicial review) terhadap Perda tersebut ke Mahkamah Agung"
        },
        {
          "key": "B",
          "text": "Mengajukan uji materiil (judicial review) terhadap Perda tersebut ke Mahkamah Konstitusi"
        },
        {
          "key": "C",
          "text": "Meminta Presiden untuk menerbitkan Perppu guna membatalkan Perda secara langsung"
        },
        {
          "key": "D",
          "text": "Mengajukan banding ke MPR agar mencabut kewenangan legislasi DPRD setempat"
        },
        {
          "key": "E",
          "text": "Meminta DPR RI untuk merevisi Undang-Undang agar menyesuaikan isi Perda tersebut"
        }
      ],
      "answer": "A",
      "explanation": "Perda berkedudukan di bawah Undang-Undang. Sesuai UUD NRI Tahun 1945 Pasal 24A ayat (1) dan teks bacaan, lembaga peradilan yang berwenang menguji peraturan perundang-undangan di bawah UU terhadap UU adalah Mahkamah Agung (A). Mahkamah Konstitusi berwenang menguji UU terhadap UUD 1945, bukan Perda terhadap UU."
    },
    {
      "id": "pkn11-19",
      "number": 19,
      "type": "pg",
      "genre": "Pembentukan Peraturan",
      "topic": "Asas Pembentukan PUU (Pasal 5)",
      "passage": "Asas dan Proses Pembentukan Peraturan Perundang-undangan\n\nPembentukan peraturan perundang-undangan di Indonesia diatur secara ketat melalui Undang-Undang Nomor 12 Tahun 2011 yang telah diperbarui dengan Undang-Undang Nomor 13 Tahun 2022. Dalam membentuk peraturan yang baik, pembentuk undang-undang wajib berpedoman pada asas pembentukan peraturan perundang-undangan yang meliputi: kejelasan tujuan, kelembagaan atau pejabat pembentuk yang tepat, kesesuaian antara jenis, hierarki, dan materi muatan, dapat dilaksanakan, kedayagunaan dan kehasilgunaan, kejelasan rumusan, serta keterbukaan.\n\nSelain asas formal tersebut, setiap materi muatan peraturan perundang-undangan harus mencerminkan asas pengayoman, kemanusiaan, kebangsaan, kekeluargaan, kenusantaraan, bhinneka tunggal ika, keadilan, kesamaan kedudukan dalam hukum dan pemerintahan, ketertiban dan kepastian hukum, serta keseimbangan, keserasian, dan keselarasan.\n\nAdapun proses pembentukan peraturan perundang-undangan mencakup lima tahapan utama yang berurutan, yaitu tahap perencanaan (seperti penyusunan Program Legislasi Nasional/Prolegnas), tahap penyusunan (penyiapan naskah akademik dan rancangan peraturan), tahap pembahasan (pembicaraan tingkat I dan II antara DPR dan Presiden), tahap pengesahan atau penetapan, serta tahap pengundangan dalam Lembaran Negara atau Berita Negara agar memiliki kekuatan hukum mengikat dan diketahui oleh seluruh masyarakat.",
      "prompt": "Dalam membentuk suatu peraturan perundang-undangan, pembentuk peraturan wajib memastikan bahwa setiap peraturan yang dibuat benar-benar dibutuhkan dan bermanfaat dalam mengatur kehidupan bermasyarakat, berbangsa, dan bernegara. Berdasarkan bacaan di atas, prinsip ini mencerminkan salah satu asas pembentukan peraturan perundang-undangan, yaitu asas ....",
      "options": [
        {
          "key": "A",
          "text": "kejelasan rumusan"
        },
        {
          "key": "B",
          "text": "kelembagaan atau pejabat pembentuk yang tepat"
        },
        {
          "key": "C",
          "text": "kedayagunaan dan kehasilgunaan"
        },
        {
          "key": "D",
          "text": "keterbukaan"
        },
        {
          "key": "E",
          "text": "kesesuaian antara jenis, hierarki, dan materi muatan"
        }
      ],
      "answer": "C",
      "explanation": "Penjelasan resmi Pasal 5 huruf e UU No. 12 Tahun 2011 mendefinisikan asas kedayagunaan dan kehasilgunaan sebagai asas yang menyatakan bahwa setiap peraturan dibuat karena memang benar-benar dibutuhkan dan bermanfaat dalam mengatur kehidupan bermasyarakat, berbangsa, dan bernegara (C)."
    },
    {
      "id": "pkn11-20",
      "number": 20,
      "type": "pg",
      "genre": "Pembentukan Peraturan",
      "topic": "Asas Materi Muatan (Pasal 6)",
      "passage": "Asas dan Proses Pembentukan Peraturan Perundang-undangan\n\nPembentukan peraturan perundang-undangan di Indonesia diatur secara ketat melalui Undang-Undang Nomor 12 Tahun 2011 yang telah diperbarui dengan Undang-Undang Nomor 13 Tahun 2022. Dalam membentuk peraturan yang baik, pembentuk undang-undang wajib berpedoman pada asas pembentukan peraturan perundang-undangan yang meliputi: kejelasan tujuan, kelembagaan atau pejabat pembentuk yang tepat, kesesuaian antara jenis, hierarki, dan materi muatan, dapat dilaksanakan, kedayagunaan dan kehasilgunaan, kejelasan rumusan, serta keterbukaan.\n\nSelain asas formal tersebut, setiap materi muatan peraturan perundang-undangan harus mencerminkan asas pengayoman, kemanusiaan, kebangsaan, kekeluargaan, kenusantaraan, bhinneka tunggal ika, keadilan, kesamaan kedudukan dalam hukum dan pemerintahan, ketertiban dan kepastian hukum, serta keseimbangan, keserasian, dan keselarasan.\n\nAdapun proses pembentukan peraturan perundang-undangan mencakup lima tahapan utama yang berurutan, yaitu tahap perencanaan (seperti penyusunan Program Legislasi Nasional/Prolegnas), tahap penyusunan (penyiapan naskah akademik dan rancangan peraturan), tahap pembahasan (pembicaraan tingkat I dan II antara DPR dan Presiden), tahap pengesahan atau penetapan, serta tahap pengundangan dalam Lembaran Negara atau Berita Negara agar memiliki kekuatan hukum mengikat dan diketahui oleh seluruh masyarakat.",
      "prompt": "Sebuah Rancangan Undang-Undang (RUU) tentang perlindungan data pribadi disusun agar memberikan rasa aman bagi seluruh warga negara dari penyalahgunaan informasi digital. Materi muatan dalam RUU tersebut secara khusus mencerminkan penerapan asas ....",
      "options": [
        {
          "key": "A",
          "text": "pengayoman"
        },
        {
          "key": "B",
          "text": "kenusantaraan"
        },
        {
          "key": "C",
          "text": "kekeluargaan"
        },
        {
          "key": "D",
          "text": "kebangsaan"
        },
        {
          "key": "E",
          "text": "bhinneka tunggal ika"
        }
      ],
      "answer": "A",
      "explanation": "Menurut penjelasan Pasal 6 ayat (1) huruf a UU No. 12 Tahun 2011, asas pengayoman berarti setiap materi muatan peraturan harus berfungsi memberikan perlindungan untuk menciptakan ketenteraman dan rasa aman bagi masyarakat (A)."
    },
    {
      "id": "pkn11-21",
      "number": 21,
      "type": "pg",
      "genre": "Pembentukan Peraturan",
      "topic": "Urutan Pembentukan UU",
      "passage": "Asas dan Proses Pembentukan Peraturan Perundang-undangan\n\nPembentukan peraturan perundang-undangan di Indonesia diatur secara ketat melalui Undang-Undang Nomor 12 Tahun 2011 yang telah diperbarui dengan Undang-Undang Nomor 13 Tahun 2022. Dalam membentuk peraturan yang baik, pembentuk undang-undang wajib berpedoman pada asas pembentukan peraturan perundang-undangan yang meliputi: kejelasan tujuan, kelembagaan atau pejabat pembentuk yang tepat, kesesuaian antara jenis, hierarki, dan materi muatan, dapat dilaksanakan, kedayagunaan dan kehasilgunaan, kejelasan rumusan, serta keterbukaan.\n\nSelain asas formal tersebut, setiap materi muatan peraturan perundang-undangan harus mencerminkan asas pengayoman, kemanusiaan, kebangsaan, kekeluargaan, kenusantaraan, bhinneka tunggal ika, keadilan, kesamaan kedudukan dalam hukum dan pemerintahan, ketertiban dan kepastian hukum, serta keseimbangan, keserasian, dan keselarasan.\n\nAdapun proses pembentukan peraturan perundang-undangan mencakup lima tahapan utama yang berurutan, yaitu tahap perencanaan (seperti penyusunan Program Legislasi Nasional/Prolegnas), tahap penyusunan (penyiapan naskah akademik dan rancangan peraturan), tahap pembahasan (pembicaraan tingkat I dan II antara DPR dan Presiden), tahap pengesahan atau penetapan, serta tahap pengundangan dalam Lembaran Negara atau Berita Negara agar memiliki kekuatan hukum mengikat dan diketahui oleh seluruh masyarakat.",
      "prompt": "Perhatikan tahapan berikut ini!\n1. Pengesahan\n2. Perencanaan\n3. Pengundangan\n4. Penyusunan\n5. Pembahasan\nUrutan tahapan proses pembentukan peraturan perundang-undangan yang tepat sesuai dengan ketentuan yang berlaku adalah ....",
      "promptHtml": "<p>Perhatikan tahapan berikut ini!</p><ol class=\"list-decimal pl-5 my-2 space-y-0.5\"><li>Pengesahan</li><li>Perencanaan</li><li>Pengundangan</li><li>Penyusunan</li><li>Pembahasan</li></ol><p>Urutan tahapan proses pembentukan peraturan perundang-undangan yang tepat sesuai dengan ketentuan yang berlaku adalah ....</p>",
      "options": [
        {
          "key": "A",
          "text": "2 – 4 – 1 – 5 – 3"
        },
        {
          "key": "B",
          "text": "2 – 4 – 5 – 1 – 3"
        },
        {
          "key": "C",
          "text": "4 – 2 – 5 – 1 – 3"
        },
        {
          "key": "D",
          "text": "2 – 5 – 4 – 1 – 3"
        },
        {
          "key": "E",
          "text": "4 – 2 – 1 – 5 – 3"
        }
      ],
      "answer": "B",
      "explanation": "Berdasarkan UU No. 12 Tahun 2011 dan paragraf ketiga bacaan, lima tahapan berurutan pembentukan peraturan perundang-undangan adalah: Perencanaan (2) → Penyusunan (4) → Pembahasan (5) → Pengesahan (1) → Pengundangan (3). Urutan nomornya adalah 2 – 4 – 5 – 1 – 3 (B)."
    },
    {
      "id": "pkn11-22",
      "number": 22,
      "type": "pg",
      "genre": "Pembentukan Peraturan",
      "topic": "RUU Ditolak dalam Pembahasan",
      "passage": "Asas dan Proses Pembentukan Peraturan Perundang-undangan\n\nPembentukan peraturan perundang-undangan di Indonesia diatur secara ketat melalui Undang-Undang Nomor 12 Tahun 2011 yang telah diperbarui dengan Undang-Undang Nomor 13 Tahun 2022. Dalam membentuk peraturan yang baik, pembentuk undang-undang wajib berpedoman pada asas pembentukan peraturan perundang-undangan yang meliputi: kejelasan tujuan, kelembagaan atau pejabat pembentuk yang tepat, kesesuaian antara jenis, hierarki, dan materi muatan, dapat dilaksanakan, kedayagunaan dan kehasilgunaan, kejelasan rumusan, serta keterbukaan.\n\nSelain asas formal tersebut, setiap materi muatan peraturan perundang-undangan harus mencerminkan asas pengayoman, kemanusiaan, kebangsaan, kekeluargaan, kenusantaraan, bhinneka tunggal ika, keadilan, kesamaan kedudukan dalam hukum dan pemerintahan, ketertiban dan kepastian hukum, serta keseimbangan, keserasian, dan keselarasan.\n\nAdapun proses pembentukan peraturan perundang-undangan mencakup lima tahapan utama yang berurutan, yaitu tahap perencanaan (seperti penyusunan Program Legislasi Nasional/Prolegnas), tahap penyusunan (penyiapan naskah akademik dan rancangan peraturan), tahap pembahasan (pembicaraan tingkat I dan II antara DPR dan Presiden), tahap pengesahan atau penetapan, serta tahap pengundangan dalam Lembaran Negara atau Berita Negara agar memiliki kekuatan hukum mengikat dan diketahui oleh seluruh masyarakat.",
      "prompt": "Pada tahap pembahasan Rancangan Undang-Undang (RUU) di Dewan Perwakilan Rakyat (DPR), apabila RUU tersebut tidak mendapat persetujuan bersama antara DPR dan Presiden, akibat hukum yang terjadi adalah ....",
      "options": [
        {
          "key": "A",
          "text": "RUU tersebut otomatis disahkan oleh Presiden dalam waktu 30 hari"
        },
        {
          "key": "B",
          "text": "RUU tersebut langsung diundangkan dalam Lembaran Negara Republik Indonesia"
        },
        {
          "key": "C",
          "text": "RUU tersebut tidak boleh diajukan lagi dalam persidangan DPR masa itu"
        },
        {
          "key": "D",
          "text": "RUU tersebut diserahkan kepada Mahkamah Konstitusi untuk diuji materinya"
        },
        {
          "key": "E",
          "text": "RUU tersebut diubah statusnya menjadi Peraturan Pemerintah Pengganti Undang-Undang"
        }
      ],
      "answer": "C",
      "explanation": "Ketentuan Pasal 20 ayat (3) UUD NRI Tahun 1945 berbunyi: \"Jika rancangan undang-undang itu tidak mendapat persetujuan bersama, rancangan undang-undang itu tidak boleh diajukan lagi dalam persidangan Dewan Perwakilan Rakyat masa itu\" (C). Aturan pengesahan otomatis dalam 30 hari (opsi A) hanya berlaku jika RUU sudah disetujui bersama namun tidak ditandatangani Presiden."
    },
    {
      "id": "pkn11-23",
      "number": 23,
      "type": "pg",
      "genre": "Pembentukan Peraturan",
      "topic": "Tujuan Pengundangan",
      "passage": "Asas dan Proses Pembentukan Peraturan Perundang-undangan\n\nPembentukan peraturan perundang-undangan di Indonesia diatur secara ketat melalui Undang-Undang Nomor 12 Tahun 2011 yang telah diperbarui dengan Undang-Undang Nomor 13 Tahun 2022. Dalam membentuk peraturan yang baik, pembentuk undang-undang wajib berpedoman pada asas pembentukan peraturan perundang-undangan yang meliputi: kejelasan tujuan, kelembagaan atau pejabat pembentuk yang tepat, kesesuaian antara jenis, hierarki, dan materi muatan, dapat dilaksanakan, kedayagunaan dan kehasilgunaan, kejelasan rumusan, serta keterbukaan.\n\nSelain asas formal tersebut, setiap materi muatan peraturan perundang-undangan harus mencerminkan asas pengayoman, kemanusiaan, kebangsaan, kekeluargaan, kenusantaraan, bhinneka tunggal ika, keadilan, kesamaan kedudukan dalam hukum dan pemerintahan, ketertiban dan kepastian hukum, serta keseimbangan, keserasian, dan keselarasan.\n\nAdapun proses pembentukan peraturan perundang-undangan mencakup lima tahapan utama yang berurutan, yaitu tahap perencanaan (seperti penyusunan Program Legislasi Nasional/Prolegnas), tahap penyusunan (penyiapan naskah akademik dan rancangan peraturan), tahap pembahasan (pembicaraan tingkat I dan II antara DPR dan Presiden), tahap pengesahan atau penetapan, serta tahap pengundangan dalam Lembaran Negara atau Berita Negara agar memiliki kekuatan hukum mengikat dan diketahui oleh seluruh masyarakat.",
      "prompt": "Suatu undang-undang yang telah disahkan oleh Presiden tidak serta-merta mengikat masyarakat sebelum melewati tahapan terakhir. Tujuan utama dilakukannya tahapan pengundangan peraturan perundang-undangan ke dalam Lembaran Negara Republik Indonesia adalah ....",
      "options": [
        {
          "key": "A",
          "text": "menguji kesesuaian isi undang-undang dengan UUD NRI Tahun 1945"
        },
        {
          "key": "B",
          "text": "memberikan kesempatan kepada masyarakat untuk mengajukan revisi pasal"
        },
        {
          "key": "C",
          "text": "merumuskan naskah akademik sebagai landasan filosofis undang-undang"
        },
        {
          "key": "D",
          "text": "agar setiap orang mengetahuinya sehingga peraturan tersebut memiliki kekuatan hukum mengikat"
        },
        {
          "key": "E",
          "text": "menentukan lembaga negara mana yang berwenang melaksanakan aturan tersebut"
        }
      ],
      "answer": "D",
      "explanation": "Paragraf terakhir bacaan menyebutkan tujuan tahap pengundangan dalam Lembaran Negara atau Berita Negara adalah \"agar memiliki kekuatan hukum mengikat dan diketahui oleh seluruh masyarakat\" (asas fiksi hukum: setiap orang dianggap tahu hukum setelah diundangkan) (D)."
    },
    {
      "id": "pkn11-24",
      "number": 24,
      "type": "pg",
      "genre": "Perwujudan Pancasila",
      "topic": "Sistem Ekonomi Pancasila",
      "passage": "Perwujudan Pancasila sebagai Ideologi Negara\n\nPancasila sebagai ideologi negara tidak hanya bersifat teoretis atau sebagai simbol semata, tetapi harus diwujudkan dalam kenyataan hidup sehari-hari oleh seluruh rakyat Indonesia. Ideologi Pancasila bersifat terbuka, yang berarti nilai-nilai dasarnya tetap tidak berubah, namun penjabarannya dipancarkan secara dinamis sesuai dengan perkembangan zaman dan kebutuhan bangsa.\n\nPerwujudan Pancasila mencakup berbagai bidang kehidupan, antara lain bidang politik, ekonomi, sosial budaya, serta pertahanan dan keamanan. Di bidang politik, misalnya, pengembangan lembaga negara dan sistem demokrasi harus berdasarkan nilai kerakyatan dan musyawarah. Di bidang ekonomi, sistem yang dikembangkan adalah ekonomi yang berprikemanusiaan dan bertujuan untuk kemakmuran seluruh rakyat (kekeluargaan). Dengan demikian, Pancasila menjadi benteng kepribadian bangsa di tengah arus globalisasi.",
      "prompt": "Sistem perekonomian yang dijiwai oleh ideologi Pancasila, khususnya sila kelima (Keadilan sosial bagi seluruh rakyat Indonesia), adalah...",
      "options": [
        {
          "key": "A",
          "text": "Kapitalisme murni yang menyerahkan seluruh harga pada mekanisme pasar bebas"
        },
        {
          "key": "B",
          "text": "Etatisme di mana negara menguasai seluruh alat produksi dan mematikan hak milik perorangan"
        },
        {
          "key": "C",
          "text": "Sistem kekeluargaan dan ekonomi kerakyatan yang bertujuan untuk kemakmuran bersama"
        },
        {
          "key": "D",
          "text": "Liberalisme ekonomi yang mengutamakan keuntungan individu di atas segalanya"
        },
        {
          "key": "E",
          "text": "Sistem monopoli usaha oleh badan usaha milik swasta nasional"
        }
      ],
      "answer": "C",
      "explanation": "Bacaan menegaskan bahwa di bidang ekonomi, sistem yang dikembangkan berdasarkan Pancasila dan Pasal 33 UUD NRI 1945 bukanlah kapitalisme bebas maupun etatisme penuh, melainkan sistem ekonomi kerakyatan berasas kekeluargaan untuk kemakmuran bersama (C)."
    },
    {
      "id": "pkn11-25",
      "number": 25,
      "type": "pg",
      "genre": "Perwujudan Pancasila",
      "topic": "Tantangan di Era Globalisasi",
      "passage": "Perwujudan Pancasila sebagai Ideologi Negara\n\nPancasila sebagai ideologi negara tidak hanya bersifat teoretis atau sebagai simbol semata, tetapi harus diwujudkan dalam kenyataan hidup sehari-hari oleh seluruh rakyat Indonesia. Ideologi Pancasila bersifat terbuka, yang berarti nilai-nilai dasarnya tetap tidak berubah, namun penjabarannya dipancarkan secara dinamis sesuai dengan perkembangan zaman dan kebutuhan bangsa.\n\nPerwujudan Pancasila mencakup berbagai bidang kehidupan, antara lain bidang politik, ekonomi, sosial budaya, serta pertahanan dan keamanan. Di bidang politik, misalnya, pengembangan lembaga negara dan sistem demokrasi harus berdasarkan nilai kerakyatan dan musyawarah. Di bidang ekonomi, sistem yang dikembangkan adalah ekonomi yang berprikemanusiaan dan bertujuan untuk kemakmuran seluruh rakyat (kekeluargaan). Dengan demikian, Pancasila menjadi benteng kepribadian bangsa di tengah arus globalisasi.",
      "prompt": "Salah satu tantangan terbesar dalam perwujudan Pancasila sebagai ideologi negara di era globalisasi saat ini adalah...",
      "options": [
        {
          "key": "A",
          "text": "Masuknya nilai-nilai asing yang bertentangan dengan kepribadian dan budaya bangsa"
        },
        {
          "key": "B",
          "text": "Berkurangnya jumlah penduduk usia produktif di dalam negeri"
        },
        {
          "key": "C",
          "text": "Hilangnya seluruh bahasa daerah di wilayah Indonesia"
        },
        {
          "key": "D",
          "text": "Terhentinya hubungan diplomatik dengan negara-negara tetangga"
        },
        {
          "key": "E",
          "text": "Kembalinya sistem pemerintahan berbentuk kerajaan tradisional"
        }
      ],
      "answer": "A",
      "explanation": "Di era globalisasi, derasnya arus informasi digital membawa nilai-nilai asing seperti individualisme, konsumerisme, dan radikalisme yang berpotensi menggerus kepribadian bangsa apabila tidak disaring oleh Pancasila (A)."
    },
    {
      "id": "pkn11-26",
      "number": 26,
      "type": "pgk",
      "genre": "PG Kompleks (MCMA)",
      "topic": "Asas Formal Pembentukan PUU (Pasal 5)",
      "passage": "Menjaga Kualitas Regulasi Melalui Asas Pembentukan Peraturan\n\nDalam negara hukum, setiap produk hukum yang dibuat oleh lembaga negara harus memenuhi standar kualitas agar tidak tumpang tindih dan dapat dilaksanakan oleh masyarakat. Berdasarkan Undang-Undang Nomor 12 Tahun 2011 tentang Pembentukan Peraturan Perundang-undangan, pembentuk undang-undang wajib berpedoman pada asas pembentukan peraturan perundang-undangan yang baik. Asas ini terbagi menjadi dua kelompok besar, yaitu asas formal yang berkaitan dengan tata cara atau proses pembentukannya (Pasal 5), serta asas materiil yang berkaitan dengan isi atau substansi dari peraturan tersebut (Pasal 6). Apabila sebuah undang-undang dibuat secara tergesa-gesa tanpa melibatkan partisipasi masyarakat secara bermakna (meaningful participation), maka undang-undang tersebut berpotensi cacat secara formil dan dapat dibatalkan oleh Mahkamah Konstitusi.",
      "prompt": "Berdasarkan bacaan di atas dan ketentuan Pasal 5 UU No. 12 Tahun 2011, manakah pernyataan yang termasuk ke dalam asas formal pembentukan peraturan perundang-undangan yang baik? (Pilih 3 jawaban yang benar)",
      "options": [
        {
          "key": "A",
          "text": "Setiap pembentukan peraturan harus mempunyai tujuan yang jelas yang hendak dicapai."
        },
        {
          "key": "B",
          "text": "Materi muatan peraturan harus mencerminkan perlindungan dan penghormatan hak asasi manusia."
        },
        {
          "key": "C",
          "text": "Setiap jenis peraturan harus dibuat oleh lembaga negara atau pejabat pembentuk yang berwenang."
        },
        {
          "key": "D",
          "text": "Seluruh tahapan pembentukan peraturan mulai dari perencanaan hingga pengundangan bersifat transparan dan terbuka."
        },
        {
          "key": "E",
          "text": "Setiap materi muatan peraturan tidak boleh membedakan latar belakang agama, suku, ras, atau golongan"
        }
      ],
      "answer": [
        "A",
        "C",
        "D"
      ],
      "explanation": "Pasal 5 UU No. 12 Tahun 2011 mengatur tujuh asas formal tata cara pembentukan peraturan: A (kejelasan tujuan), C (kelembagaan atau pejabat pembentuk yang tepat), dan D (keterbukaan). Sementara opsi B (kemanusiaan/HAM) dan E (kesamaan kedudukan/kebangsaan/bhinneka tunggal ika) merupakan asas materi muatan atau asas materiil (Pasal 6)."
    },
    {
      "id": "pkn11-27",
      "number": 27,
      "type": "pgk",
      "genre": "PG Kompleks (MCMA)",
      "topic": "Asas Materiil Pembentukan PUU (Pasal 6)",
      "passage": "Menjaga Kualitas Regulasi Melalui Asas Pembentukan Peraturan\n\nDalam negara hukum, setiap produk hukum yang dibuat oleh lembaga negara harus memenuhi standar kualitas agar tidak tumpang tindih dan dapat dilaksanakan oleh masyarakat. Berdasarkan Undang-Undang Nomor 12 Tahun 2011 tentang Pembentukan Peraturan Perundang-undangan, pembentuk undang-undang wajib berpedoman pada asas pembentukan peraturan perundang-undangan yang baik. Asas ini terbagi menjadi dua kelompok besar, yaitu asas formal yang berkaitan dengan tata cara atau proses pembentukannya (Pasal 5), serta asas materiil yang berkaitan dengan isi atau substansi dari peraturan tersebut (Pasal 6). Apabila sebuah undang-undang dibuat secara tergesa-gesa tanpa melibatkan partisipasi masyarakat secara bermakna (meaningful participation), maka undang-undang tersebut berpotensi cacat secara formil dan dapat dibatalkan oleh Mahkamah Konstitusi.",
      "prompt": "Jika suatu rancangan undang-undang disahkan menjadi undang-undang, tetapi dalam praktiknya aturan tersebut memicu konflik antarwarga karena isinya dianggap memihak kelompok tertentu dan tidak mencerminkan rasa keadilan masyarakat, maka peraturan tersebut telah melanggar asas materiil (Pasal 6 UU No. 12 Tahun 2011). Manakah asas materiil yang dilanggar dalam kasus tersebut? (Pilih 3 jawaban yang benar)",
      "options": [
        {
          "key": "A",
          "text": "Asas pengayoman, karena peraturan tidak berfungsi memberikan perlindungan untuk menciptakan ketenteraman masyarakat."
        },
        {
          "key": "B",
          "text": "Asas keadilan, karena peraturan tidak mencerminkan keadilan secara proporsional bagi setiap warga negara."
        },
        {
          "key": "C",
          "text": "Asas kesamaan kedudukan dalam hukum dan pemerintahan, karena adanya perlakuan diskriminatif dalam muatan aturan."
        },
        {
          "key": "D",
          "text": "Asas kedayagunaan dan kehasilgunaan, karena proses rapat pembahasan dilakukan secara tertutup."
        },
        {
          "key": "E",
          "text": "Asas kejelasan rumusan, karena sistematika penulisan pasal menggunakan bahasa asing."
        }
      ],
      "answer": [
        "A",
        "B",
        "C"
      ],
      "explanation": "Asas materiil (substansi isi) dalam Pasal 6 UU No. 12 Tahun 2011 yang dilanggar ketika undang-undang memihak kelompok tertentu dan memicu konflik adalah: A (asas pengayoman), B (asas keadilan proporsional), dan C (asas kesamaan kedudukan dalam hukum/non-diskriminasi). Opsi D dan E termasuk asas formal (Pasal 5) dan tidak sesuai kasusnya."
    },
    {
      "id": "pkn11-28",
      "number": 28,
      "type": "pgk",
      "genre": "PG Kompleks (MCMA)",
      "topic": "Tahap Perencanaan & Penyusunan RUU",
      "passage": "Asas dan Proses Pembentukan Peraturan Perundang-undangan di Indonesia\n\nSebagai negara hukum sebagaimana ditegaskan dalam Pasal 1 ayat (3) UUD NRI Tahun 1945, segala aspek kehidupan berbangsa dan bernegara di Indonesia harus berlandaskan pada hukum yang jelas dan tertulis. Peraturan perundang-undangan adalah peraturan tertulis yang memuat norma hukum yang mengikat secara umum dan dibentuk atau ditetapkan oleh lembaga negara atau pejabat yang berwenang melalui prosedur yang ditetapkan dalam peraturan perundang-undangan. Berdasarkan UU No. 12 Tahun 2011 (diubah melalui UU No. 13 Tahun 2022), terdapat tujuh asas formal pembentukan peraturan (Pasal 5): kejelasan tujuan, kelembagaan atau pejabat pembentuk yang tepat (jika dibuat oleh pejabat yang tidak berwenang dapat batal demi hukum), kesesuaian jenis/hierarki/materi muatan, dapat dilaksanakan, kedayagunaan dan kehasilgunaan, kejelasan rumusan, serta keterbukaan.\n\nTahapan pembentukan UU meliputi lima fase berurutan: (1) Perencanaan melalui Prolegnas yang disusun bersama DPR, DPD, dan Pemerintah; (2) Penyusunan Naskah Akademik dan draf RUU oleh DPR, Presiden, maupun DPD (khusus otonomi daerah & pengelolaan SDA); (3) Pembahasan Tingkat I (komisi/Baleg/Pansus membahas DIM) dan Tingkat II (pengambilan keputusan di rapat paripurna); (4) Pengesahan oleh Presiden maksimal 30 hari; serta (5) Pengundangan dalam Lembaran Negara/Berita Negara agar setiap orang mengetahuinya (asas fiksi hukum) dan memiliki kekuatan hukum mengikat.",
      "prompt": "Perhatikan tahapan pembentukan undang-undang yang dijelaskan pada Bacaan 2. Manakah pernyataan yang tepat mengenai mekanisme pada tahap Perencanaan dan Penyusunan RUU? (Pilih 3 jawaban yang benar)",
      "options": [
        {
          "key": "A",
          "text": "Prolegnas merupakan instrumen perencanaan program pembentukan UU yang disusun secara terencana, terpadu, dan sistematis."
        },
        {
          "key": "B",
          "text": "Penyusunan RUU pada umumnya wajib disertai dengan Naskah Akademik sebagai hasil kajian ilmiah mengenai perlunya pengaturan suatu masalah."
        },
        {
          "key": "C",
          "text": "Rancangan Undang-Undang hanya boleh diusulkan oleh Presiden karena presiden memegang kekuasaan eksekutif tertinggi."
        },
        {
          "key": "D",
          "text": "DPD dapat mengajukan RUU yang berkaitan dengan otonomi daerah, hubungan pusat dan daerah, serta pengelolaan sumber daya alam."
        },
        {
          "key": "E",
          "text": "Pengesahan RUU dilakukan sebelum naskah akademik disusun agar proses legislasi berjalan lebih efisien."
        }
      ],
      "answer": [
        "A",
        "B",
        "D"
      ],
      "explanation": "Sesuai bacaan dan UU No. 12 Tahun 2011: A benar (Prolegnas menjadi instrumen tahap perencanaan UU), B benar (RUU umumnya wajib disertai Naskah Akademik pada tahap penyusunan), dan D benar (DPD berwenang mengusulkan RUU terkait otonomi daerah, hubungan pusat-daerah, dan pengelolaan SDA). Opsi C salah karena DPR dan DPD juga dapat mengajukan RUU, dan E salah karena pengesahan justru berada setelah pembahasan, jauh sesudah penyusunan Naskah Akademik."
    },
    {
      "id": "pkn11-29",
      "number": 29,
      "type": "kategori",
      "genre": "Matriks B/S",
      "topic": "Asas Kelembagaan Pembentukan Perda",
      "passage": "Asas dan Proses Pembentukan Peraturan Perundang-undangan di Indonesia\n\nSebagai negara hukum sebagaimana ditegaskan dalam Pasal 1 ayat (3) UUD NRI Tahun 1945, segala aspek kehidupan berbangsa dan bernegara di Indonesia harus berlandaskan pada hukum yang jelas dan tertulis. Peraturan perundang-undangan adalah peraturan tertulis yang memuat norma hukum yang mengikat secara umum dan dibentuk atau ditetapkan oleh lembaga negara atau pejabat yang berwenang melalui prosedur yang ditetapkan dalam peraturan perundang-undangan. Berdasarkan UU No. 12 Tahun 2011 (diubah melalui UU No. 13 Tahun 2022), terdapat tujuh asas formal pembentukan peraturan (Pasal 5): kejelasan tujuan, kelembagaan atau pejabat pembentuk yang tepat (jika dibuat oleh pejabat yang tidak berwenang dapat batal demi hukum), kesesuaian jenis/hierarki/materi muatan, dapat dilaksanakan, kedayagunaan dan kehasilgunaan, kejelasan rumusan, serta keterbukaan.\n\nTahapan pembentukan UU meliputi lima fase berurutan: (1) Perencanaan melalui Prolegnas yang disusun bersama DPR, DPD, dan Pemerintah; (2) Penyusunan Naskah Akademik dan draf RUU oleh DPR, Presiden, maupun DPD (khusus otonomi daerah & pengelolaan SDA); (3) Pembahasan Tingkat I (komisi/Baleg/Pansus membahas DIM) dan Tingkat II (pengambilan keputusan di rapat paripurna); (4) Pengesahan oleh Presiden maksimal 30 hari; serta (5) Pengundangan dalam Lembaran Negara/Berita Negara agar setiap orang mengetahuinya (asas fiksi hukum) dan memiliki kekuatan hukum mengikat.",
      "prompt": "Petunjuk: Tentukan apakah pernyataan di bawah ini BENAR atau SALAH berdasarkan teks bacaan dan konsep hukum tata negara Indonesia!",
      "columns": [
        "Benar",
        "Salah"
      ],
      "rows": [
        {
          "id": "r1",
          "text": "Apabila suatu Peraturan Daerah (Perda) dibuat oleh Gubernur tanpa melibatkan persetujuan Dewan Perwakilan Rakyat Daerah (DPRD), peraturan tersebut tetap dapat berlaku sah selama isi atau materi muatannya sangat bermanfaat dan dibutuhkan oleh masyarakat setempat.",
          "answer": "Salah"
        }
      ],
      "explanation": "Salah: Berdasarkan UU No. 12 Tahun 2011 dan asas kelembagaan atau pejabat pembentuk yang tepat (Pasal 5 huruf b), Peraturan Daerah Provinsi wajib dibentuk oleh DPRD Provinsi dengan persetujuan bersama Gubernur. Jika dibuat sepihak tanpa prosedur kelembagaan yang berwenang, peraturan tersebut cacat formil/batal demi hukum meskipun isinya dianggap bermanfaat."
    },
    {
      "id": "pkn11-30",
      "number": 30,
      "type": "kategori",
      "genre": "Matriks B/S",
      "topic": "Konsekuensi Pelanggaran Asas Kelembagaan",
      "passage": "Asas dan Proses Pembentukan Peraturan Perundang-undangan di Indonesia\n\nSebagai negara hukum sebagaimana ditegaskan dalam Pasal 1 ayat (3) UUD NRI Tahun 1945, segala aspek kehidupan berbangsa dan bernegara di Indonesia harus berlandaskan pada hukum yang jelas dan tertulis. Peraturan perundang-undangan adalah peraturan tertulis yang memuat norma hukum yang mengikat secara umum dan dibentuk atau ditetapkan oleh lembaga negara atau pejabat yang berwenang melalui prosedur yang ditetapkan dalam peraturan perundang-undangan. Berdasarkan UU No. 12 Tahun 2011 (diubah melalui UU No. 13 Tahun 2022), terdapat tujuh asas formal pembentukan peraturan (Pasal 5): kejelasan tujuan, kelembagaan atau pejabat pembentuk yang tepat (jika dibuat oleh pejabat yang tidak berwenang dapat batal demi hukum), kesesuaian jenis/hierarki/materi muatan, dapat dilaksanakan, kedayagunaan dan kehasilgunaan, kejelasan rumusan, serta keterbukaan.\n\nTahapan pembentukan UU meliputi lima fase berurutan: (1) Perencanaan melalui Prolegnas yang disusun bersama DPR, DPD, dan Pemerintah; (2) Penyusunan Naskah Akademik dan draf RUU oleh DPR, Presiden, maupun DPD (khusus otonomi daerah & pengelolaan SDA); (3) Pembahasan Tingkat I (komisi/Baleg/Pansus membahas DIM) dan Tingkat II (pengambilan keputusan di rapat paripurna); (4) Pengesahan oleh Presiden maksimal 30 hari; serta (5) Pengundangan dalam Lembaran Negara/Berita Negara agar setiap orang mengetahuinya (asas fiksi hukum) dan memiliki kekuatan hukum mengikat.",
      "prompt": "Tentukan apakah pernyataan mengenai asas kelembagaan di bawah ini BENAR atau SALAH berdasarkan bacaan!",
      "columns": [
        "Benar",
        "Salah"
      ],
      "rows": [
        {
          "id": "r1",
          "text": "Berdasarkan asas kelembagaan atau pejabat pembentuk yang tepat, setiap jenis peraturan perundang-undangan harus dibuat oleh lembaga atau pejabat pembentuk yang berwenang. Jika dibuat oleh pihak yang tidak berwenang (atau melanggar prosedur kelembagaan), peraturan tersebut dapat batal demi hukum, meskipun isinya bermanfaat.",
          "answer": "Benar"
        }
      ],
      "explanation": "Benar: Pernyataan tersebut tepat sekali dengan penjelasan asas kelembagaan atau pejabat pembentuk yang tepat dalam Pasal 5 UU No. 12 Tahun 2011 sebagaimana tertulis pada bacaan: \"peraturan harus dibuat oleh lembaga atau pejabat yang memang berwenang; jika tidak, peraturan tersebut dapat batal demi hukum.\""
    }
  ],
  "grade": "11"
};
