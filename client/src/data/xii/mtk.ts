import type { Dataset } from '../../types/quiz';

export const XII_MTK_DATASET: Dataset = {
  "id": "mtk",
  "title": "Matematika — Kelas XII",
  "subtitle": "PSAS Gasal 2026/2027",
  "sourceLabel": "Sumber: 12/MTK12/PSAS GASAL 2026_2027-MATEMATIKA KELAS XII-SMKN 9 SEMARANG (1–3).pdf & 12/MTK12/jawaban-matematika-xii.txt",
  "keyNote": "Seluruh 15 butir soal bersumber dari tiga berkas naskah PSAS Matematika Kelas XII (Transformasi Geometri: Translasi, Refleksi, Rotasi, Dilatasi, dan Komposisi Transformasi). Setiap pembahasan dilengkapi konsep intuitif, rumus buku matematika (KaTeX), keterangan simbol, uji titik sampel, tabel, dan diagram visual.",
  "defaultMinutes": 75,
  "instructions": [
    "Nomor 1–10 (Pilihan Ganda): Pilih satu jawaban yang paling tepat.",
    "Nomor 11–13 (PG Kompleks / MCMA): Pilih tepat tiga pernyataan yang benar.",
    "Nomor 14–15 (Matriks Benar / Salah): Tentukan Benar atau Salah pada setiap baris pernyataan."
  ],
  "questions": [
    {
      "id": "mtk12-1",
      "number": 1,
      "type": "pg",
      "genre": "Transformasi Geometri",
      "topic": "Translasi Titik",
      "prompt": "Sebuah drone mengambil gambar udara sebuah lapangan. Posisi awal drone pada bidang koordinat Kartesius (satuan meter) adalah A(3, −2). Operator menggerakkan drone mengikuti translasi T(4, 5), yaitu 4 meter ke kanan dan 5 meter ke atas. Posisi akhir drone adalah ....",
      "promptHtml": "<p>Sebuah drone mengambil gambar udara sebuah lapangan. Posisi awal drone pada bidang koordinat Kartesius (satuan meter) adalah $A(3, -2)$. Operator menggerakkan drone mengikuti translasi $T(4, 5)$, yaitu $4$ meter ke kanan dan $5$ meter ke atas. Posisi akhir drone adalah ....</p>",
      "options": [
        {
          "key": "A",
          "text": "(−1, 7)",
          "html": "$(-1, 7)$"
        },
        {
          "key": "B",
          "text": "(7, 3)",
          "html": "$(7, 3)$"
        },
        {
          "key": "C",
          "text": "(1, 3)",
          "html": "$(1, 3)$"
        },
        {
          "key": "D",
          "text": "(7, −7)",
          "html": "$(7, -7)$"
        },
        {
          "key": "E",
          "text": "(−7, −3)",
          "html": "$(-7, -3)$"
        }
      ],
      "answer": "B",
      "explanation": "Translasi T(4, 5) menggeser titik A(3, −2) sejauh +4 pada sumbu X dan +5 pada sumbu Y. Jadi A′ = (3 + 4, −2 + 5) = (7, 3). Jawaban: B.",
      "solution": {
        "summary": "Kunci: <strong>B. $(7, 3)$</strong>",
        "concept": "<strong>Translasi (pergeseran)</strong> memindahkan setiap titik dengan arah dan jarak tertentu tanpa mengubah bentuk maupun ukurannya. Untuk mencari bayangan sebuah titik, kita cukup <strong>menjumlahkan koordinat awal dengan komponen translasi</strong>: kanan/atas bernilai positif ($+$), sedangkan kiri/bawah bernilai negatif ($-$).",
        "known": [
          "Posisi awal drone: $A(x, y) = A(3, -2)$",
          "Komponen translasi: $T = \\begin{pmatrix} a \\\\ b \\end{pmatrix} = \\begin{pmatrix} 4 \\\\ 5 \\end{pmatrix}$ ($4$ kanan, $5$ atas)",
          "<strong>Ditanya:</strong> Posisi akhir drone $A'(x', y')$?"
        ],
        "formulaTitle": "Rumus Buku Matematika",
        "formula": "$$A(x, y) \\xrightarrow{T\\binom{a}{b}} A'(x + a,\\; y + b)$$",
        "legend": [
          "$A(x, y)$ = koordinat titik asal mula-mula",
          "$A'(x', y')$ = koordinat titik bayangan hasil pergeseran",
          "$a$ = pergeseran mendatar sepanjang sumbu $X$ ($+$ kanan, $-$ kiri)",
          "$b$ = pergeseran tegak sepanjang sumbu $Y$ ($+$ atas, $-$ bawah)"
        ],
        "steps": [
          "Hitung koordinat mendatar baru ($x'$) dengan menjumlahkan $x$ dan $a$: $$x' = x + a = 3 + 4 = 7$$",
          "Hitung koordinat tegak baru ($y'$) dengan menjumlahkan $y$ dan $b$: $$y' = y + b = -2 + 5 = 3$$",
          "Gabungkan menjadi titik bayangan akhir: $$A'(x', y') = A'(7, 3)$$"
        ],
        "diagramSvg": "<svg viewBox=\"0 0 600 156\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Diagram alur translasi titik A(3, -2) dengan T(4, 5) ke A'(7, 3)\">\n\n                  <rect x=\"16\" y=\"24\" width=\"150\" height=\"76\" rx=\"10\" fill=\"#FBFBFA\" stroke=\"#D4D3CE\"/>\n                  <text x=\"91\" y=\"48\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"10.5\" fill=\"#686764\">POSISI AWAL (A)</text>\n                  <text x=\"91\" y=\"76\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"18\" font-weight=\"700\" fill=\"#1A1A1A\">(3, −2)</text>\n                  <line x1=\"166\" y1=\"62\" x2=\"236\" y2=\"62\" stroke=\"#1F6C9F\" stroke-width=\"2\"/>\n                  <polygon points=\"236,57 246,62 236,67\" fill=\"#1F6C9F\"/>\n                  <text x=\"206\" y=\"48\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"11\" font-weight=\"600\" fill=\"#1F6C9F\">+4 kanan</text>\n                  <rect x=\"246\" y=\"24\" width=\"124\" height=\"76\" rx=\"10\" fill=\"#E1F3FE\" stroke=\"#BFE0F5\"/>\n                  <text x=\"308\" y=\"48\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"10.5\" fill=\"#1F6C9F\">GESER X</text>\n                  <text x=\"308\" y=\"76\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"16\" font-weight=\"700\" fill=\"#1F6C9F\">(7, −2)</text>\n                  <line x1=\"370\" y1=\"62\" x2=\"434\" y2=\"62\" stroke=\"#346538\" stroke-width=\"2\"/>\n                  <polygon points=\"434,57 444,62 434,67\" fill=\"#346538\"/>\n                  <text x=\"407\" y=\"48\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"11\" font-weight=\"600\" fill=\"#346538\">+5 atas</text>\n                  <rect x=\"444\" y=\"20\" width=\"140\" height=\"84\" rx=\"10\" fill=\"#EDF3EC\" stroke=\"#C8DEC5\" stroke-width=\"1.5\"/>\n                  <text x=\"514\" y=\"47\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"10.5\" font-weight=\"600\" fill=\"#346538\">AKHIR (A′)</text>\n                  <text x=\"514\" y=\"78\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"19\" font-weight=\"700\" fill=\"#346538\">(7, 3)</text>\n                  <rect x=\"16\" y=\"114\" width=\"568\" height=\"30\" rx=\"6\" fill=\"#F1F0EC\"/>\n                  <text x=\"300\" y=\"133\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"11.5\" fill=\"#2F3437\">x′ = 3 + 4 = 7   •   y′ = −2 + 5 = 3   →   Posisi drone sekarang di Kuadran I: (7, 3)</text>\n                \n</svg>",
        "note": "<strong>Hati-hati tanda minus:</strong> $-2 + 5$ artinya punya utang $2$ lalu dibayar $5$, hasilnya $+3$ (bukan $-7$ atau $+7$)."
      }
    },
    {
      "id": "mtk12-2",
      "number": 2,
      "type": "pg",
      "genre": "Transformasi Geometri",
      "topic": "Translasi Kurva",
      "prompt": "Sebuah perusahaan konstruksi mendesain lengkungan terowongan pada layar komputer dengan model fungsi y = x² + 2x. Desain tersebut digeser sejauh 1 satuan ke kiri dan 4 satuan ke atas, yaitu dengan translasi T(−1, 4), agar sesuai dengan posisi lokasi pembangunan. Persamaan lengkungan terowongan setelah digeser adalah ....",
      "promptHtml": "<p>Sebuah perusahaan konstruksi mendesain lengkungan terowongan pada layar komputer dengan model fungsi $y = x^2 + 2x$. Desain tersebut digeser sejauh $1$ satuan ke kiri dan $4$ satuan ke atas, yaitu dengan translasi $T(-1, 4)$, agar sesuai dengan posisi lokasi pembangunan. Persamaan lengkungan terowongan setelah digeser adalah ....</p>",
      "options": [
        {
          "key": "A",
          "text": "y = x² + 4x + 7",
          "html": "$y = x^2 + 4x + 7$"
        },
        {
          "key": "B",
          "text": "y = x² + 4x − 1",
          "html": "$y = x^2 + 4x - 1$"
        },
        {
          "key": "C",
          "text": "y = x² + 3",
          "html": "$y = x^2 + 3$"
        },
        {
          "key": "D",
          "text": "y = x² − 1",
          "html": "$y = x^2 - 1$"
        },
        {
          "key": "E",
          "text": "y = x² + 2x + 4",
          "html": "$y = x^2 + 2x + 4$"
        }
      ],
      "answer": "A",
      "explanation": "Untuk translasi T(−1, 4), diperoleh x′ = x − 1 ⇒ x = x′ + 1 dan y′ = y + 4 ⇒ y = y′ − 4. Substitusikan ke y = x² + 2x: y′ − 4 = (x′ + 1)² + 2(x′ + 1) = x′² + 2x′ + 1 + 2x′ + 2 = x′² + 4x′ + 3, sehingga y = x² + 4x + 7. Jawaban: A.",
      "solution": {
        "summary": "Kunci: <strong>A. $y = x^2 + 4x + 7$</strong>",
        "concept": "Berbeda dengan menggeser titik (langsung ditambah), untuk mencari <strong>persamaan kurva bayangan</strong> kita harus menyatakan koordinat lama $(x, y)$ dalam koordinat baru $(x', y')$, lalu mensubstitusikannya ke persamaan kurva awal. Karena digeser $1$ ke kiri ($x' = x - 1$), maka $x = x' + 1$; dan karena digeser $4$ ke atas ($y' = y + 4$), maka $y = y' - 4$.",
        "known": [
          "Persamaan kurva awal: $y = x^2 + 2x$",
          "Translasi: $T(-1, 4)$, artinya $a = -1$ (kiri $1$) dan $b = 4$ (atas $4$)",
          "<strong>Ditanya:</strong> Persamaan kurva bayangan?"
        ],
        "formulaTitle": "Rumus Buku Matematika",
        "formula": "$$\\begin{cases} x' = x + a \\implies x = x' - a \\\\ y' = y + b \\implies y = y' - b \\end{cases}$$",
        "legend": [
          "$(x, y)$ = titik pada kurva asal",
          "$(x', y')$ = titik pada kurva bayangan setelah translasi",
          "$a = -1$ dan $b = 4$ = komponen pergeseran mendatar dan tegak"
        ],
        "steps": [
          "Nyatakan $x$ dan $y$ dalam $x'$ dan $y'$: $$x = x' - (-1) = x' + 1 \\qquad\\text{dan}\\qquad y = y' - 4$$",
          "Substitusikan ke persamaan awal $y = x^2 + 2x$: $$y' - 4 = (x' + 1)^2 + 2(x' + 1)$$",
          "Jabarkan bentuk kuadrat dan perkalian di ruas kanan: $$y' - 4 = (x'^2 + 2x' + 1) + (2x' + 2) = x'^2 + 4x' + 3$$",
          "Pindahkan $-4$ ke ruas kanan menjadi $+4$, lalu hilangkan tanda aksen: $$y' = x'^2 + 4x' + 3 + 4 \\implies y = x^2 + 4x + 7$$"
        ],
        "diagramSvg": "<svg viewBox=\"0 0 600 144\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Diagram alur substitusi translasi T(-1, 4) pada kurva y = x² + 2x\">\n\n                  <rect x=\"12\" y=\"18\" width=\"166\" height=\"72\" rx=\"9\" fill=\"#FBFBFA\" stroke=\"#D4D3CE\"/>\n                  <text x=\"95\" y=\"42\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"10.5\" fill=\"#686764\">KURVA AWAL</text>\n                  <text x=\"95\" y=\"68\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#1A1A1A\">y = x² + 2x</text>\n                  <line x1=\"178\" y1=\"54\" x2=\"226\" y2=\"54\" stroke=\"#1F6C9F\" stroke-width=\"1.8\"/>\n                  <polygon points=\"226,49 236,54 226,59\" fill=\"#1F6C9F\"/>\n                  <text x=\"206\" y=\"42\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"10\" fill=\"#1F6C9F\">T(-1, 4)</text>\n                  <rect x=\"236\" y=\"18\" width=\"160\" height=\"72\" rx=\"9\" fill=\"#E1F3FE\" stroke=\"#BFE0F5\"/>\n                  <text x=\"316\" y=\"42\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"10.5\" fill=\"#1F6C9F\">SUBSTITUSI</text>\n                  <text x=\"316\" y=\"62\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#1F6C9F\">x → x + 1</text>\n                  <text x=\"316\" y=\"79\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#1F6C9F\">y → y − 4</text>\n                  <line x1=\"396\" y1=\"54\" x2=\"432\" y2=\"54\" stroke=\"#346538\" stroke-width=\"2\"/>\n                  <polygon points=\"432,49 442,54 432,59\" fill=\"#346538\"/>\n                  <rect x=\"442\" y=\"14\" width=\"146\" height=\"80\" rx=\"9\" fill=\"#EDF3EC\" stroke=\"#C8DEC5\" stroke-width=\"1.5\"/>\n                  <text x=\"515\" y=\"40\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"10.5\" font-weight=\"600\" fill=\"#346538\">BAYANGAN</text>\n                  <text x=\"515\" y=\"69\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"14.5\" font-weight=\"700\" fill=\"#346538\">y = x² + 4x + 7</text>\n                  <rect x=\"12\" y=\"102\" width=\"576\" height=\"30\" rx=\"6\" fill=\"#F1F0EC\"/>\n                  <text x=\"300\" y=\"121\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"11\" fill=\"#2F3437\">Uji titik (0, 0) → T(−1, 4) → (−1, 4). Ke opsi A: (−1)² + 4(−1) + 7 = 4 (Cocok!)</text>\n                \n</svg>",
        "note": "<strong>Trik cepat uji titik:</strong> Ambil titik termudah di kurva awal, yaitu $(0, 0)$. Setelah digeser $T(-1, 4)$, titiknya menjadi $(-1, 4)$. Masukkan $x = -1$ ke pilihan A: $(-1)^2 + 4(-1) + 7 = 1 - 4 + 7 = 4$ (terbukti tepat)."
      }
    },
    {
      "id": "mtk12-3",
      "number": 3,
      "type": "pg",
      "genre": "Transformasi Geometri",
      "topic": "Translasi Kurva",
      "prompt": "Lintasan sebuah bola yang ditendang pada latihan sepak bola dimodelkan dengan fungsi y = x² − 4x + 1. Pelatih ingin menggeser seluruh lintasan tersebut dengan translasi T(2, −3) pada simulasi komputer. Persamaan lintasan bola setelah digeser adalah ....",
      "promptHtml": "<p>Lintasan sebuah bola yang ditendang pada latihan sepak bola dimodelkan dengan fungsi $y = x^2 - 4x + 1$. Pelatih ingin menggeser seluruh lintasan tersebut dengan translasi $T(2, -3)$ pada simulasi komputer. Persamaan lintasan bola setelah digeser adalah ....</p>",
      "image": {
        "src": "12/assets/mtk/q3-translasi-bola.png",
        "alt": "Ilustrasi lintasan awal bola y = x² − 4x + 1 dengan translasi T(2, −3)",
        "caption": "Ilustrasi Soal No. 3 — Translasi Lintasan Bola"
      },
      "options": [
        {
          "key": "A",
          "text": "y = x² − 4x − 2",
          "html": "$y = x^2 - 4x - 2$"
        },
        {
          "key": "B",
          "text": "y = x² − 8x + 16",
          "html": "$y = x^2 - 8x + 16$"
        },
        {
          "key": "C",
          "text": "y = x² − 8x + 10",
          "html": "$y = x^2 - 8x + 10$"
        },
        {
          "key": "D",
          "text": "y = x² − 4x + 4",
          "html": "$y = x^2 - 4x + 4$"
        },
        {
          "key": "E",
          "text": "y = x² − 8x + 13",
          "html": "$y = x^2 - 8x + 13$"
        }
      ],
      "answer": "C",
      "explanation": "Untuk translasi T(2, −3), berlaku x = x′ − 2 dan y = y′ + 3. Substitusikan ke y = x² − 4x + 1: y′ + 3 = (x′ − 2)² − 4(x′ − 2) + 1 = (x′² − 4x′ + 4) − 4x′ + 8 + 1 = x′² − 8x′ + 13, sehingga y = x² − 8x + 10. Jawaban: C.",
      "solution": {
        "summary": "Kunci: <strong>C. $y = x^2 - 8x + 10$</strong>",
        "concept": "Gunakan substitusi terbalik untuk translasi kurva oleh $T(a, b)$: ganti setiap $x$ dengan $(x - a)$ dan ganti $y$ dengan $(y - b)$. Karena $a = 2$ dan $b = -3$, setiap $x$ diganti $(x' - 2)$ dan $y$ diganti $y' - (-3) = y' + 3$.",
        "known": [
          "Persamaan lintasan awal: $y = x^2 - 4x + 1$",
          "Translasi: $T(2, -3)$, berarti $a = 2$ ($2$ kanan) dan $b = -3$ ($3$ bawah)",
          "<strong>Ditanya:</strong> Persamaan lintasan bayangan setelah digeser?"
        ],
        "formulaTitle": "Rumus Buku Matematika",
        "formula": "$$y' - b = (x' - a)^2 - 4(x' - a) + 1$$",
        "legend": [
          "$a = 2$ = komponen translasi searah sumbu $X$",
          "$b = -3$ = komponen translasi searah sumbu $Y$",
          "$(x', y')$ = koordinat titik setelah digeser"
        ],
        "steps": [
          "Tentukan substitusi koordinat asal: $$x = x' - 2 \\qquad\\text{dan}\\qquad y = y' - (-3) = y' + 3$$",
          "Masukkan ke fungsi $y = x^2 - 4x + 1$: $$y' + 3 = (x' - 2)^2 - 4(x' - 2) + 1$$",
          "Jabarkan $(x' - 2)^2 = x'^2 - 4x' + 4$ dan $-4(x' - 2) = -4x' + 8$: $$y' + 3 = x'^2 - 4x' + 4 - 4x' + 8 + 1 = x'^2 - 8x' + 13$$",
          "Pindahkan $+3$ ke ruas kanan menjadi $-3$: $$y' = x'^2 - 8x' + 13 - 3 \\implies y = x^2 - 8x + 10$$"
        ],
        "diagramSvg": "<svg viewBox=\"0 0 600 144\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Diagram translasi T(2, -3) pada parabola y = x² - 4x + 1\">\n\n                  <rect x=\"12\" y=\"18\" width=\"176\" height=\"72\" rx=\"9\" fill=\"#FBFBFA\" stroke=\"#D4D3CE\"/>\n                  <text x=\"100\" y=\"42\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"10.5\" fill=\"#686764\">PERSAMAAN AWAL</text>\n                  <text x=\"100\" y=\"68\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"14.5\" font-weight=\"700\" fill=\"#1A1A1A\">y = x² − 4x + 1</text>\n                  <line x1=\"188\" y1=\"54\" x2=\"232\" y2=\"54\" stroke=\"#1F6C9F\" stroke-width=\"1.8\"/>\n                  <polygon points=\"232,49 242,54 232,59\" fill=\"#1F6C9F\"/>\n                  <text x=\"214\" y=\"42\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"10\" fill=\"#1F6C9F\">T(2, -3)</text>\n                  <rect x=\"242\" y=\"18\" width=\"150\" height=\"72\" rx=\"9\" fill=\"#E1F3FE\" stroke=\"#BFE0F5\"/>\n                  <text x=\"317\" y=\"42\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"10.5\" fill=\"#1F6C9F\">SUBSTITUSI</text>\n                  <text x=\"317\" y=\"61\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#1F6C9F\">x → x − 2</text>\n                  <text x=\"317\" y=\"78\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#1F6C9F\">y → y + 3</text>\n                  <line x1=\"392\" y1=\"54\" x2=\"426\" y2=\"54\" stroke=\"#346538\" stroke-width=\"2\"/>\n                  <polygon points=\"426,49 436,54 426,59\" fill=\"#346538\"/>\n                  <rect x=\"436\" y=\"14\" width=\"152\" height=\"80\" rx=\"9\" fill=\"#EDF3EC\" stroke=\"#C8DEC5\" stroke-width=\"1.5\"/>\n                  <text x=\"512\" y=\"40\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"10.5\" font-weight=\"600\" fill=\"#346538\">LINTASAN BARU</text>\n                  <text x=\"512\" y=\"69\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"14\" font-weight=\"700\" fill=\"#346538\">y = x² − 8x + 10</text>\n                  <rect x=\"12\" y=\"102\" width=\"576\" height=\"30\" rx=\"6\" fill=\"#F1F0EC\"/>\n                  <text x=\"300\" y=\"121\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"11\" fill=\"#2F3437\">Uji titik (0, 1) → T(2, −3) → (2, −2). Ke opsi C: 2² − 8(2) + 10 = −2 (Cocok!)</text>\n                \n</svg>",
        "note": "<strong>Uji balik titik potong sumbu Y:</strong> Saat $x = 0$, kurva awal memberi $y = 1 \\to$ titik $(0, 1)$. Setelah translasi $T(2, -3)$, titik ini berpindah ke $(2, -2)$. Pada opsi C: $y(2) = 2^2 - 8(2) + 10 = -2$ (cocok; opsi E memberi $+1$ karena lupa memindahkan $+3$)."
      }
    },
    {
      "id": "mtk12-4",
      "number": 4,
      "type": "pg",
      "genre": "Transformasi Geometri",
      "topic": "Refleksi terhadap Sumbu X",
      "prompt": "Pada peta digital sebuah kota, lokasi sekolah ditandai dengan titik B(−3, 5). Seorang pembuat peta membuat versi cermin peta tersebut dengan mencerminkan semua titik terhadap sumbu X. Koordinat lokasi sekolah pada peta bayangan adalah ....",
      "promptHtml": "<p>Pada peta digital sebuah kota, lokasi sekolah ditandai dengan titik $B(-3, 5)$. Seorang pembuat peta membuat versi cermin peta tersebut dengan mencerminkan semua titik terhadap sumbu $X$. Koordinat lokasi sekolah pada peta bayangan adalah ....</p>",
      "options": [
        {
          "key": "A",
          "text": "(3, 5)",
          "html": "$(3, 5)$"
        },
        {
          "key": "B",
          "text": "(−3, −5)",
          "html": "$(-3, -5)$"
        },
        {
          "key": "C",
          "text": "(3, −5)",
          "html": "$(3, -5)$"
        },
        {
          "key": "D",
          "text": "(5, −3)",
          "html": "$(5, -3)$"
        },
        {
          "key": "E",
          "text": "(−5, 3)",
          "html": "$(-5, 3)$"
        }
      ],
      "answer": "B",
      "explanation": "Pencerminan titik (x, y) terhadap sumbu X menghasilkan bayangan (x, −y). Dengan B(−3, 5), nilai x tetap −3 dan y berubah tanda menjadi −5, sehingga B′(−3, −5). Jawaban: B.",
      "solution": {
        "summary": "Kunci: <strong>B. $(-3, -5)$</strong>",
        "concept": "Saat sebuah titik dicerminkan terhadap <strong>sumbu $X$</strong> (garis datar $y = 0$), posisinya hanya terbalik dari atas ke bawah (atau sebaliknya). Karena itu posisi kiri-kanan ($x$) <strong>tetap sama</strong>, sedangkan tinggi-rendah ($y$) <strong>berubah tanda menjadi $-y$</strong>.",
        "known": [
          "Titik lokasi sekolah awal: $B(x, y) = B(-3, 5)$",
          "Garis cermin: sumbu $X$ ($y = 0$)",
          "<strong>Ditanya:</strong> Koordinat bayangan $B'(x', y')$?"
        ],
        "formulaTitle": "Rumus Buku Matematika",
        "formula": "$$B(x, y) \\xrightarrow{M_X} B'(x,\\; -y)$$",
        "legend": [
          "$M_X$ = refleksi (pencerminan) terhadap sumbu $X$",
          "$x$ = absis (tetap, karena cermin berada tepat di sumbu horizontal)",
          "$-y$ = ordinat berlawanan tanda (membalik arah atas $\\leftrightarrow$ bawah)"
        ],
        "steps": [
          "Nilai absis $x$ tidak berubah: $$x' = x = -3$$",
          "Nilai ordinat $y$ dibalik tandanya: $$y' = -y = -5$$",
          "Jadi koordinat bayangan adalah: $$B'(-3, -5)$$"
        ],
        "diagramSvg": "<svg viewBox=\"0 0 600 170\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Diagram pencerminan titik B(-3, 5) terhadap sumbu X menghasilkan B'(-3, -5)\">\n\n                  <rect x=\"24\" y=\"14\" width=\"248\" height=\"142\" rx=\"10\" fill=\"#FBFBFA\" stroke=\"#D4D3CE\"/>\n                  <line x1=\"56\" y1=\"85\" x2=\"246\" y2=\"85\" stroke=\"#9F2F2D\" stroke-width=\"2\" stroke-dasharray=\"5,4\"/>\n                  <line x1=\"210\" y1=\"26\" x2=\"210\" y2=\"144\" stroke=\"#B6B4AD\" stroke-width=\"1.4\"/>\n                  <text x=\"236\" y=\"77\" text-anchor=\"end\" font-family=\"JetBrains Mono, monospace\" font-size=\"10\" font-weight=\"600\" fill=\"#9F2F2D\">Sumbu X (cermin)</text>\n                  <text x=\"218\" y=\"38\" font-family=\"JetBrains Mono, monospace\" font-size=\"10\" fill=\"#686764\">Y</text>\n                  <line x1=\"120\" y1=\"42\" x2=\"120\" y2=\"128\" stroke=\"#1F6C9F\" stroke-width=\"1.6\" stroke-dasharray=\"3,3\"/>\n                  <circle cx=\"120\" cy=\"42\" r=\"5\" fill=\"#1F6C9F\"/>\n                  <text x=\"120\" y=\"32\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#1F6C9F\">B(−3, 5)</text>\n                  <circle cx=\"120\" cy=\"128\" r=\"5.5\" fill=\"#346538\"/>\n                  <text x=\"120\" y=\"146\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#346538\">B′(−3, −5)</text>\n                  <text x=\"108\" y=\"67\" text-anchor=\"end\" font-family=\"JetBrains Mono, monospace\" font-size=\"10\" fill=\"#686764\">5</text>\n                  <text x=\"108\" y=\"111\" text-anchor=\"end\" font-family=\"JetBrains Mono, monospace\" font-size=\"10\" fill=\"#686764\">5</text>\n                  <rect x=\"304\" y=\"34\" width=\"272\" height=\"102\" rx=\"10\" fill=\"#EDF3EC\" stroke=\"#C8DEC5\" stroke-width=\"1.5\"/>\n                  <text x=\"440\" y=\"60\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"10.5\" font-weight=\"600\" fill=\"#346538\">ATURAN CERMIN SUMBU X</text>\n                  <text x=\"440\" y=\"88\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"16\" font-weight=\"700\" fill=\"#1A1A1A\">(−3, 5)  →  (−3, −5)</text>\n                  <text x=\"440\" y=\"114\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"11.5\" fill=\"#346538\">x tetap (−3), hanya y dibalik tandanya</text>\n                \n</svg>",
        "note": "<strong>Cara mengingat anti-tertukar:</strong> Cermin sumbu $X \\to x$ <strong>tetap</strong>, $y$ berubah. Sebaliknya cermin sumbu $Y \\to y$ <strong>tetap</strong>, $x$ berubah."
      }
    },
    {
      "id": "mtk12-5",
      "number": 5,
      "type": "pg",
      "genre": "Transformasi Geometri",
      "topic": "Refleksi Garis y = k",
      "prompt": "Sebuah robot pembersih lantai berada di titik C(2, −7) pada denah ruangan. Pada layar pemrograman, posisi robot dicerminkan terhadap garis y = −2 untuk mensimulasikan posisi robot kedua yang simetris. Posisi robot kedua adalah ....",
      "promptHtml": "<p>Sebuah robot pembersih lantai berada di titik $C(2, -7)$ pada denah ruangan. Pada layar pemrograman, posisi robot dicerminkan terhadap garis $y = -2$ untuk mensimulasikan posisi robot kedua yang simetris. Posisi robot kedua adalah ....</p>",
      "options": [
        {
          "key": "A",
          "text": "(−7, 2)",
          "html": "$(-7, 2)$"
        },
        {
          "key": "B",
          "text": "(−2, 7)",
          "html": "$(-2, 7)$"
        },
        {
          "key": "C",
          "text": "(7, −2)",
          "html": "$(7, -2)$"
        },
        {
          "key": "D",
          "text": "(−7, −2)",
          "html": "$(-7, -2)$"
        },
        {
          "key": "E",
          "text": "(2, 3)",
          "html": "$(2, 3)$"
        }
      ],
      "answer": "E",
      "explanation": "Refleksi terhadap garis horizontal y = k menghasilkan (x, 2k − y). Untuk C(2, −7) dengan k = −2: x′ = 2, y′ = 2(−2) − (−7) = −4 + 7 = 3. Jadi C′(2, 3). Jawaban: E.",
      "solution": {
        "summary": "Kunci: <strong>E. $(2, 3)$</strong>",
        "concept": "Garis $y = -2$ adalah garis mendatar (seperti sumbu $X$ yang digeser). Oleh karena itu posisi kiri-kanan ($x$) tetap $2$, sedangkan posisi vertikalnya memantul sama jauh di sisi lain cermin. Dari $y = -7$ ke cermin $y = -2$ berjarak $5$ satuan ke atas, sehingga bayangannya berada $5$ satuan lagi di atas $-2$, yaitu $-2 + 5 = 3$.",
        "known": [
          "Posisi robot awal: $C(x, y) = C(2, -7)$",
          "Garis cermin horizontal: $y = k$ dengan $k = -2$",
          "<strong>Ditanya:</strong> Posisi bayangan $C'(x', y')$?"
        ],
        "formulaTitle": "Rumus Buku Matematika",
        "formula": "$$C(x, y) \\xrightarrow{M_{y=k}} C'(x,\\; 2k - y)$$",
        "legend": [
          "$M_{y=k}$ = pencerminan terhadap garis datar $y = k$",
          "$k = -2$ = posisi cermin pada sumbu $Y$",
          "$2k - y$ = rumus ordinat bayangan (jarak benda ke cermin sama dengan cermin ke bayangan)"
        ],
        "steps": [
          "Karena cermin berupa garis datar $y = -2$, koordinat $x$ tetap: $$x' = x = 2$$",
          "Hitung koordinat $y'$ menggunakan $y' = 2k - y$: $$y' = 2(-2) - (-7) = -4 + 7 = 3$$",
          "Diperoleh posisi robot kedua: $$C'(2, 3)$$"
        ],
        "diagramSvg": "<svg viewBox=\"0 0 600 168\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Diagram pencerminan C(2, -7) terhadap garis y = -2 menjadi C'(2, 3)\">\n\n                  <rect x=\"24\" y=\"14\" width=\"236\" height=\"140\" rx=\"10\" fill=\"#FBFBFA\" stroke=\"#D4D3CE\"/>\n                  <line x1=\"48\" y1=\"84\" x2=\"236\" y2=\"84\" stroke=\"#9F2F2D\" stroke-width=\"2\" stroke-dasharray=\"5,4\"/>\n                  <text x=\"232\" y=\"76\" text-anchor=\"end\" font-family=\"JetBrains Mono, monospace\" font-size=\"10.5\" font-weight=\"600\" fill=\"#9F2F2D\">Cermin y = −2</text>\n                  <line x1=\"112\" y1=\"38\" x2=\"112\" y2=\"130\" stroke=\"#1F6C9F\" stroke-width=\"1.8\" stroke-dasharray=\"3,3\"/>\n                  <circle cx=\"112\" cy=\"38\" r=\"5.5\" fill=\"#346538\"/>\n                  <text x=\"124\" y=\"42\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"12.5\" font-weight=\"700\" fill=\"#346538\">C′(2, 3)</text>\n                  <circle cx=\"112\" cy=\"130\" r=\"5.5\" fill=\"#1F6C9F\"/>\n                  <text x=\"124\" y=\"134\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"12.5\" font-weight=\"700\" fill=\"#1F6C9F\">C(2, −7)</text>\n                  <text x=\"102\" y=\"64\" text-anchor=\"end\" font-family=\"JetBrains Mono, monospace\" font-size=\"10\" fill=\"#686764\">+5</text>\n                  <text x=\"102\" y=\"112\" text-anchor=\"end\" font-family=\"JetBrains Mono, monospace\" font-size=\"10\" fill=\"#686764\">+5</text>\n                  <rect x=\"288\" y=\"30\" width=\"288\" height=\"108\" rx=\"10\" fill=\"#EDF3EC\" stroke=\"#C8DEC5\" stroke-width=\"1.5\"/>\n                  <text x=\"432\" y=\"56\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"10.5\" font-weight=\"600\" fill=\"#346538\">CEK JARAK SIMETRIS</text>\n                  <text x=\"432\" y=\"82\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"13.5\" font-weight=\"700\" fill=\"#1A1A1A\">−7  ──(+5)──▶  −2  ──(+5)──▶  +3</text>\n                  <text x=\"432\" y=\"112\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"12\" fill=\"#346538\">Koordinat x tetap 2  ⇒  C′(2, 3)</text>\n                \n</svg>",
        "note": "<strong>Uji titik tengah:</strong> Nilai tengah $y$ antara $C(2, -7)$ dan $C'(2, 3)$ adalah $\\frac{-7 + 3}{2} = \\frac{-4}{2} = -2$, tepat di cermin $y = -2$."
      }
    },
    {
      "id": "mtk12-6",
      "number": 6,
      "type": "pg",
      "genre": "Transformasi Geometri",
      "topic": "Refleksi Kurva terhadap x = h",
      "prompt": "Gerbang sebuah taman berbentuk lengkung yang dimodelkan dengan fungsi y = x² − 4x + 3. Perancang taman ingin membuat gerbang kedua yang merupakan bayangan cermin gerbang pertama terhadap pagar lurus yang berada pada garis x = 1. Persamaan lengkung gerbang kedua adalah ....",
      "promptHtml": "<p>Gerbang sebuah taman berbentuk lengkung yang dimodelkan dengan fungsi $y = x^2 - 4x + 3$. Perancang taman ingin membuat gerbang kedua yang merupakan bayangan cermin gerbang pertama terhadap pagar lurus yang berada pada garis $x = 1$. Persamaan lengkung gerbang kedua adalah ....</p>",
      "image": {
        "src": "12/assets/mtk/q6-refleksi-gerbang.png",
        "alt": "Ilustrasi pencerminan gerbang lengkung y = x² − 4x + 3 terhadap garis x = 1",
        "caption": "Ilustrasi Soal No. 6 — Refleksi Gerbang Taman"
      },
      "options": [
        {
          "key": "A",
          "text": "y = x² − 1",
          "html": "$y = x^2 - 1$"
        },
        {
          "key": "B",
          "text": "y = x² + 4x + 3",
          "html": "$y = x^2 + 4x + 3$"
        },
        {
          "key": "C",
          "text": "y = −x² + 4x − 3",
          "html": "$y = -x^2 + 4x - 3$"
        },
        {
          "key": "D",
          "text": "y = x² − 4x + 3",
          "html": "$y = x^2 - 4x + 3$"
        },
        {
          "key": "E",
          "text": "y = x² + 1",
          "html": "$y = x^2 + 1$"
        }
      ],
      "answer": "A",
      "explanation": "Refleksi terhadap garis x = 1 memetakan (x, y) ke (x′, y′) dengan x′ = 2(1) − x = 2 − x dan y′ = y, sehingga x = 2 − x′ dan y = y′. Substitusikan ke y = x² − 4x + 3: y′ = (2 − x′)² − 4(2 − x′) + 3 = (4 − 4x′ + x′²) − (8 − 4x′) + 3 = x′² − 1. Jawaban: A.",
      "solution": {
        "summary": "Kunci: <strong>A. $y = x^2 - 1$</strong>",
        "concept": "Pencerminan terhadap garis vertikal $x = h$ membalik posisi kiri-kanan terhadap garis $x = h$ dengan aturan $x' = 2h - x$ dan $y' = y$. Karena sifat cermin bersifat bolak-balik, berlaku pula $x = 2h - x'$. Pada gambar tampak puncak parabola $(2, -1)$ memantul menjadi $(0, -1)$, sehingga sumbu simetri gerbang kedua berada tepat di sumbu $Y$ ($x = 0$).",
        "known": [
          "Persamaan gerbang pertama: $y = x^2 - 4x + 3$",
          "Garis cermin vertikal: $x = h$ dengan $h = 1$",
          "<strong>Ditanya:</strong> Persamaan lengkung gerbang kedua?"
        ],
        "formulaTitle": "Rumus Buku Matematika",
        "formula": "$$\\begin{cases} x' = 2h - x \\implies x = 2h - x' \\\\ y' = y \\implies y = y' \\end{cases}$$",
        "legend": [
          "$h = 1$ = garis cermin vertikal $x = 1$",
          "$(x, y)$ = titik pada kurva awal",
          "$(x', y')$ = titik pada kurva bayangan"
        ],
        "steps": [
          "Substitusikan $h = 1$ untuk menyatakan $x$ dan $y$: $$x = 2(1) - x' = 2 - x' \\qquad\\text{dan}\\qquad y = y'$$",
          "Masukkan $x = 2 - x'$ dan $y = y'$ ke persamaan $y = x^2 - 4x + 3$: $$y' = (2 - x')^2 - 4(2 - x') + 3$$",
          "Jabarkan setiap suku dengan teliti: $$y' = (4 - 4x' + x'^2) - 8 + 4x' + 3$$",
          "Kelompokkan suku sejenis (perhatikan $-4x' + 4x' = 0$): $$y' = x'^2 + (4 - 8 + 3) = x'^2 - 1 \\implies y = x^2 - 1$$"
        ],
        "diagramSvg": "<svg viewBox=\"0 0 600 144\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Diagram pencerminan puncak (2, -1) terhadap garis x = 1 ke (0, -1)\">\n\n                  <rect x=\"16\" y=\"18\" width=\"166\" height=\"72\" rx=\"9\" fill=\"#EDF3EC\" stroke=\"#C8DEC5\" stroke-width=\"1.5\"/>\n                  <text x=\"99\" y=\"42\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"10.5\" font-weight=\"600\" fill=\"#346538\">BAYANGAN (x = 0)</text>\n                  <text x=\"99\" y=\"69\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"14\" font-weight=\"700\" fill=\"#346538\">Puncak (0, −1)</text>\n                  <line x1=\"182\" y1=\"54\" x2=\"236\" y2=\"54\" stroke=\"#9F2F2D\" stroke-width=\"1.8\" stroke-dasharray=\"4,3\"/>\n                  <rect x=\"236\" y=\"22\" width=\"128\" height=\"64\" rx=\"9\" fill=\"#FDEBEC\" stroke=\"#F2C7C9\"/>\n                  <text x=\"300\" y=\"47\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"10.5\" fill=\"#9F2F2D\">CERMIN</text>\n                  <text x=\"300\" y=\"70\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#9F2F2D\">x = 1</text>\n                  <line x1=\"364\" y1=\"54\" x2=\"418\" y2=\"54\" stroke=\"#1F6C9F\" stroke-width=\"1.8\" stroke-dasharray=\"4,3\"/>\n                  <rect x=\"418\" y=\"18\" width=\"166\" height=\"72\" rx=\"9\" fill=\"#E1F3FE\" stroke=\"#BFE0F5\"/>\n                  <text x=\"501\" y=\"42\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"10.5\" fill=\"#1F6C9F\">KURVA AWAL (x = 2)</text>\n                  <text x=\"501\" y=\"69\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"14\" font-weight=\"700\" fill=\"#1F6C9F\">Puncak (2, −1)</text>\n                  <rect x=\"16\" y=\"102\" width=\"568\" height=\"30\" rx=\"6\" fill=\"#F1F0EC\"/>\n                  <text x=\"300\" y=\"121\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"11.5\" fill=\"#2F3437\">Substitusi x → (2 − x) ke y = x² − 4x + 3  ⇒  y = (2 − x)² − 4(2 − x) + 3 = x² − 1</text>\n                \n</svg>",
        "note": "<strong>Uji balik dengan puncak:</strong> Pada $y = x^2 - 1$, titik puncaknya di $x = 0, y = -1$, cocok dengan label $(0, -1)$ pada gambar. Jika memilih $y = x^2 + 1$, saat $x = 0$ nilainya $+1$ (salah tanda)."
      }
    },
    {
      "id": "mtk12-7",
      "number": 7,
      "type": "pg",
      "genre": "Transformasi Geometri",
      "topic": "Refleksi Garis y = -x",
      "prompt": "Pada layar sebuah aplikasi navigasi, jalur kereta api lurus digambarkan dengan fungsi linear y = 2x + 3. Aplikasi tersebut memiliki fitur tampilan cermin yang mencerminkan seluruh jalur terhadap garis y = −x. Persamaan jalur kereta api pada tampilan cermin adalah ....",
      "promptHtml": "<p>Pada layar sebuah aplikasi navigasi, jalur kereta api lurus digambarkan dengan fungsi linear $y = 2x + 3$. Aplikasi tersebut memiliki fitur tampilan cermin yang mencerminkan seluruh jalur terhadap garis $y = -x$. Persamaan jalur kereta api pada tampilan cermin adalah ....</p>",
      "options": [
        {
          "key": "A",
          "text": "y = (x + 3)/2",
          "html": "$y = \\dfrac{x + 3}{2}$"
        },
        {
          "key": "B",
          "text": "y = (x − 3)/2",
          "html": "$y = \\dfrac{x - 3}{2}$"
        },
        {
          "key": "C",
          "text": "y = −(x + 3)/2",
          "html": "$y = -\\dfrac{x + 3}{2}$"
        },
        {
          "key": "D",
          "text": "y = 2x − 3",
          "html": "$y = 2x - 3$"
        },
        {
          "key": "E",
          "text": "y = −2x − 3",
          "html": "$y = -2x - 3$"
        }
      ],
      "answer": "A",
      "explanation": "Pencerminan terhadap garis y = −x memetakan (x, y) menjadi (−y, −x), sehingga x′ = −y (y = −x′) dan y′ = −x (x = −y′). Substitusikan ke y = 2x + 3: −x′ = 2(−y′) + 3 ⇒ −x′ = −2y′ + 3 ⇒ 2y′ = x′ + 3 ⇒ y = (x + 3)/2. Jawaban: A.",
      "solution": {
        "summary": "Kunci: <strong>A. $y = \\dfrac{x + 3}{2}$</strong>",
        "concept": "Pencerminan terhadap garis miring $y = -x$ melakukan dua hal sekaligus: <strong>menukar $x$ dan $y$</strong>, sekaligus <strong>membalik tanda keduanya</strong>. Jadi $x$ berubah menjadi $-y'$ dan $y$ berubah menjadi $-x'$.",
        "known": [
          "Persamaan jalur kereta awal: $y = 2x + 3$",
          "Garis cermin: $y = -x$",
          "<strong>Ditanya:</strong> Persamaan jalur bayangan?"
        ],
        "formulaTitle": "Rumus Buku Matematika",
        "formula": "$$(x, y) \\xrightarrow{M_{y=-x}} (x', y') = (-y, -x) \\implies \\begin{cases} x = -y' \\\\ y = -x' \\end{cases}$$",
        "legend": [
          "$M_{y=-x}$ = pencerminan terhadap garis $y = -x$",
          "$x = -y'$ = pengganti variabel $x$ pada persamaan asal",
          "$y = -x'$ = pengganti variabel $y$ pada persamaan asal"
        ],
        "steps": [
          "Substitusikan $x = -y'$ dan $y = -x'$ ke persamaan $y = 2x + 3$: $$-x' = 2(-y') + 3$$",
          "Sederhanakan ruas kanan dan pindahkan suku agar $y'$ bernilai positif: $$-x' = -2y' + 3 \\implies 2y' = x' + 3$$",
          "Bagi kedua ruas dengan $2$, lalu hilangkan tanda aksen: $$y' = \\frac{x' + 3}{2} \\implies y = \\frac{x + 3}{2}$$"
        ],
        "diagramSvg": "<svg viewBox=\"0 0 600 144\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Diagram alur refleksi garis y = 2x + 3 terhadap garis y = -x\">\n\n                  <rect x=\"14\" y=\"18\" width=\"154\" height=\"72\" rx=\"9\" fill=\"#FBFBFA\" stroke=\"#D4D3CE\"/>\n                  <text x=\"91\" y=\"42\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"10.5\" fill=\"#686764\">GARIS AWAL</text>\n                  <text x=\"91\" y=\"69\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"15.5\" font-weight=\"700\" fill=\"#1A1A1A\">y = 2x + 3</text>\n                  <line x1=\"168\" y1=\"54\" x2=\"214\" y2=\"54\" stroke=\"#1F6C9F\" stroke-width=\"1.8\"/>\n                  <polygon points=\"214,49 224,54 214,59\" fill=\"#1F6C9F\"/>\n                  <text x=\"195\" y=\"42\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"10\" fill=\"#1F6C9F\">y = -x</text>\n                  <rect x=\"224\" y=\"18\" width=\"166\" height=\"72\" rx=\"9\" fill=\"#E1F3FE\" stroke=\"#BFE0F5\"/>\n                  <text x=\"307\" y=\"42\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"10.5\" fill=\"#1F6C9F\">TUKAR &amp; NEGATIFKAN</text>\n                  <text x=\"307\" y=\"61\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#1F6C9F\">x → −y′ , y → −x′</text>\n                  <text x=\"307\" y=\"79\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"12\" fill=\"#1F6C9F\">−x′ = −2y′ + 3</text>\n                  <line x1=\"390\" y1=\"54\" x2=\"430\" y2=\"54\" stroke=\"#346538\" stroke-width=\"2\"/>\n                  <polygon points=\"430,49 440,54 430,59\" fill=\"#346538\"/>\n                  <rect x=\"440\" y=\"14\" width=\"146\" height=\"80\" rx=\"9\" fill=\"#EDF3EC\" stroke=\"#C8DEC5\" stroke-width=\"1.5\"/>\n                  <text x=\"513\" y=\"40\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"10.5\" font-weight=\"600\" fill=\"#346538\">BAYANGAN</text>\n                  <text x=\"513\" y=\"70\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"15.5\" font-weight=\"700\" fill=\"#346538\">y = (x + 3)/2</text>\n                  <rect x=\"14\" y=\"102\" width=\"572\" height=\"30\" rx=\"6\" fill=\"#F1F0EC\"/>\n                  <text x=\"300\" y=\"121\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"11\" fill=\"#2F3437\">Cek titik (0, 3) → refleksi y = −x → (−3, 0). Ke opsi A: (−3 + 3)/2 = 0 (Cocok!)</text>\n                \n</svg>",
        "note": "<strong>Uji dua titik:</strong> Pada $y = 2x + 3$, ambil $(0, 3) \\xrightarrow{y=-x} (-3, 0)$ dan $(-1, 1) \\xrightarrow{y=-x} (-1, 1)$. Masukkan ke opsi A: $y(-3) = \\frac{-3+3}{2} = 0$ dan $y(-1) = \\frac{-1+3}{2} = 1$ (keduanya tepat)."
      }
    },
    {
      "id": "mtk12-8",
      "number": 8,
      "type": "pg",
      "genre": "Transformasi Geometri",
      "topic": "Refleksi Garis y = x",
      "prompt": "Jalur penerbangan sebuah pesawat model pada layar simulator dinyatakan dengan fungsi linear y = 3x − 6. Untuk membuat jalur pesawat kedua, jalur tersebut dicerminkan terhadap garis y = x. Persamaan jalur pesawat kedua adalah ....",
      "promptHtml": "<p>Jalur penerbangan sebuah pesawat model pada layar simulator dinyatakan dengan fungsi linear $y = 3x - 6$. Untuk membuat jalur pesawat kedua, jalur tersebut dicerminkan terhadap garis $y = x$. Persamaan jalur pesawat kedua adalah ....</p>",
      "image": {
        "src": "12/assets/mtk/q8-refleksi-pesawat.png",
        "alt": "Ilustrasi pencerminan jalur pesawat y = 3x − 6 terhadap garis y = x",
        "caption": "Ilustrasi Soal No. 8 — Refleksi Jalur Pesawat"
      },
      "options": [
        {
          "key": "A",
          "text": "y = ⅓x + 2",
          "html": "$y = \\frac{1}{3}x + 2$"
        },
        {
          "key": "B",
          "text": "y = 3x + 6",
          "html": "$y = 3x + 6$"
        },
        {
          "key": "C",
          "text": "y = −3x + 6",
          "html": "$y = -3x + 6$"
        },
        {
          "key": "D",
          "text": "y = ⅓x − 2",
          "html": "$y = \\frac{1}{3}x - 2$"
        },
        {
          "key": "E",
          "text": "y = −⅓x + 2",
          "html": "$y = -\\frac{1}{3}x + 2$"
        }
      ],
      "answer": "A",
      "explanation": "Pencerminan terhadap garis y = x cukup menukar x dan y (x = y′ dan y = x′). Dari y = 3x − 6 menjadi x′ = 3y′ − 6 ⇒ 3y′ = x′ + 6 ⇒ y = (1/3)x + 2. Jawaban: A.",
      "solution": {
        "summary": "Kunci: <strong>A. $y = \\frac{1}{3}x + 2$</strong>",
        "concept": "Pencerminan terhadap garis diagonal $y = x$ sangat mudah: cukup <strong>tukar posisi $x$ dan $y$</strong> (sama persis dengan mencari <em>fungsi invers</em>). Titik $(0, -6)$ pada jalur pertama otomatis memantul menjadi $(-6, 0)$ pada jalur kedua.",
        "known": [
          "Persamaan jalur pesawat I: $y = 3x - 6$",
          "Garis refleksi: $y = x$",
          "<strong>Ditanya:</strong> Persamaan jalur pesawat II?"
        ],
        "formulaTitle": "Rumus Buku Matematika",
        "formula": "$$(x, y) \\xrightarrow{M_{y=x}} (x', y') = (y, x) \\implies \\begin{cases} x = y' \\\\ y = x' \\end{cases}$$",
        "legend": [
          "$M_{y=x}$ = pencerminan terhadap garis $y = x$",
          "$x = y'$ dan $y = x'$ = variabel $x$ dan $y$ saling bertukar tempat"
        ],
        "steps": [
          "Tukarkan $x \\to y'$ dan $y \\to x'$ ke persamaan $y = 3x - 6$: $$x' = 3y' - 6$$",
          "Pindahkan $-6$ ke sisi $x'$ agar suku $y'$ berdiri sendiri: $$3y' = x' + 6$$",
          "Bagi kedua ruas dengan $3$ dan hilangkan aksen: $$y' = \\frac{x' + 6}{3} = \\frac{1}{3}x' + 2 \\implies y = \\frac{1}{3}x + 2$$"
        ],
        "diagramSvg": "<svg viewBox=\"0 0 600 144\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Diagram pertukaran x dan y pada pencerminan garis y = 3x - 6 terhadap y = x\">\n\n                  <rect x=\"14\" y=\"18\" width=\"166\" height=\"72\" rx=\"9\" fill=\"#E1F3FE\" stroke=\"#BFE0F5\"/>\n                  <text x=\"97\" y=\"42\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"10.5\" fill=\"#1F6C9F\">JALUR PESAWAT I</text>\n                  <text x=\"97\" y=\"69\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"15.5\" font-weight=\"700\" fill=\"#1F6C9F\">y = 3x − 6</text>\n                  <line x1=\"180\" y1=\"54\" x2=\"240\" y2=\"54\" stroke=\"#956400\" stroke-width=\"2\"/>\n                  <polygon points=\"240,49 250,54 240,59\" fill=\"#956400\"/>\n                  <text x=\"214\" y=\"41\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"10.5\" fill=\"#956400\">tukar x ↔ y</text>\n                  <rect x=\"250\" y=\"18\" width=\"136\" height=\"72\" rx=\"9\" fill=\"#FBF3DB\" stroke=\"#EAD8A4\"/>\n                  <text x=\"318\" y=\"42\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"10.5\" fill=\"#956400\">BENTUK TUKAR</text>\n                  <text x=\"318\" y=\"69\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#956400\">x = 3y − 6</text>\n                  <line x1=\"386\" y1=\"54\" x2=\"430\" y2=\"54\" stroke=\"#346538\" stroke-width=\"2\"/>\n                  <polygon points=\"430,49 440,54 430,59\" fill=\"#346538\"/>\n                  <rect x=\"440\" y=\"14\" width=\"146\" height=\"80\" rx=\"9\" fill=\"#EDF3EC\" stroke=\"#C8DEC5\" stroke-width=\"1.5\"/>\n                  <text x=\"513\" y=\"40\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"10.5\" font-weight=\"600\" fill=\"#346538\">JALUR PESAWAT II</text>\n                  <text x=\"513\" y=\"70\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"15.5\" font-weight=\"700\" fill=\"#346538\">y = ⅓x + 2</text>\n                  <rect x=\"14\" y=\"102\" width=\"572\" height=\"30\" rx=\"6\" fill=\"#F1F0EC\"/>\n                  <text x=\"300\" y=\"121\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"11.5\" fill=\"#2F3437\">Cek titik (0, −6) dan (2, 0) pada Jalur I  →  refleksi y = x menjadi (−6, 0) dan (0, 2)  →  y = ⅓x + 2</text>\n                \n</svg>",
        "note": "<strong>Koneksi dengan Kelas XI:</strong> Pencerminan grafik fungsi $y = f(x)$ terhadap garis $y = x$ menghasilkan grafik <strong>fungsi invers</strong> $y = f^{-1}(x)$!"
      }
    },
    {
      "id": "mtk12-9",
      "number": 9,
      "type": "pg",
      "genre": "Transformasi Geometri",
      "topic": "Rotasi 90° Searah Jarum Jam",
      "prompt": "Sebuah titik cahaya pada layar proyektor berada pada koordinat E(3, 4) dengan pusat layar sebagai titik asal O(0, 0). Layar tersebut kemudian diputar sebesar 90° searah jarum jam terhadap titik O. Koordinat titik cahaya setelah layar diputar adalah ....",
      "promptHtml": "<p>Sebuah titik cahaya pada layar proyektor berada pada koordinat $E(3, 4)$ dengan pusat layar sebagai titik asal $O(0, 0)$. Layar tersebut kemudian diputar sebesar $90^\\circ$ searah jarum jam terhadap titik $O$. Koordinat titik cahaya setelah layar diputar adalah ....</p>",
      "options": [
        {
          "key": "A",
          "text": "(4, −3)",
          "html": "$(4, -3)$"
        },
        {
          "key": "B",
          "text": "(−4, 3)",
          "html": "$(-4, 3)$"
        },
        {
          "key": "C",
          "text": "(−3, −4)",
          "html": "$(-3, -4)$"
        },
        {
          "key": "D",
          "text": "(3, −4)",
          "html": "$(3, -4)$"
        },
        {
          "key": "E",
          "text": "(−4, −3)",
          "html": "$(-4, -3)$"
        }
      ],
      "answer": "A",
      "explanation": "Rotasi 90° searah jarum jam (sudut −90°) berpusat di O(0, 0) memetakan (x, y) → (y, −x). Dengan E(3, 4), bayangannya adalah E′(4, −3). Jawaban: A.",
      "solution": {
        "summary": "Kunci: <strong>A. $(4, -3)$</strong>",
        "concept": "Pada koordinat Kartesius, arah putar baku adalah <strong>berlawanan jarum jam ($+$)</strong>. Jadi putaran $90^\\circ$ <strong>searah jarum jam</strong> bernilai negatif ($\\theta = -90^\\circ$). Secara visual, titik $E(3, 4)$ berada di <strong>Kuadran I</strong>; jika diputar seperempat putaran mengikuti jarum jam, ia turun tepat ke <strong>Kuadran IV</strong> ($x > 0, y < 0$).",
        "known": [
          "Titik awal: $E(x, y) = E(3, 4)$",
          "Pusat rotasi: titik asal $O(0, 0)$",
          "Sudut putar: $90^\\circ$ searah jarum jam ($\\theta = -90^\\circ$)",
          "<strong>Ditanya:</strong> Koordinat bayangan $E'(x', y')$?"
        ],
        "formulaTitle": "Rumus Buku Matematika",
        "formula": "$$\\begin{pmatrix} x' \\\\ y' \\end{pmatrix} = \\begin{pmatrix} \\cos \\theta & -\\sin \\theta \\\\ \\sin \\theta & \\cos \\theta \\end{pmatrix} \\begin{pmatrix} x \\\\ y \\end{pmatrix} \\qquad\\text{untuk } \\theta = -90^\\circ \\implies (x, y) \\mapsto (y, -x)$$",
        "legend": [
          "$\\theta = -90^\\circ$ = sudut rotasi negatif karena searah jarum jam ($\\cos(-90^\\circ) = 0,\\; \\sin(-90^\\circ) = -1$)",
          "$(x', y') = (y, -x)$ = rumus cepat rotasi $90^\\circ$ searah jarum jam pusat $O(0, 0)$"
        ],
        "steps": [
          "Gunakan rumus matriks rotasi dengan $\\theta = -90^\\circ$: $$x' = x\\cos(-90^\\circ) - y\\sin(-90^\\circ) = 3(0) - 4(-1) = 4$$",
          "Hitung komponen $y'$: $$y' = x\\sin(-90^\\circ) + y\\cos(-90^\\circ) = 3(-1) + 4(0) = -3$$",
          "Atau langsung pakai aturan $(x, y) \\mapsto (y, -x)$: $$E(3, 4) \\mapsto E'(4, -3)$$"
        ],
        "diagramSvg": "<svg viewBox=\"0 0 600 172\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Diagram rotasi E(3, 4) sebesar 90 derajat searah jarum jam ke E'(4, -3)\">\n\n                  <rect x=\"24\" y=\"14\" width=\"248\" height=\"144\" rx=\"10\" fill=\"#FBFBFA\" stroke=\"#D4D3CE\"/>\n                  <line x1=\"48\" y1=\"88\" x2=\"250\" y2=\"88\" stroke=\"#B6B4AD\" stroke-width=\"1.4\"/>\n                  <line x1=\"128\" y1=\"24\" x2=\"128\" y2=\"148\" stroke=\"#B6B4AD\" stroke-width=\"1.4\"/>\n                  <circle cx=\"128\" cy=\"88\" r=\"3.5\" fill=\"#1A1A1A\"/>\n                  <text x=\"116\" y=\"102\" font-family=\"JetBrains Mono, monospace\" font-size=\"10\" fill=\"#686764\">O</text>\n                  <line x1=\"128\" y1=\"88\" x2=\"173\" y2=\"38\" stroke=\"#1F6C9F\" stroke-width=\"1.6\"/>\n                  <circle cx=\"173\" cy=\"38\" r=\"5\" fill=\"#1F6C9F\"/>\n                  <text x=\"182\" y=\"42\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#1F6C9F\">E(3, 4)</text>\n                  <path d=\"M 183 56 A 58 58 0 0 1 192 106\" fill=\"none\" stroke=\"#956400\" stroke-width=\"2\"/>\n                  <polygon points=\"188,104 196,112 197,101\" fill=\"#956400\"/>\n                  <text x=\"206\" y=\"78\" font-family=\"JetBrains Mono, monospace\" font-size=\"10\" font-weight=\"600\" fill=\"#956400\">−90°</text>\n                  <line x1=\"128\" y1=\"88\" x2=\"188\" y2=\"124\" stroke=\"#346538\" stroke-width=\"1.8\"/>\n                  <circle cx=\"188\" cy=\"124\" r=\"5.5\" fill=\"#346538\"/>\n                  <text x=\"198\" y=\"129\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#346538\">E′(4, −3)</text>\n                  <rect x=\"296\" y=\"28\" width=\"280\" height=\"114\" rx=\"10\" fill=\"#EDF3EC\" stroke=\"#C8DEC5\" stroke-width=\"1.5\"/>\n                  <text x=\"436\" y=\"54\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"10.5\" font-weight=\"600\" fill=\"#346538\">HAFALAN KUADRAN ROTASI 90°</text>\n                  <text x=\"436\" y=\"80\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"12.5\" font-weight=\"700\" fill=\"#1A1A1A\">Searah (−90°):  (x, y) → (y, −x)</text>\n                  <text x=\"436\" y=\"102\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"12\" fill=\"#686764\">Berlawanan (+90°):  (x, y) → (−y, x)</text>\n                  <text x=\"436\" y=\"126\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"11\" fill=\"#346538\">Kuadran I (3, 4) → Kuadran IV (4, −3)</text>\n                \n</svg>",
        "note": "<strong>Cek kuadran:</strong> Titik $E(3, 4)$ ada di Kuadran I (kanan-atas). Diputar $90^\\circ$ searah jarum jam harus jatuh ke Kuadran IV (kanan-bawah: $x$ positif, $y$ negatif), yaitu $(4, -3)$."
      }
    },
    {
      "id": "mtk12-10",
      "number": 10,
      "type": "pg",
      "genre": "Transformasi Geometri",
      "topic": "Komposisi Transformasi",
      "prompt": "Sebuah jalur kabel listrik lurus pada denah gedung dinyatakan dengan persamaan y = 2x + 1. Teknisi membuat jalur kabel cadangan dengan mencerminkan jalur tersebut terhadap sumbu X, kemudian memutar hasilnya sebesar 90° berlawanan arah jarum jam dengan pusat O(0, 0). Persamaan jalur kabel cadangan adalah ....",
      "promptHtml": "<p>Sebuah jalur kabel listrik lurus pada denah gedung dinyatakan dengan persamaan $y = 2x + 1$. Teknisi membuat jalur kabel cadangan dengan mencerminkan jalur tersebut terhadap sumbu $X$, kemudian memutar hasilnya sebesar $90^\\circ$ berlawanan arah jarum jam dengan pusat $O(0, 0)$. Persamaan jalur kabel cadangan adalah ....</p>",
      "options": [
        {
          "key": "A",
          "text": "y = −(x − 1)/2",
          "html": "$y = -\\dfrac{x - 1}{2}$"
        },
        {
          "key": "B",
          "text": "y = (x + 1)/2",
          "html": "$y = \\dfrac{x + 1}{2}$"
        },
        {
          "key": "C",
          "text": "y = 2x − 1",
          "html": "$y = 2x - 1$"
        },
        {
          "key": "D",
          "text": "y = (x − 1)/2",
          "html": "$y = \\dfrac{x - 1}{2}$"
        },
        {
          "key": "E",
          "text": "y = 2x + 1",
          "html": "$y = 2x + 1$"
        }
      ],
      "answer": "D",
      "explanation": "Tahap 1 (refleksi sumbu X): (x₁, y₁) = (x, −y). Tahap 2 (rotasi +90°): (x′, y′) = (−y₁, x₁) = (−(−y), x) = (y, x). Jadi komposisi kedua transformasi ini setara dengan x = y′ dan y = x′. Substitusi ke y = 2x + 1 menghasilkan x′ = 2y′ + 1 ⇒ y = (x − 1)/2. Jawaban: D.",
      "solution": {
        "summary": "Kunci: <strong>D. $y = \\dfrac{x - 1}{2}$</strong>",
        "concept": "Pada <strong>komposisi transformasi</strong>, kerjakan secara berurutan sesuai kalimat soal: pertama dicerminkan terhadap sumbu $X$ ($(x, y) \\to (x, -y)$), lalu diputar $+90^\\circ$ berlawanan jarum jam ($(x_1, y_1) \\to (-y_1, x_1)$). Menariknya, gabungan kedua langkah tersebut menghasilkan $(y, x)$ — sama seperti mencerminkan terhadap garis $y = x$!",
        "known": [
          "Persamaan garis awal: $y = 2x + 1$",
          "Transformasi 1 ($T_1$): refleksi terhadap sumbu $X$",
          "Transformasi 2 ($T_2$): rotasi $R[O, +90^\\circ]$ (berlawanan jarum jam)",
          "<strong>Ditanya:</strong> Persamaan garis bayangan akhir?"
        ],
        "formulaTitle": "Rumus Buku Matematika",
        "formula": "$$(x, y) \\xrightarrow{M_X} (x_1, y_1) = (x, -y) \\xrightarrow{R[O,+90^\\circ]} (x', y') = (-y_1, x_1) = (y, x)$$",
        "legend": [
          "$(x_1, y_1)$ = bayangan sementara sesudah refleksi sumbu $X$",
          "$(x', y')$ = bayangan akhir sesudah rotasi $+90^\\circ$ berlawanan jarum jam",
          "Substitusi balik: $x = y'$ dan $y = x'$"
        ],
        "steps": [
          "<strong>Cara 1 (Bertahap per persamaan):</strong> Setelah refleksi sumbu $X$ ($x = x_1, y = -y_1$), persamaan menjadi: $$-y_1 = 2x_1 + 1 \\implies y_1 = -2x_1 - 1$$",
          "Lanjutkan rotasi $+90^\\circ$ ($x' = -y_1,\\; y' = x_1 \\implies x_1 = y',\\; y_1 = -x'$): $$-x' = -2y' - 1 \\implies 2y' = x' - 1$$",
          "Bagi $2$ lalu hilangkan aksen: $$y = \\frac{x - 1}{2}$$",
          "<strong>Cara 2 (Komposisi langsung):</strong> Karena $(x', y') = (y, x)$, langsung tukar $x \\leftrightarrow y$ pada $y = 2x + 1$: $$x = 2y + 1 \\implies y = \\frac{x - 1}{2}$$"
        ],
        "tableHtml": "<table class=\"solution-table\"><thead><tr><th>Titik Sampel</th><th>Awal $(y=2x+1)$</th><th>Refleksi Sumbu $X$</th><th>Rotasi $+90^\\circ$ ($R[O,+90^\\circ]$)</th><th>Uji ke $y=\\frac{x-1}{2}$</th></tr></thead><tbody><tr><td>Titik 1</td><td>$(0, 1)$</td><td>$(0, -1)$</td><td>$(1, 0)$</td><td>$(1-1)/2 = 0$ (Cocok)</td></tr><tr class=\"hl-row\"><td>Titik 2</td><td>$(1, 3)$</td><td>$(1, -3)$</td><td>$(3, 1)$</td><td>$(3-1)/2 = 1$ (Cocok)</td></tr></tbody></table>",
        "diagramSvg": "<svg viewBox=\"0 0 600 136\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Diagram komposisi refleksi sumbu X lalu rotasi +90 derajat pada y = 2x + 1\">\n\n                  <rect x=\"12\" y=\"18\" width=\"152\" height=\"68\" rx=\"9\" fill=\"#FBFBFA\" stroke=\"#D4D3CE\"/>\n                  <text x=\"88\" y=\"40\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"10\" fill=\"#686764\">GARIS AWAL</text>\n                  <text x=\"88\" y=\"65\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"14.5\" font-weight=\"700\" fill=\"#1A1A1A\">y = 2x + 1</text>\n                  <line x1=\"164\" y1=\"52\" x2=\"206\" y2=\"52\" stroke=\"#1F6C9F\" stroke-width=\"1.8\"/>\n                  <polygon points=\"206,47 216,52 206,57\" fill=\"#1F6C9F\"/>\n                  <text x=\"190\" y=\"40\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"9.5\" fill=\"#1F6C9F\">Mₓ</text>\n                  <rect x=\"216\" y=\"18\" width=\"160\" height=\"68\" rx=\"9\" fill=\"#E1F3FE\" stroke=\"#BFE0F5\"/>\n                  <text x=\"296\" y=\"40\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"10\" fill=\"#1F6C9F\">TAHAP 1 (SUMBU X)</text>\n                  <text x=\"296\" y=\"65\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"14\" font-weight=\"700\" fill=\"#1F6C9F\">y = −2x − 1</text>\n                  <line x1=\"376\" y1=\"52\" x2=\"418\" y2=\"52\" stroke=\"#346538\" stroke-width=\"2\"/>\n                  <polygon points=\"418,47 428,52 418,57\" fill=\"#346538\"/>\n                  <text x=\"402\" y=\"40\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"9.5\" fill=\"#346538\">+90°</text>\n                  <rect x=\"428\" y=\"14\" width=\"160\" height=\"76\" rx=\"9\" fill=\"#EDF3EC\" stroke=\"#C8DEC5\" stroke-width=\"1.5\"/>\n                  <text x=\"508\" y=\"38\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"10\" font-weight=\"600\" fill=\"#346538\">BAYANGAN AKHIR</text>\n                  <text x=\"508\" y=\"67\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#346538\">y = (x − 1)/2</text>\n                  <text x=\"300\" y=\"118\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"11.5\" fill=\"#686764\">Awas keliru arah urutan: rotasi +90° (CCW) memetakan (x₁, y₁) → (−y₁, x₁), bukan (y₁, −x₁).</text>\n                \n</svg>",
        "note": "<strong>Mengapa A salah?</strong> Opsi A ($y = -\\frac{x-1}{2}$) muncul jika pada tahap rotasi kita keliru memakai $-90^\\circ$ searah jarum jam."
      }
    },
    {
      "id": "mtk12-11",
      "number": 11,
      "type": "pgk",
      "genre": "PG Kompleks (MCMA)",
      "topic": "Rotasi Garis pada Berbagai Sudut",
      "prompt": "Sebuah jalan lurus pada peta kota dimodelkan dengan garis g: y = 3x − 2. Dinas tata kota merencanakan jalan baru dengan memutar jalan g terhadap titik asal O(0, 0) pada beberapa alternatif sudut putar. Pilihlah 3 pernyataan yang benar mengenai bayangan garis g!",
      "promptHtml": "<p>Sebuah jalan lurus pada peta kota dimodelkan dengan garis $g: y = 3x - 2$. Dinas tata kota merencanakan jalan baru dengan memutar jalan $g$ terhadap titik asal $O(0, 0)$ pada beberapa alternatif sudut putar. <strong>Pilihlah 3 pernyataan yang benar</strong> mengenai bayangan garis $g$!</p>",
      "options": [
        {
          "key": "A",
          "text": "Rotasi 90° berlawanan arah jarum jam menghasilkan bayangan x + 3y − 2 = 0.",
          "html": "Rotasi $90^\\circ$ berlawanan arah jarum jam menghasilkan bayangan $x + 3y - 2 = 0$."
        },
        {
          "key": "B",
          "text": "Rotasi 180° menghasilkan bayangan y = 3x + 2.",
          "html": "Rotasi $180^\\circ$ menghasilkan bayangan $y = 3x + 2$."
        },
        {
          "key": "C",
          "text": "Bayangan garis g hasil rotasi 90° tegak lurus terhadap garis g.",
          "html": "Bayangan garis $g$ hasil rotasi $90^\\circ$ tegak lurus terhadap garis $g$."
        },
        {
          "key": "D",
          "text": "Rotasi 180° menghasilkan bayangan y = 3x − 2.",
          "html": "Rotasi $180^\\circ$ menghasilkan bayangan $y = 3x - 2$."
        },
        {
          "key": "E",
          "text": "Rotasi 90° searah jarum jam menghasilkan bayangan x + 3y − 2 = 0.",
          "html": "Rotasi $90^\\circ$ searah jarum jam menghasilkan bayangan $x + 3y - 2 = 0$."
        }
      ],
      "answer": [
        "A",
        "B",
        "C"
      ],
      "explanation": "A benar: rotasi +90° (CCW) memetakan x = y′, y = −x′ sehingga −x′ = 3y′ − 2 ⇒ x + 3y − 2 = 0. B benar: rotasi 180° memetakan x = −x′, y = −y′ sehingga −y′ = −3x′ − 2 ⇒ y = 3x + 2. C benar: gradien g adalah 3, sedangkan gradien rotasi 90° adalah −1/3 (3 × (−1/3) = −1, saling tegak lurus). D salah karena konstanta berubah tanda menjadi +2. E salah karena rotasi 90° searah jarum jam menghasilkan x + 3y + 2 = 0. Kunci: A, B, C.",
      "solution": {
        "summary": "Kunci: <strong>A, B, dan C</strong>",
        "concept": "Rotasi memutar suatu garis sebesar sudut $\\theta$ terhadap titik pusat $O(0, 0)$. Karena hanya arah dan posisinya berputar, rotasi $90^\\circ$ (baik searah maupun berlawanan jarum jam) <strong>selalu menghasilkan garis baru yang tegak lurus terhadap garis asal</strong>, sedangkan rotasi $180^\\circ$ menghasilkan garis <strong>sejajar</strong> bergradien sama.",
        "known": [
          "Persamaan garis asal: $g: y = 3x - 2$ (gradien $m_g = 3$)",
          "Pusat putar: $O(0, 0)$"
        ],
        "formulaTitle": "Rumus Buku Matematika",
        "formula": "$$\\begin{aligned} R[O, +90^\\circ]:\\quad & x = y',\\; y = -x' \\\\ R[O, -90^\\circ]:\\quad & x = -y',\\; y = x' \\\\ R[O, 180^\\circ]:\\quad & x = -x',\\; y = -y' \\end{aligned}$$",
        "legend": [
          "$R[O, +90^\\circ]$ = rotasi $90^\\circ$ berlawanan arah jarum jam",
          "$R[O, -90^\\circ]$ = rotasi $90^\\circ$ searah jarum jam",
          "$R[O, 180^\\circ]$ = rotasi setengah putaran ($180^\\circ$)"
        ],
        "steps": [
          "<strong>Cek Opsi A (Benar):</strong> Substitusi $x = y'$ dan $y = -x'$ ke $y = 3x - 2$: $$-x' = 3y' - 2 \\implies x + 3y - 2 = 0$$",
          "<strong>Cek Opsi B (Benar) &amp; D (Salah):</strong> Substitusi $x = -x'$ dan $y = -y'$ ke $y = 3x - 2$: $$-y' = 3(-x') - 2 \\implies -y' = -3x' - 2 \\implies y = 3x + 2$$ Jadi B benar, sedangkan D ($y = 3x - 2$) salah.",
          "<strong>Cek Opsi C (Benar):</strong> Gradien garis bayangan $x + 3y - 2 = 0$ adalah $m' = -\\frac{1}{3}$. Hasil kali gradien $m_g \\times m' = 3 \\times \\left(-\\frac{1}{3}\\right) = -1$, terbukti tegak lurus.",
          "<strong>Cek Opsi E (Salah):</strong> Pada rotasi $90^\\circ$ searah jarum jam ($x = -y', y = x'$): $$x' = 3(-y') - 2 \\implies x + 3y + 2 = 0 \\neq x + 3y - 2 = 0$$"
        ],
        "tableHtml": "<table class=\"solution-table\"><thead><tr><th>Opsi</th><th>Transformasi</th><th>Hasil Persamaan</th><th>Status</th></tr></thead><tbody><tr class=\"hl-row\"><td><strong>A</strong></td><td>Rotasi $+90^\\circ$ (CCW)</td><td>$x + 3y - 2 = 0$</td><td><strong>Benar</strong></td></tr><tr class=\"hl-row\"><td><strong>B</strong></td><td>Rotasi $180^\\circ$</td><td>$y = 3x + 2$</td><td><strong>Benar</strong></td></tr><tr class=\"hl-row\"><td><strong>C</strong></td><td>Hubungan sudut $90^\\circ$</td><td>$m \\cdot m' = 3(-\\frac{1}{3}) = -1$ (tegak lurus)</td><td><strong>Benar</strong></td></tr><tr><td>D</td><td>Rotasi $180^\\circ$ (klaim)</td><td>Seharusnya $y = 3x + 2$, bukan $-2$</td><td>Salah</td></tr><tr><td>E</td><td>Rotasi $-90^\\circ$ (CW)</td><td>Seharusnya $x + 3y + 2 = 0$</td><td>Salah</td></tr></tbody></table>",
        "note": "<strong>Cek cepat titik $(0, -2)$ pada garis $g$:</strong> Saat diputar $-90^\\circ$ (searah jarum jam), titik $(0, -2)$ pindah ke $(y, -x) = (-2, 0)$. Jika dimasukkan ke opsi E: $(-2) + 3(0) - 2 = -4 \\neq 0$, sehingga E langsung gugur."
      }
    },
    {
      "id": "mtk12-12",
      "number": 12,
      "type": "pgk",
      "genre": "PG Kompleks (MCMA)",
      "topic": "Dilatasi Kurva",
      "prompt": "Sebuah studio desain grafis memperbesar dan memperkecil gambar lengkung jembatan yang dimodelkan dengan kurva y = x² − 1. Proses perubahan ukuran tersebut dilakukan dengan dilatasi berpusat di titik asal O(0, 0) menggunakan beberapa faktor skala berbeda. Pilihlah 3 pernyataan yang benar mengenai bayangan kurva tersebut!",
      "promptHtml": "<p>Sebuah studio desain grafis memperbesar dan memperkecil gambar lengkung jembatan yang dimodelkan dengan kurva $y = x^2 - 1$. Proses perubahan ukuran tersebut dilakukan dengan dilatasi berpusat di titik asal $O(0, 0)$ menggunakan beberapa faktor skala berbeda. <strong>Pilihlah 3 pernyataan yang benar</strong> mengenai bayangan kurva tersebut!</p>",
      "options": [
        {
          "key": "A",
          "text": "Dilatasi dengan faktor skala 2 menghasilkan bayangan y = ½x² − 2.",
          "html": "Dilatasi dengan faktor skala $2$ menghasilkan bayangan $y = \\frac{1}{2}x^2 - 2$."
        },
        {
          "key": "B",
          "text": "Dilatasi dengan faktor skala 3 menghasilkan bayangan y = ⅓x² − 3.",
          "html": "Dilatasi dengan faktor skala $3$ menghasilkan bayangan $y = \\frac{1}{3}x^2 - 3$."
        },
        {
          "key": "C",
          "text": "Dilatasi dengan faktor skala −1 menghasilkan bayangan y = −x² + 1.",
          "html": "Dilatasi dengan faktor skala $-1$ menghasilkan bayangan $y = -x^2 + 1$."
        },
        {
          "key": "D",
          "text": "Dilatasi dengan faktor skala ½ menghasilkan bayangan y = ½x² − ½.",
          "html": "Dilatasi dengan faktor skala $\\frac{1}{2}$ menghasilkan bayangan $y = \\frac{1}{2}x^2 - \\frac{1}{2}$."
        },
        {
          "key": "E",
          "text": "Dilatasi dengan faktor skala 2 menghasilkan bayangan y = 2x² − 2.",
          "html": "Dilatasi dengan faktor skala $2$ menghasilkan bayangan $y = 2x^2 - 2$."
        }
      ],
      "answer": [
        "A",
        "B",
        "C"
      ],
      "explanation": "Untuk dilatasi [O, k], berlaku x = x′/k dan y = y′/k. Substitusi ke y = x² − 1 memberi y′/k = x′²/k² − 1 ⇒ y = (1/k)x² − k. Untuk k = 2: y = (1/2)x² − 2 (A benar, E salah). Untuk k = 3: y = (1/3)x² − 3 (B benar). Untuk k = −1: y = −x² + 1 (C benar). Untuk k = 1/2: y = 2x² − 1/2 (D salah). Kunci: A, B, C.",
      "solution": {
        "summary": "Kunci: <strong>A, B, dan C</strong>",
        "concept": "Pada <strong>dilatasi pusat $O(0, 0)$ faktor skala $k$</strong>, setiap koordinat dikali $k$: $x' = kx$ dan $y' = ky$. Akibatnya saat disubstitusikan ke kurva $y = x^2 - 1$, $x$ menjadi $\\frac{x'}{k}$ (kuadratnya memberi $\\frac{1}{k^2}$) lalu dikalikan $k$, sehingga rumus umum bayangannya menjadi $y = \\frac{1}{k}x^2 - k$. Semakin besar $k$, bukaan parabola justru <strong>makin lebar</strong> (koefisien $x^2$ menjadi $\\frac{1}{k}$, makin kecil!).",
        "known": [
          "Persamaan kurva awal: $y = x^2 - 1$",
          "Pusat dilatasi: $O(0, 0)$ dengan beberapa faktor skala $k$"
        ],
        "formulaTitle": "Rumus Buku Matematika",
        "formula": "$$\\frac{y'}{k} = \\left(\\frac{x'}{k}\\right)^2 - 1 \\implies y = \\frac{1}{k}x^2 - k$$",
        "legend": [
          "$k$ = faktor skala dilatasi ($|k| > 1$ memperbesar, $0 < |k| < 1$ memperkecil)",
          "$x = \\frac{x'}{k}$ dan $y = \\frac{y'}{k}$ = substitusi balik untuk dilatasi pusat $O(0, 0)$"
        ],
        "steps": [
          "<strong>Cek Opsi A ($k = 2$, Benar) &amp; E (Salah):</strong> $$y = \\frac{1}{2}x^2 - 2$$ Jadi A benar, sedangkan E ($2x^2 - 2$) salah.",
          "<strong>Cek Opsi B ($k = 3$, Benar):</strong> $$y = \\frac{1}{3}x^2 - 3$$",
          "<strong>Cek Opsi C ($k = -1$, Benar):</strong> $$y = \\frac{1}{-1}x^2 - (-1) = -x^2 + 1$$",
          "<strong>Cek Opsi D ($k = \\frac{1}{2}$, Salah):</strong> Karena $\\frac{1}{1/2} = 2$, seharusnya menjadi: $$y = 2x^2 - \\frac{1}{2} \\neq \\frac{1}{2}x^2 - \\frac{1}{2}$$"
        ],
        "tableHtml": "<table class=\"solution-table\"><thead><tr><th>Faktor Skala $k$</th><th>Hasil Rumus $y = \\frac{1}{k}x^2 - k$</th><th>Pernyataan di Soal</th><th>Status</th></tr></thead><tbody><tr class=\"hl-row\"><td>$k = 2$</td><td>$y = \\frac{1}{2}x^2 - 2$</td><td>Opsi A</td><td><strong>Benar</strong></td></tr><tr class=\"hl-row\"><td>$k = 3$</td><td>$y = \\frac{1}{3}x^2 - 3$</td><td>Opsi B</td><td><strong>Benar</strong></td></tr><tr class=\"hl-row\"><td>$k = -1$</td><td>$y = -x^2 + 1$</td><td>Opsi C</td><td><strong>Benar</strong></td></tr><tr><td>$k = \\frac{1}{2}$</td><td>$y = 2x^2 - \\frac{1}{2}$</td><td>Opsi D menulis $\\frac{1}{2}x^2 - \\frac{1}{2}$</td><td>Salah</td></tr><tr><td>$k = 2$</td><td>$y = \\frac{1}{2}x^2 - 2$</td><td>Opsi E menulis $2x^2 - 2$</td><td>Salah</td></tr></tbody></table>",
        "note": "<strong>Uji titik puncak $(0, -1)$ dan $(1, 0)$:</strong> Pada kurva awal ada titik $(1, 0)$. Jika $k = 2$, titik itu menjadi $(2, 0)$. Cek ke A: $\\frac{1}{2}(2)^2 - 2 = 2 - 2 = 0$ (Cocok!)."
      }
    },
    {
      "id": "mtk12-13",
      "number": 13,
      "type": "pgk",
      "genre": "PG Kompleks (MCMA)",
      "topic": "Dilatasi Titik & Luas Bangun",
      "prompt": "Seorang desainer membuat gambar segitiga ABC pada bidang koordinat dengan A(2, 4), B(−4, 6), dan C(6, −2). Gambar tersebut diubah ukurannya dengan dilatasi berpusat di O(0, 0) dengan faktor skala k = −2. Pilihlah 3 pernyataan yang benar mengenai segitiga bayangan A′B′C′!",
      "promptHtml": "<p>Seorang desainer membuat gambar segitiga $ABC$ pada bidang koordinat dengan $A(2, 4)$, $B(-4, 6)$, dan $C(6, -2)$. Gambar tersebut diubah ukurannya dengan dilatasi berpusat di $O(0, 0)$ dengan faktor skala $k = -2$. <strong>Pilihlah 3 pernyataan yang benar</strong> mengenai segitiga bayangan $A'B'C'$!</p>",
      "options": [
        {
          "key": "A",
          "text": "Koordinat A′ adalah (−4, −8).",
          "html": "Koordinat $A'$ adalah $(-4, -8)$."
        },
        {
          "key": "B",
          "text": "Koordinat B′ adalah (8, −12).",
          "html": "Koordinat $B'$ adalah $(8, -12)$."
        },
        {
          "key": "C",
          "text": "Koordinat C′ adalah (12, −4).",
          "html": "Koordinat $C'$ adalah $(12, -4)$."
        },
        {
          "key": "D",
          "text": "Luas segitiga A′B′C′ adalah 4 kali luas segitiga ABC.",
          "html": "Luas segitiga $A'B'C'$ adalah $4$ kali luas segitiga $ABC$."
        },
        {
          "key": "E",
          "text": "Luas segitiga A′B′C′ adalah 2 kali luas segitiga ABC.",
          "html": "Luas segitiga $A'B'C'$ adalah $2$ kali luas segitiga $ABC$."
        }
      ],
      "answer": [
        "A",
        "B",
        "D"
      ],
      "explanation": "Dilatasi [O, −2] mengalikan setiap koordinat dengan −2: A′ = (−4, −8) [A benar], B′ = (8, −12) [B benar], C′ = (−12, 4) [sehingga C yang menulis (12, −4) salah]. Luas bangun hasil dilatasi dikalikan k² = (−2)² = 4 kali luas semula [D benar, E salah]. Kunci: A, B, D.",
      "solution": {
        "summary": "Kunci: <strong>A, B, dan D</strong>",
        "concept": "Pada dilatasi berpusat di $O(0, 0)$ dengan <strong>faktor skala negatif $k = -2$</strong>, dua hal terjadi: (1) setiap koordinat dikalikan $-2$ (ukuran menjadi $2\\times$ lebih besar dan arahnya berbalik $180^\\circ$), dan (2) <strong>luas bangun berubah menjadi $k^2 = (-2)^2 = 4$ kali luas semula</strong> karena baik alas maupun tinggi sama-sama memanjang $2$ kali ($2 \\times 2 = 4$).",
        "known": [
          "Titik sudut segitiga awal: $A(2, 4)$, $B(-4, 6)$, $C(6, -2)$",
          "Pusat dilatasi: $O(0, 0)$ dan faktor skala: $k = -2$"
        ],
        "formulaTitle": "Rumus Buku Matematika",
        "formula": "$$P(x, y) \\xrightarrow{[O, k]} P'(kx,\\; ky) \\qquad\\text{dan}\\qquad L' = k^2 \\times L$$",
        "legend": [
          "$k = -2$ = faktor skala dilatasi",
          "$L$ = luas segitiga asal $ABC$",
          "$L'$ = luas segitiga bayangan $A'B'C'$"
        ],
        "steps": [
          "<strong>Cek Titik $A'$ (Opsi A Benar):</strong> $$A' = (-2 \\cdot 2,\\; -2 \\cdot 4) = (-4, -8)$$",
          "<strong>Cek Titik $B'$ (Opsi B Benar):</strong> $$B' = (-2 \\cdot (-4),\\; -2 \\cdot 6) = (8, -12)$$",
          "<strong>Cek Titik $C'$ (Opsi C Salah):</strong> $$C' = (-2 \\cdot 6,\\; -2 \\cdot (-2)) = (-12, 4) \\neq (12, -4)$$",
          "<strong>Cek Luas Bayangan (Opsi D Benar, E Salah):</strong> $$L_{\\triangle A'B'C'} = k^2 \\cdot L_{\\triangle ABC} = (-2)^2 \\cdot L_{\\triangle ABC} = 4 \\cdot L_{\\triangle ABC}$$"
        ],
        "diagramSvg": "<svg viewBox=\"0 0 600 144\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Perbandingan panjang sisi dan luas segitiga hasil dilatasi faktor skala k = -2\">\n\n                  <rect x=\"16\" y=\"18\" width=\"166\" height=\"72\" rx=\"9\" fill=\"#FBFBFA\" stroke=\"#D4D3CE\"/>\n                  <text x=\"99\" y=\"42\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"10.5\" fill=\"#686764\">SEGITIGA AWAL</text>\n                  <text x=\"99\" y=\"64\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"13.5\" font-weight=\"700\" fill=\"#1A1A1A\">Skala = 1×</text>\n                  <text x=\"99\" y=\"81\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"11.5\" fill=\"#686764\">Luas = L</text>\n                  <line x1=\"182\" y1=\"54\" x2=\"238\" y2=\"54\" stroke=\"#1F6C9F\" stroke-width=\"2\"/>\n                  <polygon points=\"238,49 248,54 238,59\" fill=\"#1F6C9F\"/>\n                  <text x=\"215\" y=\"42\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"10.5\" font-weight=\"600\" fill=\"#1F6C9F\">[O, −2]</text>\n                  <rect x=\"248\" y=\"18\" width=\"154\" height=\"72\" rx=\"9\" fill=\"#E1F3FE\" stroke=\"#BFE0F5\"/>\n                  <text x=\"325\" y=\"42\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"10.5\" fill=\"#1F6C9F\">PANJANG SISI</text>\n                  <text x=\"325\" y=\"63\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"13\" font-weight=\"700\" fill=\"#1F6C9F\">Alas = |−2| = 2×</text>\n                  <text x=\"325\" y=\"80\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"13\" font-weight=\"700\" fill=\"#1F6C9F\">Tinggi = |−2| = 2×</text>\n                  <line x1=\"402\" y1=\"54\" x2=\"438\" y2=\"54\" stroke=\"#346538\" stroke-width=\"2\"/>\n                  <polygon points=\"438,49 448,54 438,59\" fill=\"#346538\"/>\n                  <rect x=\"448\" y=\"14\" width=\"138\" height=\"80\" rx=\"9\" fill=\"#EDF3EC\" stroke=\"#C8DEC5\" stroke-width=\"1.5\"/>\n                  <text x=\"517\" y=\"40\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"10.5\" font-weight=\"600\" fill=\"#346538\">LUAS BAYANGAN</text>\n                  <text x=\"517\" y=\"69\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"17\" font-weight=\"700\" fill=\"#346538\">(−2)² × L = 4L</text>\n                  <rect x=\"16\" y=\"102\" width=\"570\" height=\"30\" rx=\"6\" fill=\"#F1F0EC\"/>\n                  <text x=\"301\" y=\"121\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"11\" fill=\"#2F3437\">A′(−4, −8) ✓  •  B′(8, −12) ✓  •  C′(−12, 4) [C salah tanda]  •  Luas = 4L ✓</text>\n                \n</svg>",
        "note": "<strong>Jebakan paling sering:</strong> Mengira luas ikut dikali $|k| = 2$ (opsi E). Ingat rumus luas $\\frac{1}{2} a \\cdot t$: jika $a$ menjadi $2a$ dan $t$ menjadi $2t$, maka luas menjadi $2 \\times 2 = 4$ kali lipat!"
      }
    },
    {
      "id": "mtk12-14",
      "number": 14,
      "type": "kategori",
      "genre": "Matriks B/S",
      "topic": "Rotasi Pusat Sembarang P(a, b)",
      "prompt": "Sebuah wahana kincir angin berputar dengan pusat putar titik P(1, 1). Salah satu gondola berada di titik A(5, 2) pada bidang koordinat. Wahana tersebut berputar sebesar 90° berlawanan arah jarum jam terhadap pusat P. Tentukan apakah pernyataan berikut Benar atau Salah!",
      "promptHtml": "<p>Sebuah wahana kincir angin berputar dengan pusat putar titik $P(1, 1)$. Salah satu gondola berada di titik $A(5, 2)$ pada bidang koordinat. Wahana tersebut berputar sebesar $90^\\circ$ berlawanan arah jarum jam terhadap pusat $P$. Tentukan apakah pernyataan berikut <strong>Benar</strong> atau <strong>Salah</strong>!</p>",
      "columns": [
        "Benar",
        "Salah"
      ],
      "rows": [
        {
          "id": "r1",
          "text": "Koordinat bayangan gondola A setelah rotasi 90° berlawanan arah jarum jam dengan pusat P adalah A′(0, 5).",
          "html": "Koordinat bayangan gondola $A$ setelah rotasi $90^\\circ$ berlawanan arah jarum jam dengan pusat $P$ adalah $A'(0, 5)$.",
          "answer": "Benar"
        },
        {
          "id": "r2",
          "text": "Jika gondola A diputar 180° dengan pusat P, bayangannya berada di titik (−3, 1).",
          "html": "Jika gondola $A$ diputar $180^\\circ$ dengan pusat $P$, bayangannya berada di titik $(-3, 1)$.",
          "answer": "Salah"
        }
      ],
      "explanation": "1) Benar: rotasi +90° berpusat di P(a, b) memenuhi x′ = a − (y − b) dan y′ = b + (x − a). Untuk A(5, 2) dan P(1, 1): x′ = 1 − (2 − 1) = 0 dan y′ = 1 + (5 − 1) = 5, jadi A′(0, 5). 2) Salah: rotasi 180° berpusat di P(a, b) menghasilkan x′ = 2a − x = 2(1) − 5 = −3 dan y′ = 2b − y = 2(1) − 2 = 0. Jadi bayangan seharusnya (−3, 0), bukan (−3, 1).",
      "solution": {
        "summary": "Kunci: <strong>1. Benar · 2. Salah</strong>",
        "concept": "Jika pusat putar bukan di $(0, 0)$ melainkan di $P(a, b)$, kita cukup <strong>mengukur jarak relatif titik $A$ dari pusat $P$</strong> terlebih dahulu ($(x - a,\\; y - b)$), putar jarak itu seperti rotasi pusat $O$, lalu <strong>tambahkan kembali koordinat pusat $P(a, b)$</strong>.",
        "known": [
          "Pusat kincir angin: $P(a, b) = P(1, 1)$",
          "Posisi gondola awal: $A(x, y) = A(5, 2)$",
          "Selisih koordinat dari pusat: $\\Delta x = 5 - 1 = 4$, $\\Delta y = 2 - 1 = 1$"
        ],
        "formulaTitle": "Rumus Buku Matematika",
        "formula": "$$\\begin{aligned} R[P(a, b), +90^\\circ]:\\quad & x' = a - (y - b),\\quad y' = b + (x - a) \\\\ R[P(a, b), 180^\\circ]:\\quad & x' = 2a - x,\\quad y' = 2b - y \\end{aligned}$$",
        "legend": [
          "$P(a, b)$ = pusat rotasi kincir angin, di sini $a = 1$ dan $b = 1$",
          "$x - a = 4$ dan $y - b = 1$ = posisi relatif gondola terhadap pusat putar",
          "$(x', y')$ = koordinat akhir gondola setelah diputar"
        ],
        "steps": [
          "<strong>Cek Pernyataan 1 (Benar):</strong> Hitung rotasi $+90^\\circ$ terhadap pusat $P(1, 1)$: $$x' = 1 - (2 - 1) = 1 - 1 = 0$$ $$y' = 1 + (5 - 1) = 1 + 4 = 5$$ Jadi $A'(0, 5)$ sesuai.",
          "<strong>Cek Pernyataan 2 (Salah):</strong> Hitung rotasi $180^\\circ$ terhadap pusat $P(1, 1)$: $$x' = 2(1) - 5 = -3$$ $$y' = 2(1) - 2 = 0$$ Bayangan seharusnya berada di titik $(-3, 0)$, bukan $(-3, 1)$."
        ],
        "diagramSvg": "<svg viewBox=\"0 0 600 148\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Rotasi gondola A(5, 2) terhadap pusat P(1, 1) sebesar 90 derajat dan 180 derajat\">\n\n                  <rect x=\"16\" y=\"18\" width=\"160\" height=\"76\" rx=\"9\" fill=\"#FBFBFA\" stroke=\"#D4D3CE\"/>\n                  <text x=\"96\" y=\"42\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"10.5\" fill=\"#686764\">POSISI RELATIF P(1,1)</text>\n                  <text x=\"96\" y=\"65\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"13.5\" font-weight=\"700\" fill=\"#1A1A1A\">A − P = (+4, +1)</text>\n                  <text x=\"96\" y=\"83\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"11\" fill=\"#686764\">A(5, 2) dari P(1, 1)</text>\n                  <line x1=\"176\" y1=\"44\" x2=\"220\" y2=\"34\" stroke=\"#346538\" stroke-width=\"1.8\"/>\n                  <polygon points=\"219,29 229,32 221,39\" fill=\"#346538\"/>\n                  <text x=\"200\" y=\"27\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"9.5\" fill=\"#346538\">+90°</text>\n                  <rect x=\"230\" y=\"12\" width=\"354\" height=\"44\" rx=\"8\" fill=\"#EDF3EC\" stroke=\"#C8DEC5\" stroke-width=\"1.5\"/>\n                  <text x=\"407\" y=\"31\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"10\" font-weight=\"600\" fill=\"#346538\">PERNYATAAN 1 (BENAR)</text>\n                  <text x=\"407\" y=\"48\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#1A1A1A\">Vektor (−1, +4) + P(1, 1)  =  A′(0, 5)</text>\n                  <line x1=\"176\" y1=\"68\" x2=\"220\" y2=\"78\" stroke=\"#9F2F2D\" stroke-width=\"1.8\"/>\n                  <polygon points=\"221,73 229,80 219,83\" fill=\"#9F2F2D\"/>\n                  <text x=\"200\" y=\"92\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"9.5\" fill=\"#9F2F2D\">180°</text>\n                  <rect x=\"230\" y=\"64\" width=\"354\" height=\"44\" rx=\"8\" fill=\"#FDEBEC\" stroke=\"#F2C7C9\" stroke-width=\"1.5\"/>\n                  <text x=\"407\" y=\"83\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"10\" font-weight=\"600\" fill=\"#9F2F2D\">PERNYATAAN 2 (SALAH)</text>\n                  <text x=\"407\" y=\"100\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#9F2F2D\">Vektor (−4, −1) + P(1, 1) = (−3, 0)  ≠  (−3, 1)</text>\n                  <text x=\"300\" y=\"132\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"11.5\" fill=\"#686764\">Uji titik tengah 180°: titik tengah (−3, 0) dan (5, 2) adalah (1, 1) tepat di pusat P.</text>\n                \n</svg>",
        "note": "<strong>Uji simetri $180^\\circ$:</strong> Titik pusat $P(1, 1)$ harus menjadi tepat titik tengah antara $A(5, 2)$ dan bayangannya. Jika bayangan $(-3, 1)$, ordinat tengahnya $\\frac{2+1}{2} = 1{,}5 \\neq 1$ (langsung ketahuan salah)."
      }
    },
    {
      "id": "mtk12-15",
      "number": 15,
      "type": "kategori",
      "genre": "Matriks B/S",
      "topic": "Dilatasi Kurva & Garis",
      "prompt": "Seorang insinyur memodelkan jembatan lengkung dengan kurva y = x² dan tiang penyangganya dengan garis 2x − y + 3 = 0. Kedua model tersebut diperbesar menggunakan dilatasi berpusat di O(0, 0) dengan faktor skala 3. Tentukan apakah pernyataan berikut Benar atau Salah!",
      "promptHtml": "<p>Seorang insinyur memodelkan jembatan lengkung dengan kurva $y = x^2$ dan tiang penyangganya dengan garis $2x - y + 3 = 0$. Kedua model tersebut diperbesar menggunakan dilatasi berpusat di $O(0, 0)$ dengan faktor skala $3$. Tentukan apakah pernyataan berikut <strong>Benar</strong> atau <strong>Salah</strong>!</p>",
      "image": {
        "src": "12/assets/mtk/q15-dilatasi-jembatan.png",
        "alt": "Ilustrasi dilatasi kurva jembatan y = x² dan tiang penyangga 2x − y + 3 = 0 dengan faktor skala 3",
        "caption": "Ilustrasi Soal No. 15 — Dilatasi Model Jembatan"
      },
      "columns": [
        "Benar",
        "Salah"
      ],
      "rows": [
        {
          "id": "r1",
          "text": "Persamaan bayangan kurva jembatan adalah y = ⅓x².",
          "html": "Persamaan bayangan kurva jembatan adalah $y = \\frac{1}{3}x^2$.",
          "answer": "Benar"
        },
        {
          "id": "r2",
          "text": "Persamaan bayangan garis tiang penyangga adalah 2x − y + 1 = 0.",
          "html": "Persamaan bayangan garis tiang penyangga adalah $2x - y + 1 = 0$.",
          "answer": "Salah"
        }
      ],
      "explanation": "Dilatasi [O, 3] memberi x = x′/3 dan y = y′/3. 1) Benar: kurva y = x² menjadi y′/3 = (x′/3)² = x′²/9 ⇒ y′ = (3/9)x′² ⇒ y = (1/3)x². 2) Salah: garis 2x − y + 3 = 0 menjadi 2(x′/3) − (y′/3) + 3 = 0; kalikan 3 di kedua ruas menjadi 2x − y + 9 = 0 (konstanta +3 ikut dikali 3 menjadi +9, bukan dibagi 3 menjadi +1).",
      "solution": {
        "summary": "Kunci: <strong>1. Benar · 2. Salah</strong>",
        "concept": "Pada dilatasi berpusat di $O(0, 0)$ dengan faktor skala $k = 3$, setiap variabel lama diganti oleh $x = \\frac{x'}{3}$ dan $y = \\frac{y'}{3}$. Saat menyederhanakan garis lurus dengan mengalikan kedua ruas oleh $3$, <strong>suku konstanta ($+3$) juga ikut dikalikan $3$ menjadi $+9$</strong> — kesalahan paling sering adalah mengira konstanta dibagi $3$ menjadi $+1$.",
        "known": [
          "Kurva lengkung jembatan: $y = x^2$",
          "Garis tiang penyangga: $2x - y + 3 = 0$",
          "Dilatasi pusat $O(0, 0)$ dengan faktor skala $k = 3$"
        ],
        "formulaTitle": "Rumus Buku Matematika",
        "formula": "$$(x, y) \\xrightarrow{[O, 3]} (x', y') = (3x, 3y) \\implies x = \\frac{x'}{3},\\quad y = \\frac{y'}{3}$$",
        "legend": [
          "$k = 3$ = faktor pembesaran dari pusat $O(0, 0)$",
          "Untuk garis $Ax + By + C = 0$ yang didilatasi $[O, k]$, hasilnya menjadi $Ax + By + kC = 0$"
        ],
        "steps": [
          "<strong>Cek Pernyataan 1 (Benar) — Kurva Jembatan:</strong> Substitusi $x = \\frac{x'}{3}$ dan $y = \\frac{y'}{3}$ ke $y = x^2$: $$\\frac{y'}{3} = \\left(\\frac{x'}{3}\\right)^2 = \\frac{x'^2}{9}$$ Kalikan kedua ruas dengan $3$: $$y' = \\frac{3}{9}x'^2 = \\frac{1}{3}x'^2 \\implies y = \\frac{1}{3}x^2$$",
          "<strong>Cek Pernyataan 2 (Salah) — Tiang Penyangga:</strong> Substitusi $x = \\frac{x'}{3}$ dan $y = \\frac{y'}{3}$ ke $2x - y + 3 = 0$: $$2\\left(\\frac{x'}{3}\\right) - \\frac{y'}{3} + 3 = 0$$ Kalikan seluruh suku dengan $3$: $$2x' - y' + 9 = 0 \\implies 2x - y + 9 = 0$$ Karena bayangan yang benar adalah $2x - y + 9 = 0$, pernyataan $2x - y + 1 = 0$ salah."
        ],
        "tableHtml": "<table class=\"solution-table\"><thead><tr><th>Objek Model</th><th>Persamaan Awal</th><th>Dilatasi $[O, 3]$</th><th>Pernyataan Soal</th><th>Status</th></tr></thead><tbody><tr class=\"hl-row\"><td>Kurva Jembatan</td><td>$y = x^2$</td><td>$y = \\frac{1}{3}x^2$</td><td>$y = \\frac{1}{3}x^2$</td><td><strong>Benar</strong></td></tr><tr><td>Tiang Penyangga</td><td>$2x - y + 3 = 0$</td><td>$2x - y + 9 = 0$</td><td>$2x - y + 1 = 0$</td><td><strong>Salah</strong></td></tr></tbody></table>",
        "diagramSvg": "<svg viewBox=\"0 0 600 136\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Perbandingan hasil dilatasi [O, 3] pada kurva jembatan dan garis tiang penyangga\">\n\n                  <rect x=\"14\" y=\"16\" width=\"278\" height=\"76\" rx=\"9\" fill=\"#EDF3EC\" stroke=\"#C8DEC5\" stroke-width=\"1.5\"/>\n                  <text x=\"153\" y=\"37\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"10\" font-weight=\"600\" fill=\"#346538\">1. KURVA JEMBATAN (BENAR)</text>\n                  <text x=\"153\" y=\"59\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"13\" font-weight=\"700\" fill=\"#1A1A1A\">y = x²  ──[O, 3]──▶  y = ⅓x²</text>\n                  <text x=\"153\" y=\"79\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"11\" fill=\"#346538\">Titik (3, 9) menjadi (9, 27) = ⅓(9)² ✓</text>\n                  <rect x=\"308\" y=\"16\" width=\"278\" height=\"76\" rx=\"9\" fill=\"#FDEBEC\" stroke=\"#F2C7C9\" stroke-width=\"1.5\"/>\n                  <text x=\"447\" y=\"37\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"10\" font-weight=\"600\" fill=\"#9F2F2D\">2. TIANG PENYANGGA (SALAH)</text>\n                  <text x=\"447\" y=\"59\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"12.5\" font-weight=\"700\" fill=\"#9F2F2D\">2x − y + 3 = 0  →  2x − y + 9 = 0</text>\n                  <text x=\"447\" y=\"79\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"11\" fill=\"#9F2F2D\">Bukan 2x − y + 1 = 0 (konstanta ×3, bukan ÷3)</text>\n                  <text x=\"300\" y=\"118\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"11\" fill=\"#686764\">Uji titik (0, 3) pada tiang penyangga → [O, 3] → (0, 9) memenuhi 2x − y + 9 = 0 ✓</text>\n                \n</svg>",
        "note": "<strong>Aturan emas dilatasi garis:</strong> Garis $Ax + By + C = 0$ yang didilatasi $[O, k]$ sejajar dengan garis asal ($A$ dan $B$ tetap), sedangkan konstantanya cukup dikali $k$: $Ax + By + kC = 0$!"
      }
    }
  ],
  "grade": "12"
};
