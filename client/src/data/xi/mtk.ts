import type { Dataset } from '../../types/quiz';

export const XI_MTK_DATASET: Dataset = {
  "id": "mtk",
  "title": "Matematika — Kelas XI",
  "subtitle": "PSAS Gasal 2026/2027",
  "sourceLabel": "Sumber: 11/MTK11/PSAS GASAL 2026_2027 MATEMATIKA KELAS XI.pdf, Screenshot Soal PGK & Matriks B/S, serta XI/jawaban-matematika-xi.txt",
  "keyNote": "Seluruh 15 butir soal bersumber dari naskah PSAS Matematika Kelas XI. Setiap pembahasan dilengkapi konsep dasar, keterangan simbol rumus bergaya buku matematika (KaTeX), langkah perhitungan rinci, tabel, dan diagram visual.",
  "defaultMinutes": 75,
  "instructions": [
    "Nomor 1–10 (Pilihan Ganda): Pilih satu jawaban yang paling tepat.",
    "Nomor 11–13 (PG Kompleks / MCMA): Pilih tepat tiga pernyataan yang benar.",
    "Nomor 14–15 (Matriks Benar / Salah): Tentukan Benar atau Salah pada setiap baris pernyataan."
  ],
  "questions": [
    {
      "id": "mtk11-1",
      "number": 1,
      "type": "pg",
      "genre": "Matematika Keuangan",
      "topic": "Bunga Tunggal",
      "prompt": "Laras menabung Rp5.000.000,00 di Koperasi Sejahtera dengan bunga tunggal 6% per tahun. Besar bunga yang diperoleh Laras setelah 9 bulan adalah ....",
      "image": {
        "src": "11/assets/mtk/q1-koperasi-sejahtera.png",
        "alt": "Ilustrasi Laras menabung di Koperasi Sejahtera",
        "caption": "Ilustrasi Soal No. 1 — Koperasi Sejahtera"
      },
      "options": [
        {
          "key": "A",
          "text": "Rp150.000,00"
        },
        {
          "key": "B",
          "text": "Rp225.000,00"
        },
        {
          "key": "C",
          "text": "Rp270.000,00"
        },
        {
          "key": "D",
          "text": "Rp300.000,00"
        },
        {
          "key": "E",
          "text": "Rp450.000,00"
        }
      ],
      "answer": "B",
      "explanation": "Diketahui M₀ = Rp5.000.000,00; i = 6%/tahun; n = 9 bulan = 9/12 = 3/4 tahun. Rumus bunga tunggal: B = M₀ × i × (n/12) = 5.000.000 × (6/100) × (9/12) = 300.000 × 3/4 = Rp225.000,00. Jawaban: B.",
      "solution": {
        "summary": "Kunci: <strong>B. Rp225.000,00</strong>",
        "concept": "Pada <strong>bunga tunggal</strong>, bunga selalu dihitung hanya dari modal awal saja (tidak berbunga lagi). Karena suku bunga $6\\%$ berlaku untuk <strong>1 tahun penuh (12 bulan)</strong> sedangkan Laras hanya menabung <strong>9 bulan</strong>, maka besar bunganya dikalikan pecahan waktu $\\frac{9}{12}$ tahun.",
        "known": [
          "Modal awal ($M_0$) = $\\text{Rp}5.000.000{,}00$",
          "Suku bunga tunggal ($i$) = $6\\%\\text{ per tahun} = \\frac{6}{100} = 0{,}06$",
          "Lama menabung ($n$) = $9\\text{ bulan}$",
          "<strong>Ditanya:</strong> Besar bunga ($B$) setelah $9$ bulan?"
        ],
        "formulaTitle": "Rumus Buku Matematika",
        "formula": "$$B = M_0 \\times i \\times \\frac{n}{12}$$",
        "legend": [
          "$B$ = besar bunga tunggal yang diperoleh (rupiah)",
          "$M_0$ = modal awal / tabungan mula-mula",
          "$i$ = suku bunga per tahun (persen atau desimal)",
          "$n$ = lama menabung dalam satuan bulan ($1\\text{ tahun} = 12\\text{ bulan}$)"
        ],
        "steps": [
          "Sederhanakan pecahan waktu menabung ke dalam satuan tahun: $$t = \\frac{n}{12} = \\frac{9}{12} = \\frac{3}{4}\\text{ tahun}$$",
          "Hitung bunga seandainya Laras menabung $1$ tahun penuh: $$B_{\\text{1 tahun}} = M_0 \\times i = 5.000.000 \\times \\frac{6}{100} = \\text{Rp}300.000{,}00$$",
          "Kalikan dengan proporsi waktu $\\frac{3}{4}$ tahun untuk $9$ bulan: $$B = 300.000 \\times \\frac{3}{4} = \\frac{900.000}{4} = \\text{Rp}225.000{,}00$$"
        ],
        "diagramSvg": "<svg viewBox=\"0 0 600 132\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Diagram alur bunga tunggal 9 bulan\">\n            <rect x=\"12\" y=\"24\" width=\"166\" height=\"72\" rx=\"10\" fill=\"#FBFBFA\" stroke=\"#D4D3CE\"/>\n            <text x=\"95\" y=\"49\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"11\" fill=\"#686764\">MODAL AWAL (M₀)</text>\n            <text x=\"95\" y=\"75\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#1A1A1A\">Rp5.000.000</text>\n            <line x1=\"178\" y1=\"60\" x2=\"246\" y2=\"60\" stroke=\"#1F6C9F\" stroke-width=\"2\"/>\n            <polygon points=\"246,55 256,60 246,65\" fill=\"#1F6C9F\"/>\n            <text x=\"214\" y=\"48\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"11\" fill=\"#1F6C9F\">× 6%/thn</text>\n            <rect x=\"256\" y=\"24\" width=\"144\" height=\"72\" rx=\"10\" fill=\"#E1F3FE\" stroke=\"#BFE0F5\"/>\n            <text x=\"328\" y=\"49\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"11\" fill=\"#1F6C9F\">BUNGA 1 TAHUN</text>\n            <text x=\"328\" y=\"75\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#1F6C9F\">Rp300.000</text>\n            <line x1=\"400\" y1=\"60\" x2=\"454\" y2=\"60\" stroke=\"#346538\" stroke-width=\"2\"/>\n            <polygon points=\"454,55 464,60 454,65\" fill=\"#346538\"/>\n            <text x=\"428\" y=\"48\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"11\" fill=\"#346538\">× 9/12</text>\n            <rect x=\"464\" y=\"20\" width=\"124\" height=\"80\" rx=\"10\" fill=\"#EDF3EC\" stroke=\"#C8DEC5\" stroke-width=\"1.5\"/>\n            <text x=\"526\" y=\"47\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"11\" fill=\"#346538\">BUNGA 9 BLN</text>\n            <text x=\"526\" y=\"75\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"16\" font-weight=\"700\" fill=\"#346538\">Rp225.000</text>\n            <text x=\"300\" y=\"122\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"11.5\" fill=\"#686764\">Total tabungan akhir setelah 9 bulan = Rp5.000.000 + Rp225.000 = Rp5.225.000,00</text>\n          </svg>",
        "note": "<strong>Tips cek cepat:</strong> Bunga per bulan adalah $\\text{Rp}300.000 \\div 12 = \\text{Rp}25.000$. Untuk $9$ bulan tinggal kalikan $9 \\times \\text{Rp}25.000 = \\text{Rp}225.000{,}00$."
      }
    },
    {
      "id": "mtk11-2",
      "number": 2,
      "type": "pg",
      "genre": "Matematika Keuangan",
      "topic": "Bunga Tunggal (Suku Bunga)",
      "prompt": "Pak Amir meminjam uang di Bank Makmur sebesar Rp8.000.000,00 dengan bunga tunggal. Setelah 2 tahun 6 bulan, ia harus mengembalikan seluruh pinjaman sebesar Rp9.400.000,00. Suku bunga tunggal per tahun yang dikenakan adalah ....",
      "image": {
        "src": "11/assets/mtk/q2-bank-makmur.png",
        "alt": "Ilustrasi Pak Amir meminjam uang di Bank Makmur",
        "caption": "Ilustrasi Soal No. 2 — Bank Makmur"
      },
      "options": [
        {
          "key": "A",
          "text": "5%"
        },
        {
          "key": "B",
          "text": "6%"
        },
        {
          "key": "C",
          "text": "7%"
        },
        {
          "key": "D",
          "text": "8%"
        },
        {
          "key": "E",
          "text": "9%"
        }
      ],
      "answer": "C",
      "explanation": "Total bunga B = Rp9.400.000 - Rp8.000.000 = Rp1.400.000,00. Waktu t = 2 tahun 6 bulan = 2,5 tahun. Dari B = M₀ × i × t diperoleh 1.400.000 = 8.000.000 × i × 2,5 = 20.000.000 × i, sehingga i = 1.400.000 / 20.000.000 = 0,07 = 7%. Jawaban: C.",
      "solution": {
        "summary": "Kunci: <strong>C. 7%</strong>",
        "concept": "Total pengembalian ($M_t$) adalah gabungan antara uang pinjaman awal ($M_0$) dan bunga ($B$). Jadi langkah pertama adalah mencari <strong>selisihnya</strong> untuk memperoleh total bunga. Setelah itu, bagi total bunga dengan modal awal dan lama pinjaman dalam satuan tahun.",
        "known": [
          "Pinjaman awal ($M_0$) = $\\text{Rp}8.000.000{,}00$",
          "Total pengembalian ($M_t$) = $\\text{Rp}9.400.000{,}00$",
          "Lama pinjaman ($t$) = $2\\text{ tahun }6\\text{ bulan} = 2 + \\frac{6}{12} = 2{,}5\\text{ tahun}$",
          "<strong>Ditanya:</strong> Suku bunga tunggal per tahun ($i$)?"
        ],
        "formulaTitle": "Rumus Buku Matematika",
        "formula": "$$B = M_t - M_0 \\qquad\\text{dan}\\qquad i = \\frac{B}{M_0 \\times t} \\times 100\\%$$",
        "legend": [
          "$M_0$ = modal atau pinjaman awal",
          "$M_t$ = modal akhir / jumlah pengembalian setelah waktu $t$",
          "$B$ = total bunga selama masa pinjaman",
          "$t$ = lama pinjaman dalam satuan tahun",
          "$i$ = suku bunga tunggal per tahun"
        ],
        "steps": [
          "Hitung besar bunga total ($B$) dari selisih pengembalian dan pinjaman awal: $$B = 9.400.000 - 8.000.000 = \\text{Rp}1.400.000{,}00$$",
          "Substitusikan nilai $B$, $M_0$, dan $t = 2{,}5$ ke rumus bunga tunggal $B = M_0 \\times i \\times t$: $$1.400.000 = 8.000.000 \\times i \\times 2{,}5$$ $$1.400.000 = 20.000.000 \\times i$$",
          "Cari nilai $i$ lalu nyatakan dalam bentuk persen: $$i = \\frac{1.400.000}{20.000.000} = \\frac{14}{200} = \\frac{7}{100} = 7\\%$$"
        ],
        "diagramSvg": "<svg viewBox=\"0 0 600 144\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Diagram perhitungan suku bunga tunggal Bank Makmur\">\n            <rect x=\"16\" y=\"18\" width=\"150\" height=\"62\" rx=\"9\" fill=\"#FBFBFA\" stroke=\"#D4D3CE\"/>\n            <text x=\"91\" y=\"41\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"10.5\" fill=\"#686764\">PINJAMAN (M₀)</text>\n            <text x=\"91\" y=\"64\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"14.5\" font-weight=\"700\" fill=\"#1A1A1A\">Rp8.000.000</text>\n            <line x1=\"166\" y1=\"49\" x2=\"246\" y2=\"49\" stroke=\"#1A1A1A\" stroke-width=\"1.8\"/>\n            <polygon points=\"246,44 256,49 246,54\" fill=\"#1A1A1A\"/>\n            <text x=\"208\" y=\"38\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"11\" fill=\"#686764\">t = 2,5 tahun</text>\n            <rect x=\"256\" y=\"18\" width=\"166\" height=\"62\" rx=\"9\" fill=\"#FBF3DB\" stroke=\"#EAD8A4\"/>\n            <text x=\"339\" y=\"41\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"10.5\" fill=\"#956400\">PENGEMBALIAN (Mₜ)</text>\n            <text x=\"339\" y=\"64\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"14.5\" font-weight=\"700\" fill=\"#956400\">Rp9.400.000</text>\n            <line x1=\"422\" y1=\"49\" x2=\"458\" y2=\"49\" stroke=\"#346538\" stroke-width=\"2\"/>\n            <polygon points=\"458,44 468,49 458,54\" fill=\"#346538\"/>\n            <rect x=\"468\" y=\"14\" width=\"118\" height=\"70\" rx=\"9\" fill=\"#EDF3EC\" stroke=\"#C8DEC5\" stroke-width=\"1.5\"/>\n            <text x=\"527\" y=\"40\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"10.5\" fill=\"#346538\">SUKU BUNGA (i)</text>\n            <text x=\"527\" y=\"66\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"18\" font-weight=\"700\" fill=\"#346538\">7% / thn</text>\n            <rect x=\"16\" y=\"96\" width=\"570\" height=\"34\" rx=\"7\" fill=\"#F1F0EC\"/>\n            <text x=\"301\" y=\"117\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"11.5\" fill=\"#2F3437\">B = Rp1.400.000  •  Bunga/thn = Rp560.000  •  560.000 ÷ 8.000.000 = 7%</text>\n          </svg>",
        "note": "<strong>Uji balik:</strong> Jika bunga $7\\%$/tahun, maka bunga 1 tahun = $7\\% \\times 8.000.000 = \\text{Rp}560.000$. Selama $2{,}5$ tahun menjadi $2{,}5 \\times 560.000 = \\text{Rp}1.400.000$. Total kembali = $8.000.000 + 1.400.000 = \\text{Rp}9.400.000{,}00$ (cocok!)."
      }
    },
    {
      "id": "mtk11-3",
      "number": 3,
      "type": "pg",
      "genre": "Matematika Keuangan",
      "topic": "Bunga Majemuk",
      "prompt": "Rina ingin mempersiapkan modal untuk membuka usaha percetakan setelah lulus SMK. Ia menyimpan uang sebesar Rp10.000.000,00 di Bank dengan bunga majemuk 10% per tahun. Jika bunga dihitung setiap akhir tahun dan uang tidak diambil selama 3 tahun, jumlah tabungan Rina setelah 3 tahun adalah ....",
      "image": {
        "src": "11/assets/mtk/q3-bunga-majemuk.png",
        "alt": "Ilustrasi Rina menabung dengan bunga majemuk 10% selama 3 tahun",
        "caption": "Ilustrasi Soal No. 3 — Bunga Majemuk"
      },
      "options": [
        {
          "key": "A",
          "text": "Rp13.000.000,00"
        },
        {
          "key": "B",
          "text": "Rp13.100.000,00"
        },
        {
          "key": "C",
          "text": "Rp13.300.000,00"
        },
        {
          "key": "D",
          "text": "Rp13.310.000,00"
        },
        {
          "key": "E",
          "text": "Rp14.641.000,00"
        }
      ],
      "answer": "D",
      "explanation": "Bunga majemuk: Mₙ = M₀(1 + i)ⁿ. Dengan M₀ = 10.000.000, i = 10% = 0,1, n = 3: M₃ = 10.000.000 × (1,1)³ = 10.000.000 × 1,331 = Rp13.310.000,00. Jawaban: D.",
      "solution": {
        "summary": "Kunci: <strong>D. Rp13.310.000,00</strong>",
        "concept": "Pada <strong>bunga majemuk</strong> (<em>bunga berbunga</em>), bunga yang diperoleh pada akhir suatu tahun akan langsung digabungkan ke saldo tabungan, sehingga ikut menghasilkan bunga pada tahun berikutnya. Akibatnya, besar bunga setiap tahun makin bertambah (bukan Rp1.000.000 terus seperti bunga tunggal).",
        "known": [
          "Modal awal ($M_0$) = $\\text{Rp}10.000.000{,}00$",
          "Suku bunga majemuk ($i$) = $10\\%\\text{ per tahun} = \\frac{10}{100} = 0{,}1$",
          "Banyaknya periode pembungaan ($n$) = $3\\text{ tahun}$",
          "<strong>Ditanya:</strong> Jumlah tabungan akhir setelah 3 tahun ($M_3$)?"
        ],
        "formulaTitle": "Rumus Buku Matematika",
        "formula": "$$M_n = M_0 (1 + i)^n$$",
        "legend": [
          "$M_n$ = modal akhir / saldo tabungan setelah $n$ periode",
          "$M_0$ = modal awal (tabungan mula-mula)",
          "$i$ = suku bunga majemuk per periode dalam desimal ($0{,}1$)",
          "$n$ = banyaknya periode pembungaan (tahun)"
        ],
        "steps": [
          "Masukkan nilai $M_0 = 10.000.000$, $i = 0{,}1$, dan $n = 3$ ke rumus: $$M_3 = 10.000.000 \\times (1 + 0{,}1)^3 = 10.000.000 \\times (1{,}1)^3$$",
          "Hitung perpangkatan $(1{,}1)^3$: $$(1{,}1)^3 = 1{,}1 \\times 1{,}1 \\times 1{,}1 = 1{,}21 \\times 1{,}1 = 1{,}331$$",
          "Kalikan dengan modal awal: $$M_3 = 10.000.000 \\times 1{,}331 = \\text{Rp}13.310.000{,}00$$"
        ],
        "tableHtml": "<table class=\"solution-table\">\n            <thead><tr><th>Akhir Tahun</th><th class=\"num\">Saldo Awal Periode</th><th class=\"num\">Bunga (10%)</th><th class=\"num\">Saldo Akhir ($M_n$)</th></tr></thead>\n            <tbody>\n              <tr><td>Tahun ke-1</td><td class=\"num\">Rp10.000.000</td><td class=\"num\">Rp1.000.000</td><td class=\"num\">Rp11.000.000</td></tr>\n              <tr><td>Tahun ke-2</td><td class=\"num\">Rp11.000.000</td><td class=\"num\">Rp1.100.000</td><td class=\"num\">Rp12.100.000</td></tr>\n              <tr class=\"hl-row\"><td>Tahun ke-3</td><td class=\"num\">Rp12.100.000</td><td class=\"num\">Rp1.210.000</td><td class=\"num\">Rp13.310.000</td></tr>\n            </tbody>\n          </table>",
        "diagramSvg": "<svg viewBox=\"0 0 600 135\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Pertumbuhan eksponensial bunga majemuk 3 tahun\">\n            <rect x=\"10\" y=\"28\" width=\"112\" height=\"62\" rx=\"8\" fill=\"#FBFBFA\" stroke=\"#D4D3CE\"/>\n            <text x=\"66\" y=\"50\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"10.5\" fill=\"#686764\">AWAL (n=0)</text>\n            <text x=\"66\" y=\"72\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"13\" font-weight=\"700\" fill=\"#1A1A1A\">Rp10,00 jt</text>\n            <line x1=\"122\" y1=\"59\" x2=\"156\" y2=\"59\" stroke=\"#1F6C9F\" stroke-width=\"1.8\"/>\n            <polygon points=\"156,55 164,59 156,63\" fill=\"#1F6C9F\"/>\n            <text x=\"142\" y=\"48\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"9.5\" fill=\"#1F6C9F\">+1 jt</text>\n            <rect x=\"164\" y=\"28\" width=\"112\" height=\"62\" rx=\"8\" fill=\"#FBFBFA\" stroke=\"#D4D3CE\"/>\n            <text x=\"220\" y=\"50\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"10.5\" fill=\"#686764\">TAHUN 1</text>\n            <text x=\"220\" y=\"72\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"13\" font-weight=\"700\" fill=\"#1A1A1A\">Rp11,00 jt</text>\n            <line x1=\"276\" y1=\"59\" x2=\"310\" y2=\"59\" stroke=\"#1F6C9F\" stroke-width=\"1.8\"/>\n            <polygon points=\"310,55 318,59 310,63\" fill=\"#1F6C9F\"/>\n            <text x=\"296\" y=\"48\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"9.5\" fill=\"#1F6C9F\">+1,1 jt</text>\n            <rect x=\"318\" y=\"28\" width=\"112\" height=\"62\" rx=\"8\" fill=\"#FBFBFA\" stroke=\"#D4D3CE\"/>\n            <text x=\"374\" y=\"50\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"10.5\" fill=\"#686764\">TAHUN 2</text>\n            <text x=\"374\" y=\"72\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"13\" font-weight=\"700\" fill=\"#1A1A1A\">Rp12,10 jt</text>\n            <line x1=\"430\" y1=\"59\" x2=\"464\" y2=\"59\" stroke=\"#346538\" stroke-width=\"2\"/>\n            <polygon points=\"464,55 472,59 464,63\" fill=\"#346538\"/>\n            <text x=\"450\" y=\"48\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"9.5\" fill=\"#346538\">+1,21 jt</text>\n            <rect x=\"472\" y=\"22\" width=\"118\" height=\"74\" rx=\"9\" fill=\"#EDF3EC\" stroke=\"#C8DEC5\" stroke-width=\"1.5\"/>\n            <text x=\"531\" y=\"48\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"10.5\" fill=\"#346538\">TAHUN 3</text>\n            <text x=\"531\" y=\"73\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"13.5\" font-weight=\"700\" fill=\"#346538\">Rp13.310.000</text>\n            <text x=\"300\" y=\"122\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"11.5\" fill=\"#686764\">Setiap tahun bunga ikut berbunga (×1,1 per periode). Jika bunga tunggal hanya Rp13.000.000.</text>\n          </svg>",
        "note": "<strong>Perhatikan bedanya:</strong> Opsi A ($\\text{Rp}13.000.000$) adalah jebakan bila dihitung pakai <em>bunga tunggal</em>, sedangkan Opsi E ($\\text{Rp}14.641.000$) adalah hasil untuk $4$ tahun."
      }
    },
    {
      "id": "mtk11-4",
      "number": 4,
      "type": "pg",
      "genre": "Matematika Keuangan",
      "topic": "Anuitas",
      "prompt": "Suatu pinjaman sebesar Rp5.000.000,00 dilunasi dengan sistem anuitas tahunan sebesar Rp1.500.000,00 dengan suku bunga 10% per tahun. Besar angsuran pada akhir tahun kedua adalah ....",
      "options": [
        {
          "key": "A",
          "text": "Rp400.000,00"
        },
        {
          "key": "B",
          "text": "Rp1.000.000,00"
        },
        {
          "key": "C",
          "text": "Rp1.050.000,00"
        },
        {
          "key": "D",
          "text": "Rp1.085.000,00"
        },
        {
          "key": "E",
          "text": "Rp1.100.000,00"
        }
      ],
      "answer": "E",
      "explanation": "Tahun 1: b₁ = 10% × 5.000.000 = Rp500.000,00; a₁ = A − b₁ = 1.500.000 − 500.000 = Rp1.000.000,00; sisa pinjaman S₁ = 5.000.000 − 1.000.000 = Rp4.000.000,00. Tahun 2: b₂ = 10% × 4.000.000 = Rp400.000,00; a₂ = 1.500.000 − 400.000 = Rp1.100.000,00 (atau a₂ = a₁(1 + i)¹ = 1.000.000 × 1,1 = Rp1.100.000,00). Jawaban: E.",
      "solution": {
        "summary": "Kunci: <strong>E. Rp1.100.000,00</strong>",
        "concept": "<strong>Anuitas ($A$)</strong> adalah cicilan tetap tiap periode yang terdiri dari dua komponen: <strong>angsuran pokok ($a_n$)</strong> dan <strong>bunga ($b_n$)</strong>. Karena sisa utang berkurang setiap kali dicicil, maka tiap tahun <strong>bunga makin kecil</strong> dan otomatis porsi <strong>angsuran pokok makin besar</strong> agar jumlah $a_n + b_n$ tetap sama dengan $A$.",
        "known": [
          "Pinjaman awal ($M_0$ atau $S_0$) = $\\text{Rp}5.000.000{,}00$",
          "Anuitas tahunan ($A$) = $\\text{Rp}1.500.000{,}00$",
          "Suku bunga ($i$) = $10\\% = 0{,}1\\text{ per tahun}$",
          "<strong>Ditanya:</strong> Besar angsuran pokok akhir tahun ke-2 ($a_2$)?"
        ],
        "formulaTitle": "Rumus Buku Matematika",
        "formula": "$$A = a_n + b_n \\qquad b_n = i \\times S_{n-1} \\qquad S_n = S_{n-1} - a_n$$ $$\\text{Rumus cepat angsuran ke-}n:\\quad a_n = a_1 (1 + i)^{n-1}$$",
        "legend": [
          "$A$ = anuitas (total pembayaran tetap per periode)",
          "$a_n$ = besar angsuran (cicilan pokok) periode ke-$n$",
          "$b_n$ = besar bunga pada periode ke-$n$",
          "$S_{n-1}$ = sisa pinjaman pada akhir periode sebelumnya",
          "$i$ = suku bunga per periode"
        ],
        "steps": [
          "<strong>Hitung Tahun ke-1:</strong> Cari bunga tahun pertama dari pinjaman awal $S_0 = 5.000.000$: $$b_1 = 10\\% \\times 5.000.000 = \\text{Rp}500.000{,}00$$",
          "Cari angsuran tahun pertama ($a_1$) dan sisa pinjaman ($S_1$): $$a_1 = A - b_1 = 1.500.000 - 500.000 = \\text{Rp}1.000.000{,}00$$ $$S_1 = S_0 - a_1 = 5.000.000 - 1.000.000 = \\text{Rp}4.000.000{,}00$$",
          "<strong>Hitung Tahun ke-2 (Cara 1 — Bertahap):</strong> Bunga tahun ke-2 dihitung dari sisa utang $S_1$, lalu kurangkan dari anuitas: $$b_2 = 10\\% \\times S_1 = 10\\% \\times 4.000.000 = \\text{Rp}400.000{,}00$$ $$a_2 = A - b_2 = 1.500.000 - 400.000 = \\text{Rp}1.100.000{,}00$$",
          "<strong>Cara 2 (Rumus Cepat Buku Matematika):</strong> Karena $a_1, a_2, \\dots$ membentuk barisan geometri dengan rasio $(1+i)$: $$a_2 = a_1(1 + i)^{2-1} = 1.000.000 \\times (1 + 0{,}1)^1 = \\text{Rp}1.100.000{,}00$$"
        ],
        "tableHtml": "<table class=\"solution-table\">\n            <thead><tr><th>Tahun ($n$)</th><th class=\"num\">Sisa Awal ($S_{n-1}$)</th><th class=\"num\">Anuitas ($A$)</th><th class=\"num\">Bunga ($b_n = 10\\%$)</th><th class=\"num\">Angsuran ($a_n = A - b_n$)</th><th class=\"num\">Sisa Akhir ($S_n$)</th></tr></thead>\n            <tbody>\n              <tr><td>Tahun 1</td><td class=\"num\">Rp5.000.000</td><td class=\"num\">Rp1.500.000</td><td class=\"num\">Rp500.000</td><td class=\"num\">Rp1.000.000</td><td class=\"num\">Rp4.000.000</td></tr>\n              <tr class=\"hl-row\"><td>Tahun 2</td><td class=\"num\">Rp4.000.000</td><td class=\"num\">Rp1.500.000</td><td class=\"num\">Rp400.000</td><td class=\"num\">Rp1.100.000</td><td class=\"num\">Rp2.900.000</td></tr>\n            </tbody>\n          </table>",
        "diagramSvg": "<svg viewBox=\"0 0 600 132\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Komposisi anuitas tahun 1 dan tahun 2\">\n            <text x=\"16\" y=\"34\" font-family=\"JetBrains Mono, monospace\" font-size=\"11.5\" font-weight=\"600\" fill=\"#1A1A1A\">TAHUN 1 (A = 1,5 jt)</text>\n            <rect x=\"190\" y=\"18\" width=\"130\" height=\"26\" rx=\"4\" fill=\"#FBF3DB\" stroke=\"#EAD8A4\"/>\n            <text x=\"255\" y=\"35\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"11.5\" font-weight=\"600\" fill=\"#956400\">Bunga b₁: 500 rb</text>\n            <rect x=\"324\" y=\"18\" width=\"260\" height=\"26\" rx=\"4\" fill=\"#E1F3FE\" stroke=\"#BFE0F5\"/>\n            <text x=\"454\" y=\"35\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"11.5\" font-weight=\"600\" fill=\"#1F6C9F\">Angsuran a₁: 1.000 rb</text>\n            <text x=\"16\" y=\"82\" font-family=\"JetBrains Mono, monospace\" font-size=\"11.5\" font-weight=\"600\" fill=\"#1A1A1A\">TAHUN 2 (A = 1,5 jt)</text>\n            <rect x=\"190\" y=\"66\" width=\"104\" height=\"26\" rx=\"4\" fill=\"#FBF3DB\" stroke=\"#EAD8A4\"/>\n            <text x=\"242\" y=\"83\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"11.5\" font-weight=\"600\" fill=\"#956400\">b₂: 400 rb</text>\n            <rect x=\"298\" y=\"66\" width=\"286\" height=\"26\" rx=\"4\" fill=\"#EDF3EC\" stroke=\"#C8DEC5\" stroke-width=\"1.5\"/>\n            <text x=\"441\" y=\"83\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#346538\">Angsuran a₂: Rp1.100.000</text>\n            <text x=\"300\" y=\"118\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"11.5\" fill=\"#686764\">Rumus cepat: a₂ = a₁(1 + i)¹ = 1.000.000 × 1,1 = Rp1.100.000,00</text>\n          </svg>",
        "note": "<strong>Hati-hati pengecoh:</strong> $\\text{Rp}400.000{,}00$ (Opsi A) adalah <em>bunga</em> tahun kedua ($b_2$), sedangkan $\\text{Rp}1.000.000{,}00$ (Opsi B) adalah <em>angsuran</em> tahun pertama ($a_1$)."
      }
    },
    {
      "id": "mtk11-5",
      "number": 5,
      "type": "pg",
      "genre": "Aljabar Linear",
      "topic": "Operasi Matriks (2A − B)",
      "prompt": "Hasna bekerja sebagai staf administrasi di Percetakan Terampil. Setiap hari, percetakan tersebut memproduksi dua jenis produk, yaitu brosur dan poster menggunakan dua mesin cetak.\nDalam satu kali proses produksi, data biaya produksi kedua mesin dinyatakan dalam matriks A = [[2, 1], [3, 4]]. Sementara itu, matriks penyesuaian biaya produksi dinyatakan sebagai B = [[1, 0], [-2, 5]]. Karena mesin A digunakan sebanyak dua kali proses produksi, Hasna ingin menghitung selisih total biaya produksi dari mesin B. Jika data dinyatakan dalam operasi matriks 2A - B, maka hasilnya adalah ....",
      "promptHtml": "<p>Hasna bekerja sebagai staf administrasi di Percetakan Terampil. Setiap hari, percetakan tersebut memproduksi dua jenis produk, yaitu brosur dan poster menggunakan dua mesin cetak.</p><p>Dalam satu kali proses produksi, data biaya produksi kedua mesin dinyatakan dalam matriks berikut:</p><p>$$A = \\begin{bmatrix} 2 & 1 \\\\ 3 & 4 \\end{bmatrix}$$</p><p>Sementara itu, matriks penyesuaian biaya produksi dinyatakan sebagai</p><p>$$B = \\begin{bmatrix} 1 & 0 \\\\ -2 & 5 \\end{bmatrix}$$</p><p>Karena mesin A digunakan sebanyak dua kali proses produksi, Hasna ingin menghitung selisih total biaya produksi dari mesin B. Jika data dinyatakan dalam operasi matriks $2A - B$, maka hasilnya adalah ....</p>",
      "image": {
        "src": "11/assets/mtk/q5-percetakan-terampil.png",
        "alt": "Ilustrasi proses produksi Percetakan Terampil (Mesin Cetak Brosur & Poster)",
        "caption": "Ilustrasi Soal No. 5 — Percetakan Terampil"
      },
      "options": [
        {
          "key": "A",
          "text": "Opsi 1: [[5, 2], [4, 13]]",
          "html": "<strong>Opsi 1:</strong> &nbsp;$\\begin{bmatrix} 5 & 2 \\\\ 4 & 13 \\end{bmatrix}$"
        },
        {
          "key": "B",
          "text": "Opsi 2: [[3, 2], [4, 3]]",
          "html": "<strong>Opsi 2:</strong> &nbsp;$\\begin{bmatrix} 3 & 2 \\\\ 4 & 3 \\end{bmatrix}$"
        },
        {
          "key": "C",
          "text": "Opsi 3: [[3, 2], [8, 3]]",
          "html": "<strong>Opsi 3:</strong> &nbsp;$\\begin{bmatrix} 3 & 2 \\\\ 8 & 3 \\end{bmatrix}$"
        },
        {
          "key": "D",
          "text": "Opsi 4: [[3, -2], [8, 3]]",
          "html": "<strong>Opsi 4:</strong> &nbsp;$\\begin{bmatrix} 3 & -2 \\\\ 8 & 3 \\end{bmatrix}$"
        },
        {
          "key": "E",
          "text": "Opsi 5: [[5, 2], [8, 13]]",
          "html": "<strong>Opsi 5:</strong> &nbsp;$\\begin{bmatrix} 5 & 2 \\\\ 8 & 13 \\end{bmatrix}$"
        }
      ],
      "answer": "C",
      "explanation": "Langkah 1: 2A = 2 × [[2, 1], [3, 4]] = [[4, 2], [6, 8]]. Langkah 2: 2A − B = [[4, 2], [6, 8]] − [[1, 0], [-2, 5]] = [[4-1, 2-0], [6-(-2), 8-5]] = [[3, 2], [8, 3]]. Perhatikan baris 2 kolom 1: 6 − (−2) = 6 + 2 = 8. Jawaban: C (Opsi 3).",
      "solution": {
        "summary": "Kunci: <strong>C (Opsi 3)</strong> yaitu $\\begin{bmatrix} 3 & 2 \\\\ 8 & 3 \\end{bmatrix}$",
        "concept": "Operasi kombinasi linear matriks dilakukan dua tahap: (1) <strong>Perkalian skalar ($2A$)</strong> mengalikan setiap angka di dalam matriks $A$ dengan $2$, lalu (2) <strong>Pengurangan ($2A - B$)</strong> mengurangkan elemen-elemen yang posisinya seletak (baris dan kolom yang sama).",
        "known": [
          "Matriks biaya produksi ($A$) = $\\begin{bmatrix} 2 & 1 \\\\ 3 & 4 \\end{bmatrix}$",
          "Matriks penyesuaian ($B$) = $\\begin{bmatrix} 1 & 0 \\\\ -2 & 5 \\end{bmatrix}$",
          "<strong>Ditanya:</strong> Hasil operasi matriks $2A - B$?"
        ],
        "formulaTitle": "Rumus Buku Matematika",
        "formula": "$$k \\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix} = \\begin{bmatrix} ka & kb \\\\ kc & kd \\end{bmatrix} \\qquad\\text{dan}\\qquad \\begin{bmatrix} p & q \\\\ r & s \\end{bmatrix} - \\begin{bmatrix} w & x \\\\ y & z \\end{bmatrix} = \\begin{bmatrix} p-w & q-x \\\\ r-y & s-z \\end{bmatrix}$$",
        "legend": [
          "$k$ = bilangan skalar pengali (di soal ini $k = 2$)",
          "$a, b, c, d$ = elemen-elemen matriks pada posisi baris dan kolom tertentu"
        ],
        "steps": [
          "Kalikan seluruh elemen matriks $A$ dengan skalar $2$: $$2A = 2 \\begin{bmatrix} 2 & 1 \\\\ 3 & 4 \\end{bmatrix} = \\begin{bmatrix} 2\\cdot 2 & 2\\cdot 1 \\\\ 2\\cdot 3 & 2\\cdot 4 \\end{bmatrix} = \\begin{bmatrix} 4 & 2 \\\\ 6 & 8 \\end{bmatrix}$$",
          "Kurangkan $2A$ dengan matriks $B$ pada posisi yang sama (seletak): $$2A - B = \\begin{bmatrix} 4 & 2 \\\\ 6 & 8 \\end{bmatrix} - \\begin{bmatrix} 1 & 0 \\\\ -2 & 5 \\end{bmatrix} = \\begin{bmatrix} 4 - 1 & 2 - 0 \\\\ 6 - (-2) & 8 - 5 \\end{bmatrix}$$",
          "Hitung hasil tiap posisi secara teliti:<ul><li>Baris 1 kolom 1: $4 - 1 = 3$</li><li>Baris 1 kolom 2: $2 - 0 = 2$</li><li>Baris 2 kolom 1: $6 - (-2) = 6 + 2 = 8$</li><li>Baris 2 kolom 2: $8 - 5 = 3$</li></ul> $$\\text{Hasil akhir:}\\quad 2A - B = \\begin{bmatrix} 3 & 2 \\\\ 8 & 3 \\end{bmatrix}$$"
        ],
        "diagramSvg": "<svg viewBox=\"0 0 600 138\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Visualisasi operasi matriks 2A minus B\">\n            <rect x=\"14\" y=\"18\" width=\"128\" height=\"82\" rx=\"8\" fill=\"#FBFBFA\" stroke=\"#D4D3CE\"/>\n            <text x=\"78\" y=\"37\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"11\" fill=\"#686764\">2A</text>\n            <text x=\"56\" y=\"64\" text-anchor=\"middle\" font-family=\"Newsreader, serif\" font-size=\"17\" fill=\"#1A1A1A\">4</text>\n            <text x=\"100\" y=\"64\" text-anchor=\"middle\" font-family=\"Newsreader, serif\" font-size=\"17\" fill=\"#1A1A1A\">2</text>\n            <text x=\"56\" y=\"88\" text-anchor=\"middle\" font-family=\"Newsreader, serif\" font-size=\"17\" font-weight=\"700\" fill=\"#1F6C9F\">6</text>\n            <text x=\"100\" y=\"88\" text-anchor=\"middle\" font-family=\"Newsreader, serif\" font-size=\"17\" fill=\"#1A1A1A\">8</text>\n            <text x=\"166\" y=\"68\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"22\" font-weight=\"700\" fill=\"#1A1A1A\">−</text>\n            <rect x=\"190\" y=\"18\" width=\"128\" height=\"82\" rx=\"8\" fill=\"#FBFBFA\" stroke=\"#D4D3CE\"/>\n            <text x=\"254\" y=\"37\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"11\" fill=\"#686764\">B</text>\n            <text x=\"232\" y=\"64\" text-anchor=\"middle\" font-family=\"Newsreader, serif\" font-size=\"17\" fill=\"#1A1A1A\">1</text>\n            <text x=\"276\" y=\"64\" text-anchor=\"middle\" font-family=\"Newsreader, serif\" font-size=\"17\" fill=\"#1A1A1A\">0</text>\n            <text x=\"232\" y=\"88\" text-anchor=\"middle\" font-family=\"Newsreader, serif\" font-size=\"17\" font-weight=\"700\" fill=\"#9F2F2D\">−2</text>\n            <text x=\"276\" y=\"88\" text-anchor=\"middle\" font-family=\"Newsreader, serif\" font-size=\"17\" fill=\"#1A1A1A\">5</text>\n            <text x=\"342\" y=\"68\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"22\" font-weight=\"700\" fill=\"#1A1A1A\">=</text>\n            <rect x=\"366\" y=\"18\" width=\"218\" height=\"82\" rx=\"8\" fill=\"#EDF3EC\" stroke=\"#C8DEC5\" stroke-width=\"1.5\"/>\n            <text x=\"475\" y=\"37\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"11\" fill=\"#346538\">HASIL (OPSI 3)</text>\n            <text x=\"424\" y=\"64\" text-anchor=\"middle\" font-family=\"Newsreader, serif\" font-size=\"15.5\" fill=\"#346538\">4−1 = 3</text>\n            <text x=\"524\" y=\"64\" text-anchor=\"middle\" font-family=\"Newsreader, serif\" font-size=\"15.5\" fill=\"#346538\">2−0 = 2</text>\n            <text x=\"424\" y=\"88\" text-anchor=\"middle\" font-family=\"Newsreader, serif\" font-size=\"15.5\" font-weight=\"700\" fill=\"#346538\">6−(−2) = 8</text>\n            <text x=\"524\" y=\"88\" text-anchor=\"middle\" font-family=\"Newsreader, serif\" font-size=\"15.5\" fill=\"#346538\">8−5 = 3</text>\n            <text x=\"300\" y=\"124\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"11.5\" fill=\"#9F2F2D\">Jebakan umum: 6 − (−2) = 6 + 2 = 8 (bukan 6 − 2 = 4)</text>\n          </svg>",
        "note": "<strong>Waspada tanda minus:</strong> Pada baris ke-2 kolom ke-1, $6 - (-2)$ menjadi $6 + 2 = 8$. Opsi 2 salah karena menghasilkan $4$, sedangkan Opsi 5 adalah hasil $2A + B$."
      }
    },
    {
      "id": "mtk11-6",
      "number": 6,
      "type": "pg",
      "genre": "Aljabar Linear",
      "topic": "Determinan Matriks 2×2",
      "prompt": "Diketahui matriks A = [[2, x], [3, 4]]. Jika determinan matriks A adalah -1, maka nilai x adalah ....",
      "promptHtml": "<p>Diketahui matriks $A = \\begin{bmatrix} 2 & x \\\\ 3 & 4 \\end{bmatrix}$. Jika determinan matriks $A$ adalah $-1$, maka nilai $x$ adalah ....</p>",
      "options": [
        {
          "key": "A",
          "text": "-3"
        },
        {
          "key": "B",
          "text": "-1"
        },
        {
          "key": "C",
          "text": "1"
        },
        {
          "key": "D",
          "text": "3"
        },
        {
          "key": "E",
          "text": "5"
        }
      ],
      "answer": "D",
      "explanation": "det(A) = (2)(4) − (x)(3) = 8 − 3x. Karena det(A) = −1, maka 8 − 3x = −1 ⇒ −3x = −9 ⇒ x = 3. Jawaban: D.",
      "solution": {
        "summary": "Kunci: <strong>D. 3</strong>",
        "concept": "<strong>Determinan matriks $2 \\times 2$</strong> adalah selisih antara hasil kali <strong>diagonal utama</strong> (kiri-atas $\\times$ kanan-bawah) dengan hasil kali <strong>diagonal sekunder</strong> (kanan-atas $\\times$ kiri-bawah).",
        "known": [
          "Matriks $A = \\begin{bmatrix} 2 & x \\\\ 3 & 4 \\end{bmatrix}$ ($a = 2, b = x, c = 3, d = 4$)",
          "Nilai determinan $\\det(A) = -1$",
          "<strong>Ditanya:</strong> Nilai variabel $x$?"
        ],
        "formulaTitle": "Rumus Buku Matematika",
        "formula": "$$A = \\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix} \\implies \\det(A) = |A| = ad - bc$$",
        "legend": [
          "$\\det(A)$ atau $|A|$ = determinan matriks $A$",
          "$a, d$ = elemen diagonal utama (kiri atas & kanan bawah)",
          "$b, c$ = elemen diagonal sekunder (kanan atas & kiri bawah)"
        ],
        "steps": [
          "Substitusikan elemen $A = \\begin{bmatrix} 2 & x \\\\ 3 & 4 \\end{bmatrix}$ ke rumus determinan: $$\\det(A) = (2)(4) - (x)(3) = 8 - 3x$$",
          "Samakan hasilnya dengan nilai determinan yang diketahui ($-1$): $$8 - 3x = -1$$",
          "Pindahkan $8$ ke ruas kanan lalu bagi kedua ruas dengan $-3$: $$-3x = -1 - 8$$ $$-3x = -9 \\implies x = \\frac{-9}{-3} = 3$$"
        ],
        "diagramSvg": "<svg viewBox=\"0 0 600 154\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Diagram perkalian silang determinan matriks 2x2\">\n            <rect x=\"24\" y=\"18\" width=\"160\" height=\"104\" rx=\"10\" fill=\"#FBFBFA\" stroke=\"#D4D3CE\"/>\n            <line x1=\"60\" y1=\"45\" x2=\"148\" y2=\"95\" stroke=\"#346538\" stroke-width=\"2.5\" stroke-dasharray=\"4 3\"/>\n            <line x1=\"148\" y1=\"45\" x2=\"60\" y2=\"95\" stroke=\"#9F2F2D\" stroke-width=\"2.5\" stroke-dasharray=\"4 3\"/>\n            <circle cx=\"60\" cy=\"45\" r=\"15\" fill=\"#EDF3EC\" stroke=\"#346538\"/>\n            <circle cx=\"148\" cy=\"95\" r=\"15\" fill=\"#EDF3EC\" stroke=\"#346538\"/>\n            <circle cx=\"148\" cy=\"45\" r=\"15\" fill=\"#FDEBEC\" stroke=\"#9F2F2D\"/>\n            <circle cx=\"60\" cy=\"95\" r=\"15\" fill=\"#FDEBEC\" stroke=\"#9F2F2D\"/>\n            <text x=\"60\" y=\"50\" text-anchor=\"middle\" font-family=\"Newsreader, serif\" font-size=\"16\" font-weight=\"700\" fill=\"#346538\">2</text>\n            <text x=\"148\" y=\"100\" text-anchor=\"middle\" font-family=\"Newsreader, serif\" font-size=\"16\" font-weight=\"700\" fill=\"#346538\">4</text>\n            <text x=\"148\" y=\"50\" text-anchor=\"middle\" font-family=\"Newsreader, serif\" font-size=\"16\" font-style=\"italic\" font-weight=\"700\" fill=\"#9F2F2D\">x</text>\n            <text x=\"60\" y=\"100\" text-anchor=\"middle\" font-family=\"Newsreader, serif\" font-size=\"16\" font-weight=\"700\" fill=\"#9F2F2D\">3</text>\n            <rect x=\"212\" y=\"18\" width=\"364\" height=\"104\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#EAEAEA\"/>\n            <text x=\"230\" y=\"45\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#346538\">Diagonal Utama (+):  2 × 4 = 8</text>\n            <text x=\"230\" y=\"72\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#9F2F2D\">Diagonal Sekunder (−):  x × 3 = 3x</text>\n            <text x=\"230\" y=\"102\" font-family=\"JetBrains Mono, monospace\" font-size=\"13.5\" font-weight=\"700\" fill=\"#1A1A1A\">det(A) = 8 − 3x = −1  ⇒  x = 3</text>\n            <text x=\"300\" y=\"142\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"11.5\" fill=\"#686764\">Uji balik: (2)(4) − (3)(3) = 8 − 9 = −1 (Cocok)</text>\n          </svg>",
        "note": "<strong>Uji balik:</strong> Masukkan $x = 3$ ke $\\det(A) = (2)(4) - (3)(3) = 8 - 9 = -1$ (sesuai soal!)."
      }
    },
    {
      "id": "mtk11-7",
      "number": 7,
      "type": "pg",
      "genre": "Fungsi",
      "topic": "Komposisi Fungsi (f o g)(x)",
      "prompt": "Diketahui f(x) = 2x + 3 dan g(x) = x² - 1. Rumus fungsi (f o g)(x) adalah ....",
      "promptHtml": "<p>Diketahui $f(x) = 2x + 3$ dan $g(x) = x^2 - 1$. Rumus fungsi $(f \\circ g)(x)$ adalah ....</p>",
      "options": [
        {
          "key": "A",
          "text": "2x² + 1",
          "html": "$2x^2 + 1$"
        },
        {
          "key": "B",
          "text": "2x² + 5",
          "html": "$2x^2 + 5$"
        },
        {
          "key": "C",
          "text": "4x² + 12x + 8",
          "html": "$4x^2 + 12x + 8$"
        },
        {
          "key": "D",
          "text": "2x² - 1",
          "html": "$2x^2 - 1$"
        },
        {
          "key": "E",
          "text": "2x² + 3",
          "html": "$2x^2 + 3$"
        }
      ],
      "answer": "A",
      "explanation": "(f o g)(x) = f(g(x)) = 2(g(x)) + 3 = 2(x² − 1) + 3 = 2x² − 2 + 3 = 2x² + 1. Jawaban: A.",
      "solution": {
        "summary": "Kunci: <strong>A. $2x^2 + 1$</strong>",
        "concept": "Notasi $(f \\circ g)(x)$ dibaca <em>\"$f$ bundaran $g$\"</em> dan berarti $f(g(x))$. Cara mengerjakannya selalu <strong>dari kanan ke kiri</strong>: jalankan dulu fungsi $g(x)$, lalu seluruh hasil $g(x)$ dimasukkan menggantikan huruf $x$ di dalam $f(x)$.",
        "known": [
          "Fungsi luar: $f(x) = 2x + 3$",
          "Fungsi dalam: $g(x) = x^2 - 1$",
          "<strong>Ditanya:</strong> Rumus komposisi $(f \\circ g)(x)$?"
        ],
        "formulaTitle": "Rumus Buku Matematika",
        "formula": "$$(f \\circ g)(x) = f\\big(g(x)\\big)$$",
        "legend": [
          "$(f \\circ g)(x)$ = fungsi komposisi dengan $g$ dikerjakan lebih dulu lalu $f$",
          "$g(x)$ = fungsi bagian dalam (pengganti variabel $x$ pada $f$)",
          "$f(x)$ = fungsi bagian luar"
        ],
        "steps": [
          "Tuliskan definisi komposisi fungsi: $$(f \\circ g)(x) = f\\big(g(x)\\big) = f(x^2 - 1)$$",
          "Pada $f(x) = 2x + 3$, ganti setiap huruf $x$ dengan $(x^2 - 1)$: $$f(x^2 - 1) = 2(x^2 - 1) + 3$$",
          "Kalikan ke dalam kurung lalu jumlahkan suku sejenis: $$(f \\circ g)(x) = 2x^2 - 2 + 3 = 2x^2 + 1$$"
        ],
        "diagramSvg": "<svg viewBox=\"0 0 600 124\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Diagram mesin fungsi komposisi f o g\">\n            <rect x=\"14\" y=\"28\" width=\"84\" height=\"54\" rx=\"8\" fill=\"#FBFBFA\" stroke=\"#D4D3CE\"/>\n            <text x=\"56\" y=\"49\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"10\" fill=\"#686764\">INPUT</text>\n            <text x=\"56\" y=\"69\" text-anchor=\"middle\" font-family=\"Newsreader, serif\" font-size=\"17\" font-style=\"italic\" font-weight=\"700\" fill=\"#1A1A1A\">x</text>\n            <line x1=\"98\" y1=\"55\" x2=\"132\" y2=\"55\" stroke=\"#1F6C9F\" stroke-width=\"2\"/>\n            <polygon points=\"132,50 140,55 132,60\" fill=\"#1F6C9F\"/>\n            <rect x=\"140\" y=\"22\" width=\"136\" height=\"66\" rx=\"9\" fill=\"#E1F3FE\" stroke=\"#BFE0F5\"/>\n            <text x=\"208\" y=\"45\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"10.5\" font-weight=\"600\" fill=\"#1F6C9F\">FUNGSI g(x)</text>\n            <text x=\"208\" y=\"69\" text-anchor=\"middle\" font-family=\"Newsreader, serif\" font-size=\"16\" font-weight=\"700\" fill=\"#1F6C9F\">x² − 1</text>\n            <line x1=\"276\" y1=\"55\" x2=\"310\" y2=\"55\" stroke=\"#1F6C9F\" stroke-width=\"2\"/>\n            <polygon points=\"310,50 318,55 310,60\" fill=\"#1F6C9F\"/>\n            <rect x=\"318\" y=\"22\" width=\"136\" height=\"66\" rx=\"9\" fill=\"#FBF3DB\" stroke=\"#EAD8A4\"/>\n            <text x=\"386\" y=\"45\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"10.5\" font-weight=\"600\" fill=\"#956400\">FUNGSI f(u)</text>\n            <text x=\"386\" y=\"69\" text-anchor=\"middle\" font-family=\"Newsreader, serif\" font-size=\"15\" font-weight=\"700\" fill=\"#956400\">2(x² − 1) + 3</text>\n            <line x1=\"454\" y1=\"55\" x2=\"486\" y2=\"55\" stroke=\"#346538\" stroke-width=\"2\"/>\n            <polygon points=\"486,50 494,55 486,60\" fill=\"#346538\"/>\n            <rect x=\"494\" y=\"22\" width=\"94\" height=\"66\" rx=\"9\" fill=\"#EDF3EC\" stroke=\"#C8DEC5\" stroke-width=\"1.5\"/>\n            <text x=\"541\" y=\"45\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"10\" fill=\"#346538\">HASIL</text>\n            <text x=\"541\" y=\"69\" text-anchor=\"middle\" font-family=\"Newsreader, serif\" font-size=\"16\" font-weight=\"700\" fill=\"#346538\">2x² + 1</text>\n            <text x=\"300\" y=\"112\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"11.5\" fill=\"#686764\">Catatan: opsi C (4x² + 12x + 8) adalah hasil (g o f)(x), jangan terbalik urutan.</text>\n          </svg>",
        "note": "<strong>Uji angka cepat ($x = 1$):</strong> $g(1) = 1^2 - 1 = 0$, lalu $f(0) = 2(0) + 3 = 3$. Cek ke Opsi A: $2(1)^2 + 1 = 3$ (sama!)."
      }
    },
    {
      "id": "mtk11-8",
      "number": 8,
      "type": "pg",
      "genre": "Fungsi",
      "topic": "Komposisi Fungsi (Mencari g(x))",
      "prompt": "Diketahui f(x) = x + 4 dan (g o f)(x) = 3x + 2. Rumus fungsi g(x) adalah ....",
      "promptHtml": "<p>Diketahui $f(x) = x + 4$ dan $(g \\circ f)(x) = 3x + 2$. Rumus fungsi $g(x)$ adalah ....</p>",
      "options": [
        {
          "key": "A",
          "text": "3x + 10",
          "html": "$3x + 10$"
        },
        {
          "key": "B",
          "text": "3x - 10",
          "html": "$3x - 10$"
        },
        {
          "key": "C",
          "text": "3x - 2",
          "html": "$3x - 2$"
        },
        {
          "key": "D",
          "text": "3x + 14",
          "html": "$3x + 14$"
        },
        {
          "key": "E",
          "text": "x - 2",
          "html": "$x - 2$"
        }
      ],
      "answer": "B",
      "explanation": "(g o f)(x) = g(f(x)) = g(x + 4) = 3x + 2. Misalkan u = x + 4, maka x = u − 4. Jadi g(u) = 3(u − 4) + 2 = 3u − 12 + 2 = 3u − 10, sehingga g(x) = 3x − 10. Jawaban: B.",
      "solution": {
        "summary": "Kunci: <strong>B. $3x - 10$</strong>",
        "concept": "Kita sudah tahu hasil akhirnya $(g \\circ f)(x) = g(f(x)) = 3x + 2$ dan fungsi dalamnya $f(x) = x + 4$, tetapi rumus $g$ sendiri belum diketahui. Trik paling mudah adalah <strong>memisalkan isi kurung</strong> dengan satu huruf baru ($u = x + 4$) sehingga kita bisa menyusun ulang ruas kanan menjadi fungsi dalam $u$.",
        "known": [
          "Fungsi dalam: $f(x) = x + 4$",
          "Hasil komposisi: $(g \\circ f)(x) = 3x + 2$",
          "<strong>Ditanya:</strong> Rumus fungsi luar $g(x)$?"
        ],
        "formulaTitle": "Rumus Buku Matematika",
        "formula": "$$(g \\circ f)(x) = g\\big(f(x)\\big) = 3x + 2 \\qquad\\text{dengan pemisalan } u = f(x)$$",
        "legend": [
          "$g(x)$ = fungsi luar yang sedang dicari",
          "$f(x)$ = fungsi dalam yang sudah diketahui ($x + 4$)",
          "$u$ = variabel pemisalan sementara untuk menggantikan $f(x)$"
        ],
        "steps": [
          "Tuliskan persamaan komposisinya: $$g\\big(f(x)\\big) = 3x + 2 \\implies g(x + 4) = 3x + 2$$",
          "Misalkan isi dalam kurung sebagai $u$, lalu nyatakan $x$ dalam $u$: $$u = x + 4 \\implies x = u - 4$$",
          "Substitusikan $x = u - 4$ ke ruas kanan persamaan: $$g(u) = 3(u - 4) + 2 = 3u - 12 + 2 = 3u - 10$$",
          "Ganti kembali huruf $u$ menjadi $x$: $$g(x) = 3x - 10$$"
        ],
        "diagramSvg": "<svg viewBox=\"0 0 600 124\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Skema substitusi balik mencari g(x)\">\n            <rect x=\"14\" y=\"22\" width=\"136\" height=\"64\" rx=\"8\" fill=\"#FBFBFA\" stroke=\"#D4D3CE\"/>\n            <text x=\"82\" y=\"45\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"10.5\" fill=\"#686764\">DIKETAHUI</text>\n            <text x=\"82\" y=\"68\" text-anchor=\"middle\" font-family=\"Newsreader, serif\" font-size=\"13.5\" font-weight=\"700\" fill=\"#1A1A1A\">g(x + 4) = 3x + 2</text>\n            <line x1=\"150\" y1=\"54\" x2=\"178\" y2=\"54\" stroke=\"#1F6C9F\" stroke-width=\"2\"/>\n            <polygon points=\"178,49 186,54 178,59\" fill=\"#1F6C9F\"/>\n            <rect x=\"186\" y=\"22\" width=\"130\" height=\"64\" rx=\"8\" fill=\"#E1F3FE\" stroke=\"#BFE0F5\"/>\n            <text x=\"251\" y=\"45\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"10.5\" fill=\"#1F6C9F\">MISAL u = x + 4</text>\n            <text x=\"251\" y=\"68\" text-anchor=\"middle\" font-family=\"Newsreader, serif\" font-size=\"15.5\" font-weight=\"700\" fill=\"#1F6C9F\">x = u − 4</text>\n            <line x1=\"316\" y1=\"54\" x2=\"348\" y2=\"54\" stroke=\"#1F6C9F\" stroke-width=\"2\"/>\n            <polygon points=\"348,49 356,54 348,59\" fill=\"#1F6C9F\"/>\n            <rect x=\"356\" y=\"22\" width=\"124\" height=\"64\" rx=\"8\" fill=\"#FBF3DB\" stroke=\"#EAD8A4\"/>\n            <text x=\"418\" y=\"45\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"10.5\" fill=\"#956400\">SUBSTITUSI</text>\n            <text x=\"418\" y=\"68\" text-anchor=\"middle\" font-family=\"Newsreader, serif\" font-size=\"14.5\" font-weight=\"700\" fill=\"#956400\">3(u − 4) + 2</text>\n            <line x1=\"480\" y1=\"54\" x2=\"504\" y2=\"54\" stroke=\"#346538\" stroke-width=\"2\"/>\n            <polygon points=\"504,49 512,54 504,59\" fill=\"#346538\"/>\n            <rect x=\"512\" y=\"22\" width=\"76\" height=\"64\" rx=\"8\" fill=\"#EDF3EC\" stroke=\"#C8DEC5\" stroke-width=\"1.5\"/>\n            <text x=\"550\" y=\"45\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"10\" fill=\"#346538\">g(x)</text>\n            <text x=\"550\" y=\"68\" text-anchor=\"middle\" font-family=\"Newsreader, serif\" font-size=\"15\" font-weight=\"700\" fill=\"#346538\">3x−10</text>\n            <text x=\"300\" y=\"112\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"11.5\" fill=\"#686764\">Uji balik: g(f(x)) = 3(x + 4) − 10 = 3x + 12 − 10 = 3x + 2 (Cocok)</text>\n          </svg>",
        "note": "<strong>Uji balik:</strong> Masukkan $f(x) = x + 4$ ke $g(x) = 3x - 10$: $g(x+4) = 3(x+4) - 10 = 3x + 12 - 10 = 3x + 2$ (cocok 100%!)."
      }
    },
    {
      "id": "mtk11-9",
      "number": 9,
      "type": "pg",
      "genre": "Fungsi",
      "topic": "Invers Fungsi Rasional",
      "prompt": "Diketahui f(x) = (2x + 1)/(x - 3), dengan x ≠ 3. Invers fungsi f, yaitu f⁻¹(x), adalah ....",
      "promptHtml": "<p>Diketahui $f(x) = \\dfrac{2x + 1}{x - 3}$, dengan $x \\neq 3$. Invers fungsi $f$, yaitu $f^{-1}(x)$, adalah ....</p>",
      "options": [
        {
          "key": "A",
          "text": "(3x - 1)/(x - 2), x ≠ 2",
          "html": "$\\dfrac{3x - 1}{x - 2},\\; x \\neq 2$"
        },
        {
          "key": "B",
          "text": "(3x + 1)/(x + 2), x ≠ -2",
          "html": "$\\dfrac{3x + 1}{x + 2},\\; x \\neq -2$"
        },
        {
          "key": "C",
          "text": "(x - 3)/(2x + 1), x ≠ -1/2",
          "html": "$\\dfrac{x - 3}{2x + 1},\\; x \\neq -\\dfrac{1}{2}$"
        },
        {
          "key": "D",
          "text": "(2x - 1)/(x + 3), x ≠ -3",
          "html": "$\\dfrac{2x - 1}{x + 3},\\; x \\neq -3$"
        },
        {
          "key": "E",
          "text": "(3x + 1)/(x - 2), x ≠ 2",
          "html": "$\\dfrac{3x + 1}{x - 2},\\; x \\neq 2$"
        }
      ],
      "answer": "E",
      "explanation": "Misalkan y = (2x + 1)/(x − 3) ⇒ y(x − 3) = 2x + 1 ⇒ xy − 3y = 2x + 1 ⇒ xy − 2x = 3y + 1 ⇒ x(y − 2) = 3y + 1 ⇒ x = (3y + 1)/(y − 2). Jadi f⁻¹(x) = (3x + 1)/(x − 2), dengan x ≠ 2. Jawaban: E.",
      "solution": {
        "summary": "Kunci: <strong>E. $\\dfrac{3x + 1}{x - 2},\\; x \\neq 2$</strong>",
        "concept": "<strong>Fungsi invers ($f^{-1}$)</strong> adalah fungsi kebalikan: jika $f$ mengubah $x$ menjadi $y$, maka $f^{-1}$ mengubah kembali $y$ menjadi $x$. Caranya: ubah persamaan $y = f(x)$ supaya menjadi $x = \\dots$, lalu tukar huruf $y$ menjadi $x$. Penyebut pecahan juga diberi syarat tidak boleh nol.",
        "known": [
          "Fungsi pecahan asal: $f(x) = \\dfrac{2x + 1}{x - 3}$, syarat $x \\neq 3$",
          "<strong>Ditanya:</strong> Rumus fungsi invers $f^{-1}(x)$ beserta syarat penyebutnya?"
        ],
        "formulaTitle": "Rumus Buku Matematika",
        "formula": "$$\\text{Rumus Cepat Buku Paket:}\\quad f(x) = \\frac{ax + b}{cx + d} \\implies f^{-1}(x) = \\frac{-dx + b}{cx - a},\\; cx - a \\neq 0$$",
        "legend": [
          "$f^{-1}(x)$ = fungsi invers (kebalikan) dari $f(x)$",
          "$a, b, c, d$ = koefisien pecahan ($a=2,\\; b=1,\\; c=1,\\; d=-3$)",
          "$x \\neq 2$ = syarat domain invers agar penyebut $x - 2 \\neq 0$"
        ],
        "steps": [
          "<strong>Cara 1 (Aljabar Langkah demi Langkah):</strong> Misalkan $y = f(x)$ lalu kalikan silang: $$y = \\frac{2x + 1}{x - 3} \\implies y(x - 3) = 2x + 1 \\implies xy - 3y = 2x + 1$$",
          "Kumpulkan semua suku yang memuat $x$ di ruas kiri, dan sisanya di ruas kanan: $$xy - 2x = 3y + 1$$",
          "Keluarkan $x$ dengan pemfaktoran, lalu bagi kedua ruas dengan $(y - 2)$: $$x(y - 2) = 3y + 1 \\implies x = \\frac{3y + 1}{y - 2}$$",
          "Ganti $y$ menjadi $x$ dan tentukan syarat penyebut ($x - 2 \\neq 0 \\implies x \\neq 2$): $$f^{-1}(x) = \\frac{3x + 1}{x - 2},\\quad x \\neq 2$$",
          "<strong>Cara 2 (Rumus Cepat):</strong> Tukar sekaligus ubah tanda $a = +2$ dengan $d = -3$ menjadi $+3$ dan $-2$: $$f^{-1}(x) = \\frac{-(-3)x + 1}{1x - 2} = \\frac{3x + 1}{x - 2},\\quad x \\neq 2$$"
        ],
        "diagramSvg": "<svg viewBox=\"0 0 600 148\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Rumus cepat tukar dan ubah tanda invers fungsi rasional\">\n            <rect x=\"28\" y=\"20\" width=\"210\" height=\"92\" rx=\"10\" fill=\"#FBFBFA\" stroke=\"#D4D3CE\"/>\n            <text x=\"133\" y=\"41\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"10.5\" fill=\"#686764\">FUNGSI AWAL f(x)</text>\n            <rect x=\"83\" y=\"48\" width=\"32\" height=\"24\" rx=\"4\" fill=\"#FBF3DB\" stroke=\"#EAD8A4\"/>\n            <text x=\"99\" y=\"65\" text-anchor=\"middle\" font-family=\"Newsreader, serif\" font-size=\"16\" font-weight=\"700\" fill=\"#956400\">+2</text>\n            <text x=\"136\" y=\"65\" text-anchor=\"middle\" font-family=\"Newsreader, serif\" font-size=\"16\" fill=\"#1A1A1A\">x + 1</text>\n            <line x1=\"78\" y1=\"76\" x2=\"188\" y2=\"76\" stroke=\"#1A1A1A\" stroke-width=\"1.5\"/>\n            <text x=\"115\" y=\"96\" text-anchor=\"middle\" font-family=\"Newsreader, serif\" font-size=\"16\" fill=\"#1A1A1A\">1x</text>\n            <rect x=\"136\" y=\"80\" width=\"32\" height=\"24\" rx=\"4\" fill=\"#E1F3FE\" stroke=\"#BFE0F5\"/>\n            <text x=\"152\" y=\"97\" text-anchor=\"middle\" font-family=\"Newsreader, serif\" font-size=\"16\" font-weight=\"700\" fill=\"#1F6C9F\">−3</text>\n            <line x1=\"238\" y1=\"66\" x2=\"344\" y2=\"66\" stroke=\"#346538\" stroke-width=\"2\"/>\n            <polygon points=\"344,61 354,66 344,71\" fill=\"#346538\"/>\n            <text x=\"294\" y=\"54\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"10.5\" font-weight=\"600\" fill=\"#346538\">TUKAR &amp; UBAH</text>\n            <text x=\"294\" y=\"83\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"10.5\" font-weight=\"600\" fill=\"#346538\">TANDA (a ↔ −d)</text>\n            <rect x=\"354\" y=\"20\" width=\"218\" height=\"92\" rx=\"10\" fill=\"#EDF3EC\" stroke=\"#C8DEC5\" stroke-width=\"1.5\"/>\n            <text x=\"463\" y=\"41\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"10.5\" fill=\"#346538\">INVERS f⁻¹(x)</text>\n            <rect x=\"392\" y=\"48\" width=\"32\" height=\"24\" rx=\"4\" fill=\"#E1F3FE\" stroke=\"#BFE0F5\"/>\n            <text x=\"408\" y=\"65\" text-anchor=\"middle\" font-family=\"Newsreader, serif\" font-size=\"16\" font-weight=\"700\" fill=\"#1F6C9F\">+3</text>\n            <text x=\"445\" y=\"65\" text-anchor=\"middle\" font-family=\"Newsreader, serif\" font-size=\"16\" fill=\"#346538\">x + 1</text>\n            <line x1=\"386\" y1=\"76\" x2=\"496\" y2=\"76\" stroke=\"#346538\" stroke-width=\"1.5\"/>\n            <text x=\"424\" y=\"96\" text-anchor=\"middle\" font-family=\"Newsreader, serif\" font-size=\"16\" fill=\"#346538\">1x</text>\n            <rect x=\"444\" y=\"80\" width=\"32\" height=\"24\" rx=\"4\" fill=\"#FBF3DB\" stroke=\"#EAD8A4\"/>\n            <text x=\"460\" y=\"97\" text-anchor=\"middle\" font-family=\"Newsreader, serif\" font-size=\"16\" font-weight=\"700\" fill=\"#956400\">−2</text>\n            <text x=\"534\" y=\"80\" text-anchor=\"middle\" font-family=\"Newsreader, serif\" font-size=\"14\" font-weight=\"600\" fill=\"#346538\">, x ≠ 2</text>\n            <text x=\"300\" y=\"135\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"11.5\" fill=\"#686764\">Koefisien a = +2 dan d = −3 bertukar posisi sekaligus berbalik tanda menjadi +3 dan −2.</text>\n          </svg>",
        "note": "<strong>Uji angka cepat:</strong> Pada fungsi asal, $f(0) = \\frac{1}{-3} = -\\frac{1}{3}$. Maka di inversnya harus berlaku $f^{-1}(-\\frac{1}{3}) = 0$. Cek Opsi E: pembilang $3(-\\frac{1}{3}) + 1 = -1 + 1 = 0$ (benar!)."
      }
    },
    {
      "id": "mtk11-10",
      "number": 10,
      "type": "pg",
      "genre": "Fungsi",
      "topic": "Nilai Invers Fungsi f⁻¹(3)",
      "prompt": "Diketahui f(x) = (2x - 1)/(x + 4), dengan x ≠ -4. Nilai f⁻¹(3) adalah ....",
      "promptHtml": "<p>Diketahui $f(x) = \\dfrac{2x - 1}{x + 4}$, dengan $x \\neq -4$. Nilai $f^{-1}(3)$ adalah ....</p>",
      "options": [
        {
          "key": "A",
          "text": "13"
        },
        {
          "key": "B",
          "text": "11"
        },
        {
          "key": "C",
          "text": "1"
        },
        {
          "key": "D",
          "text": "-11"
        },
        {
          "key": "E",
          "text": "-13"
        }
      ],
      "answer": "E",
      "explanation": "Gunakan sifat f⁻¹(3) = a ⇔ f(a) = 3, sehingga (2a − 1)/(a + 4) = 3 ⇒ 2a − 1 = 3a + 12 ⇒ −a = 13 ⇒ a = −13. Atau cari rumus invers f⁻¹(x) = (−4x − 1)/(x − 2), lalu f⁻¹(3) = (−12 − 1)/(3 − 2) = −13. Jawaban: E.",
      "solution": {
        "summary": "Kunci: <strong>E. $-13$</strong>",
        "concept": "Untuk mencari nilai angka dari invers seperti $f^{-1}(3)$, kamu <strong>tidak harus</strong> mencari rumus $f^{-1}(x)$ terlebih dahulu! Ingat sifat kebalikan: $f^{-1}(3) = a$ artinya sama persis dengan mencari nilai $a$ yang membuat hasil $f(a) = 3$.",
        "known": [
          "Fungsi asal: $f(x) = \\dfrac{2x - 1}{x + 4}$, dengan $x \\neq -4$",
          "<strong>Ditanya:</strong> Nilai bilangan dari $f^{-1}(3)$?"
        ],
        "formulaTitle": "Rumus Buku Matematika",
        "formula": "$$f^{-1}(k) = a \\iff f(a) = k$$",
        "legend": [
          "$k$ = nilai keluaran (output) yang diketahui, di sini $k = 3$",
          "$a$ = nilai masukan (input) asal yang dicari ($a = f^{-1}(3)$)"
        ],
        "steps": [
          "<strong>Cara 1 (Paling Cepat — Sifat Invers):</strong> Misalkan $f^{-1}(3) = a$, maka berlaku $f(a) = 3$: $$\\frac{2a - 1}{a + 4} = 3$$",
          "Kalikan silang $(a + 4)$ ke ruas kanan: $$2a - 1 = 3(a + 4) \\implies 2a - 1 = 3a + 12$$",
          "Kumpulkan suku $a$ di kiri dan bilangan di kanan: $$2a - 3a = 12 + 1 \\implies -a = 13 \\implies a = -13$$",
          "<strong>Cara 2 (Via Rumus Invers):</strong> Pakai rumus cepat pada $f(x) = \\frac{2x - 1}{1x + 4}$ ($a=2, d=4$): $$f^{-1}(x) = \\frac{-4x - 1}{x - 2} \\implies f^{-1}(3) = \\frac{-4(3) - 1}{3 - 2} = \\frac{-13}{1} = -13$$"
        ],
        "diagramSvg": "<svg viewBox=\"0 0 600 130\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Diagram pemetaan dua arah fungsi dan invers f⁻¹(3) = -13\">\n            <rect x=\"64\" y=\"24\" width=\"150\" height=\"68\" rx=\"10\" fill=\"#EDF3EC\" stroke=\"#C8DEC5\" stroke-width=\"1.5\"/>\n            <text x=\"139\" y=\"48\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"10.5\" fill=\"#346538\">DOMAIN (a)</text>\n            <text x=\"139\" y=\"75\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"18\" font-weight=\"700\" fill=\"#346538\">a = −13</text>\n            <path d=\"M 222 44 Q 300 18 378 44\" fill=\"none\" stroke=\"#1F6C9F\" stroke-width=\"2\"/>\n            <polygon points=\"374,39 384,45 373,49\" fill=\"#1F6C9F\"/>\n            <text x=\"300\" y=\"24\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"11\" font-weight=\"600\" fill=\"#1F6C9F\">f(−13) = (2(−13)−1) / (−13+4) = 3</text>\n            <path d=\"M 378 72 Q 300 98 222 72\" fill=\"none\" stroke=\"#346538\" stroke-width=\"2\"/>\n            <polygon points=\"226,67 216,71 225,77\" fill=\"#346538\"/>\n            <text x=\"300\" y=\"102\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"11\" font-weight=\"600\" fill=\"#346538\">f⁻¹(3) = −13</text>\n            <rect x=\"386\" y=\"24\" width=\"150\" height=\"68\" rx=\"10\" fill=\"#E1F3FE\" stroke=\"#BFE0F5\"/>\n            <text x=\"461\" y=\"48\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"10.5\" fill=\"#1F6C9F\">KODOMAIN (y)</text>\n            <text x=\"461\" y=\"75\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"18\" font-weight=\"700\" fill=\"#1F6C9F\">y = 3</text>\n            <text x=\"300\" y=\"122\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"11\" fill=\"#686764\">Alternatif via rumus invers: f⁻¹(x) = (−4x − 1)/(x − 2) ⇒ f⁻¹(3) = (−12 − 1)/(3 − 2) = −13</text>\n          </svg>",
        "note": "<strong>Uji balik:</strong> $f(-13) = \\frac{2(-13) - 1}{-13 + 4} = \\frac{-27}{-9} = 3$ (terbukti benar!)."
      }
    },
    {
      "id": "mtk11-11",
      "number": 11,
      "type": "pgk",
      "genre": "MCMA",
      "topic": "Bunga Majemuk vs Bunga Tunggal",
      "prompt": "Modal sebesar Rp20.000.000,00 dibungakan dengan bunga majemuk 10% per tahun selama 2 tahun. Pilihlah tiga pernyataan yang benar!",
      "options": [
        {
          "key": "A",
          "text": "Bunga pada tahun pertama adalah Rp2.000.000,00."
        },
        {
          "key": "B",
          "text": "Bunga pada tahun kedua adalah Rp2.200.000,00."
        },
        {
          "key": "C",
          "text": "Total bunga selama 2 tahun adalah Rp4.000.000,00."
        },
        {
          "key": "D",
          "text": "Modal akhir setelah 2 tahun adalah Rp24.200.000,00."
        },
        {
          "key": "E",
          "text": "Jika dihitung dengan bunga tunggal 10% per tahun, modal akhir setelah 2 tahun juga Rp24.200.000,00."
        }
      ],
      "answer": [
        "A",
        "B",
        "D"
      ],
      "explanation": "Bunga tahun 1: 10% × 20.000.000 = Rp2.000.000,00 (A benar), saldo menjadi Rp22.000.000,00. Bunga tahun 2: 10% × 22.000.000 = Rp2.200.000,00 (B benar). Modal akhir majemuk: Rp24.200.000,00 (D benar). Total bunga majemuk seharusnya Rp4.200.000,00 (C salah), sedangkan modal akhir bunga tunggal hanya Rp24.000.000,00 (E salah). Kunci: A, B, D.",
      "solution": {
        "summary": "Kunci: <strong>A, B, dan D</strong>",
        "concept": "Soal ini membandingkan cara kerja <strong>bunga majemuk</strong> (bunga tahun ke-2 dihitung dari saldo akhir tahun ke-1) dengan <strong>bunga tunggal</strong> (bunga selalu tetap dihitung dari modal awal Rp20.000.000,00).",
        "known": [
          "Modal awal ($M_0$) = $\\text{Rp}20.000.000{,}00$",
          "Suku bunga ($i$) = $10\\%\\text{ per tahun} = 0{,}1$",
          "Lama waktu ($n$) = $2\\text{ tahun}$"
        ],
        "formulaTitle": "Rumus Buku Matematika",
        "formula": "$$\\text{Majemuk: } M_n = M_0(1 + i)^n \\qquad\\text{Tunggal: } M_t = M_0(1 + i \\cdot t)$$",
        "legend": [
          "$M_0$ = modal awal",
          "$M_1, M_2$ = saldo modal setelah tahun ke-$1$ dan ke-$2$",
          "$B_1, B_2$ = bunga yang diperoleh pada tahun ke-$1$ dan ke-$2$",
          "$B_{\\text{total}}$ = jumlah bunga selama $2$ tahun ($B_1 + B_2$)",
          "$M_{\\text{tunggal}}$ = modal akhir jika memakai bunga tunggal"
        ],
        "steps": [
          "<strong>Cek Tahun ke-1 (Opsi A — Benar):</strong> $$B_1 = 10\\% \\times 20.000.000 = \\text{Rp}2.000.000{,}00$$ Saldo akhir tahun pertama: $M_1 = 20.000.000 + 2.000.000 = \\text{Rp}22.000.000{,}00$.",
          "<strong>Cek Tahun ke-2 (Opsi B — Benar):</strong> Karena bunga majemuk, bunga tahun ke-2 dihitung dari $M_1$: $$B_2 = 10\\% \\times 22.000.000 = \\text{Rp}2.200.000{,}00$$",
          "<strong>Cek Total Bunga (Opsi C — Salah):</strong> $$B_{\\text{total}} = B_1 + B_2 = 2.000.000 + 2.200.000 = \\text{Rp}4.200.000{,}00 \\neq \\text{Rp}4.000.000{,}00$$",
          "<strong>Cek Modal Akhir Majemuk (Opsi D — Benar):</strong> $$M_2 = 20.000.000 \\times (1 + 0{,}1)^2 = 20.000.000 \\times 1{,}21 = \\text{Rp}24.200.000{,}00$$",
          "<strong>Cek Bunga Tunggal (Opsi E — Salah):</strong> $$M_{\\text{tunggal}} = 20.000.000 \\times (1 + 0{,}1 \\times 2) = 20.000.000 \\times 1{,}2 = \\text{Rp}24.000.000{,}00$$"
        ],
        "tableHtml": "<table class=\"solution-table\">\n            <thead><tr><th>Perbandingan ($M_0 = \\text{Rp}20\\text{ jt}$, $10\\%$/thn)</th><th class=\"num\">Bunga Thn 1 ($B_1$)</th><th class=\"num\">Bunga Thn 2 ($B_2$)</th><th class=\"num\">Total Bunga</th><th class=\"num\">Modal Akhir ($M_2$)</th></tr></thead>\n            <tbody>\n              <tr class=\"hl-row\"><td>Bunga Majemuk</td><td class=\"num\">Rp2.000.000</td><td class=\"num\">Rp2.200.000</td><td class=\"num\">Rp4.200.000</td><td class=\"num\">Rp24.200.000</td></tr>\n              <tr><td>Bunga Tunggal</td><td class=\"num\">Rp2.000.000</td><td class=\"num\">Rp2.000.000</td><td class=\"num\">Rp4.000.000</td><td class=\"num\">Rp24.000.000</td></tr>\n            </tbody>\n          </table>",
        "diagramSvg": "<svg viewBox=\"0 0 600 140\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Perbandingan pertumbuhan modal bunga majemuk vs bunga tunggal\">\n            <text x=\"16\" y=\"34\" font-family=\"JetBrains Mono, monospace\" font-size=\"11\" font-weight=\"600\" fill=\"#346538\">BUNGA MAJEMUK</text>\n            <rect x=\"160\" y=\"18\" width=\"220\" height=\"24\" rx=\"4\" fill=\"#F1F0EC\" stroke=\"#D4D3CE\"/>\n            <text x=\"270\" y=\"34\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"11\" fill=\"#1A1A1A\">Modal 20 jt</text>\n            <rect x=\"382\" y=\"18\" width=\"70\" height=\"24\" rx=\"4\" fill=\"#E1F3FE\" stroke=\"#BFE0F5\"/>\n            <text x=\"417\" y=\"34\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"10.5\" fill=\"#1F6C9F\">+2 jt</text>\n            <rect x=\"454\" y=\"18\" width=\"84\" height=\"24\" rx=\"4\" fill=\"#EDF3EC\" stroke=\"#C8DEC5\" stroke-width=\"1.5\"/>\n            <text x=\"496\" y=\"34\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"10.5\" font-weight=\"700\" fill=\"#346538\">+2,2 jt</text>\n            <text x=\"546\" y=\"34\" font-family=\"JetBrains Mono, monospace\" font-size=\"11\" font-weight=\"700\" fill=\"#346538\">24,2 jt</text>\n            <text x=\"16\" y=\"76\" font-family=\"JetBrains Mono, monospace\" font-size=\"11\" font-weight=\"600\" fill=\"#686764\">BUNGA TUNGGAL</text>\n            <rect x=\"160\" y=\"60\" width=\"220\" height=\"24\" rx=\"4\" fill=\"#F1F0EC\" stroke=\"#D4D3CE\"/>\n            <text x=\"270\" y=\"76\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"11\" fill=\"#1A1A1A\">Modal 20 jt</text>\n            <rect x=\"382\" y=\"60\" width=\"70\" height=\"24\" rx=\"4\" fill=\"#FBF3DB\" stroke=\"#EAD8A4\"/>\n            <text x=\"417\" y=\"76\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"10.5\" fill=\"#956400\">+2 jt</text>\n            <rect x=\"454\" y=\"60\" width=\"70\" height=\"24\" rx=\"4\" fill=\"#FBF3DB\" stroke=\"#EAD8A4\"/>\n            <text x=\"489\" y=\"76\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"10.5\" fill=\"#956400\">+2 jt</text>\n            <text x=\"534\" y=\"76\" font-family=\"JetBrains Mono, monospace\" font-size=\"11\" font-weight=\"700\" fill=\"#956400\">24,0 jt</text>\n            <text x=\"300\" y=\"116\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"11.5\" fill=\"#686764\">Selisih Rp200.000 pada tahun ke-2 berasal dari 10% × bunga tahun pertama (10% × Rp2.000.000).</text>\n          </svg>"
      }
    },
    {
      "id": "mtk11-12",
      "number": 12,
      "type": "pgk",
      "genre": "MCMA",
      "topic": "Anuitas Pinjaman",
      "prompt": "Suatu pinjaman di Koperasi Anugerah Rp6.000.000,00 dilunasi dengan anuitas Rp2.000.000,00 per tahun dengan suku bunga 5% per tahun. Pilihlah tiga pernyataan yang benar!",
      "image": {
        "src": "11/assets/mtk/q12-koperasi-anugerah.png",
        "alt": "Ilustrasi pinjaman di Koperasi Anugerah",
        "caption": "Ilustrasi Soal No. 12 — Koperasi Anugerah"
      },
      "options": [
        {
          "key": "A",
          "text": "Angsuran pada tahun pertama adalah Rp2.000.000,00."
        },
        {
          "key": "B",
          "text": "Bunga pada tahun pertama adalah Rp300.000,00"
        },
        {
          "key": "C",
          "text": "Sisa pinjaman pada akhir tahun pertama adalah Rp4.300.000,00."
        },
        {
          "key": "D",
          "text": "Angsuran pada tahun kedua adalah Rp1.700.000,00."
        },
        {
          "key": "E",
          "text": "Bunga pada tahun kedua adalah Rp215.000,00."
        }
      ],
      "answer": [
        "B",
        "C",
        "E"
      ],
      "explanation": "Tahun 1: b₁ = 5% × 6.000.000 = Rp300.000,00 (B benar); a₁ = 2.000.000 − 300.000 = Rp1.700.000,00 (sehingga A salah karena 2 juta adalah anuitas); S₁ = 6.000.000 − 1.700.000 = Rp4.300.000,00 (C benar). Tahun 2: b₂ = 5% × 4.300.000 = Rp215.000,00 (E benar); a₂ = 2.000.000 − 215.000 = Rp1.785.000,00 (sehingga D salah). Kunci: B, C, E.",
      "solution": {
        "summary": "Kunci: <strong>B, C, dan E</strong>",
        "concept": "Uang Rp2.000.000,00 yang dibayarkan tiap tahun adalah <strong>Anuitas ($A$)</strong>, bukan angsuran murni. Setiap tahun, bayar bunga ($b_n$) dulu sebesar $5\\%$ dari sisa utang, lalu sisanya ($A - b_n$) dipakai untuk mengurangi pokok utang ($a_n$).",
        "known": [
          "Pinjaman awal ($S_0$) = $\\text{Rp}6.000.000{,}00$",
          "Anuitas tahunan ($A$) = $\\text{Rp}2.000.000{,}00$",
          "Suku bunga ($i$) = $5\\% = 0{,}05\\text{ per tahun}$"
        ],
        "formulaTitle": "Rumus Buku Matematika",
        "formula": "$$b_n = i \\times S_{n-1} \\qquad a_n = A - b_n \\qquad S_n = S_{n-1} - a_n$$",
        "legend": [
          "$S_0, S_1$ = sisa pinjaman awal dan akhir tahun ke-$1$",
          "$A$ = anuitas (cicilan total per tahun = $\\text{Rp}2.000.000{,}00$)",
          "$b_1, b_2$ = bunga tahun ke-$1$ dan ke-$2$",
          "$a_1, a_2$ = angsuran pokok tahun ke-$1$ dan ke-$2$"
        ],
        "steps": [
          "<strong>Tahun 1 — Bunga & Angsuran:</strong> $$b_1 = 5\\% \\times 6.000.000 = \\text{Rp}300.000{,}00 \\quad\\text{(Opsi B Benar)}$$ $$a_1 = 2.000.000 - 300.000 = \\text{Rp}1.700.000{,}00 \\quad\\text{(Opsi A Salah)}$$",
          "<strong>Tahun 1 — Sisa Pinjaman:</strong> $$S_1 = 6.000.000 - 1.700.000 = \\text{Rp}4.300.000{,}00 \\quad\\text{(Opsi C Benar)}$$",
          "<strong>Tahun 2 — Bunga & Angsuran:</strong> Bunga tahun ke-2 dihitung dari $S_1 = \\text{Rp}4.300.000{,}00$: $$b_2 = 5\\% \\times 4.300.000 = \\text{Rp}215.000{,}00 \\quad\\text{(Opsi E Benar)}$$ $$a_2 = 2.000.000 - 215.000 = \\text{Rp}1.785.000{,}00 \\quad\\text{(Opsi D Salah)}$$"
        ],
        "tableHtml": "<table class=\"solution-table\">\n            <thead><tr><th>Tahun ($n$)</th><th class=\"num\">Sisa Awal ($S_{n-1}$)</th><th class=\"num\">Anuitas ($A$)</th><th class=\"num\">Bunga ($b_n = 5\\%$)</th><th class=\"num\">Angsuran ($a_n$)</th><th class=\"num\">Sisa Akhir ($S_n$)</th></tr></thead>\n            <tbody>\n              <tr class=\"hl-row\"><td>Tahun 1</td><td class=\"num\">Rp6.000.000</td><td class=\"num\">Rp2.000.000</td><td class=\"num\">Rp300.000</td><td class=\"num\">Rp1.700.000</td><td class=\"num\">Rp4.300.000</td></tr>\n              <tr class=\"hl-row\"><td>Tahun 2</td><td class=\"num\">Rp4.300.000</td><td class=\"num\">Rp2.000.000</td><td class=\"num\">Rp215.000</td><td class=\"num\">Rp1.785.000</td><td class=\"num\">Rp2.515.000</td></tr>\n            </tbody>\n          </table>",
        "diagramSvg": "<svg viewBox=\"0 0 600 132\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Aliran pelunasan anuitas Koperasi Anugerah\">\n            <rect x=\"14\" y=\"20\" width=\"146\" height=\"72\" rx=\"9\" fill=\"#FBFBFA\" stroke=\"#D4D3CE\"/>\n            <text x=\"87\" y=\"42\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"10.5\" fill=\"#686764\">PINJAMAN AWAL</text>\n            <text x=\"87\" y=\"67\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"14\" font-weight=\"700\" fill=\"#1A1A1A\">Rp6.000.000</text>\n            <line x1=\"160\" y1=\"56\" x2=\"196\" y2=\"56\" stroke=\"#346538\" stroke-width=\"2\"/>\n            <polygon points=\"196,51 204,56 196,61\" fill=\"#346538\"/>\n            <text x=\"180\" y=\"44\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"9.5\" fill=\"#346538\">−a₁</text>\n            <rect x=\"204\" y=\"16\" width=\"194\" height=\"80\" rx=\"9\" fill=\"#EDF3EC\" stroke=\"#C8DEC5\" stroke-width=\"1.5\"/>\n            <text x=\"301\" y=\"37\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"10\" fill=\"#346538\">TH 1: b₁=300rb | a₁=1,7jt</text>\n            <text x=\"301\" y=\"61\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"13.5\" font-weight=\"700\" fill=\"#346538\">Sisa S₁ = Rp4.300.000</text>\n            <text x=\"301\" y=\"81\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"10\" fill=\"#346538\">(Opsi B &amp; C Benar)</text>\n            <line x1=\"398\" y1=\"56\" x2=\"432\" y2=\"56\" stroke=\"#346538\" stroke-width=\"2\"/>\n            <polygon points=\"432,51 440,56 432,61\" fill=\"#346538\"/>\n            <text x=\"416\" y=\"44\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"9.5\" fill=\"#346538\">×5%</text>\n            <rect x=\"440\" y=\"16\" width=\"146\" height=\"80\" rx=\"9\" fill=\"#EDF3EC\" stroke=\"#C8DEC5\" stroke-width=\"1.5\"/>\n            <text x=\"513\" y=\"38\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"10\" fill=\"#346538\">BUNGA TAHUN 2</text>\n            <text x=\"513\" y=\"63\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"14\" font-weight=\"700\" fill=\"#346538\">b₂ = Rp215.000</text>\n            <text x=\"513\" y=\"82\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"10\" fill=\"#346538\">(Opsi E Benar)</text>\n            <text x=\"300\" y=\"118\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"11\" fill=\"#686764\">Angsuran tahun ke-2 adalah Rp2.000.000 − Rp215.000 = Rp1.785.000,00.</text>\n          </svg>"
      }
    },
    {
      "id": "mtk11-13",
      "number": 13,
      "type": "pgk",
      "genre": "MCMA",
      "topic": "Operasi, Determinan & Transpose Matriks",
      "prompt": "Seorang siswa SMK jurusan PPLG sedang membuat desain poster digital menggunakan komputer. Dalam proses pengolahan gambar, ia menggunakan dua matriks A dan matriks B, untuk mengatur perubahan posisi dan pola gambar. Diketahui matriks A = [[1, 2], [3, 4]] dan B = [[0, 1], [1, 0]]. Pilihlah tiga pernyataan yang benar!",
      "promptHtml": "<p>Seorang siswa SMK jurusan PPLG sedang membuat desain poster digital menggunakan komputer. Dalam proses pengolahan gambar, ia menggunakan dua matriks $A$ dan matriks $B$, untuk mengatur perubahan posisi dan pola gambar. Diketahui matriks $A = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}$ dan $B = \\begin{bmatrix} 0 & 1 \\\\ 1 & 0 \\end{bmatrix}$. Pilihlah <strong>tiga</strong> pernyataan yang benar!</p>",
      "image": {
        "src": "11/assets/mtk/q13-pplg-matriks.png",
        "alt": "Ilustrasi siswa SMK jurusan PPLG mengolah matriks di komputer",
        "caption": "Ilustrasi Soal No. 13 — Siswa PPLG & Operasi Matriks"
      },
      "options": [
        {
          "key": "A",
          "text": "Determinan matriks A adalah -2.",
          "html": "Determinan matriks $A$ adalah $-2$."
        },
        {
          "key": "B",
          "text": "A + B = [[1, 2], [4, 4]]",
          "html": "$A + B = \\begin{bmatrix} 1 & 2 \\\\ 4 & 4 \\end{bmatrix}$"
        },
        {
          "key": "C",
          "text": "AB = [[2, 1], [4, 3]]",
          "html": "$AB = \\begin{bmatrix} 2 & 1 \\\\ 4 & 3 \\end{bmatrix}$"
        },
        {
          "key": "D",
          "text": "AB = BA.",
          "html": "$AB = BA$."
        },
        {
          "key": "E",
          "text": "Transpose matriks A adalah [[1, 3], [2, 4]].",
          "html": "Transpose matriks $A$ adalah $\\begin{bmatrix} 1 & 3 \\\\ 2 & 4 \\end{bmatrix}$."
        }
      ],
      "answer": [
        "A",
        "C",
        "E"
      ],
      "explanation": "A benar: det(A) = (1)(4) − (2)(3) = 4 − 6 = −2. B salah: A + B = [[1+0, 2+1], [3+1, 4+0]] = [[1, 3], [4, 4]] (bukan [[1, 2], [4, 4]]). C benar: AB = [[1·0+2·1, 1·1+2·0], [3·0+4·1, 3·1+4·0]] = [[2, 1], [4, 3]]. D salah: BA = [[3, 4], [1, 2]] ≠ AB. E benar: Aᵀ = [[1, 3], [2, 4]]. Kunci: A, C, E.",
      "solution": {
        "summary": "Kunci: <strong>A, C, dan E</strong>",
        "concept": "Soal ini menguji 4 konsep matriks sekaligus: <strong>determinan</strong> ($ad - bc$), <strong>penjumlahan</strong> (elemen seletak), <strong>perkalian dua matriks</strong> (baris $\\times$ kolom, yang umumnya tidak komutatif sehingga $AB \\neq BA$), dan <strong>transpose</strong> (mengubah baris menjadi kolom).",
        "known": [
          "Matriks $A = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}$",
          "Matriks $B = \\begin{bmatrix} 0 & 1 \\\\ 1 & 0 \\end{bmatrix}$"
        ],
        "formulaTitle": "Rumus Buku Matematika",
        "formula": "$$\\det(A) = ad - bc \\qquad (AB)_{ij} = \\text{Baris } i \\text{ dari } A \\times \\text{Kolom } j \\text{ dari } B \\qquad A^T = \\text{tukar baris } \\leftrightarrow \\text{ kolom}$$",
        "legend": [
          "$\\det(A)$ = determinan matriks $A$",
          "$AB$ = perkalian matriks $A$ di kiri dengan $B$ di kanan",
          "$A^T$ = transpose matriks $A$ (baris ke-1 menjadi kolom ke-1, dst.)"
        ],
        "steps": [
          "<strong>Opsi A (Benar):</strong> Hitung determinan $A$: $$\\det(A) = (1)(4) - (2)(3) = 4 - 6 = -2$$",
          "<strong>Opsi B (Salah):</strong> Penjumlahan elemen seletak: $$A + B = \\begin{bmatrix} 1+0 & 2+1 \\\\ 3+1 & 4+0 \\end{bmatrix} = \\begin{bmatrix} 1 & 3 \\\\ 4 & 4 \\end{bmatrix} \\neq \\begin{bmatrix} 1 & 2 \\\\ 4 & 4 \\end{bmatrix}$$",
          "<strong>Opsi C (Benar):</strong> Perkalian baris $A$ dengan kolom $B$: $$AB = \\begin{bmatrix} 1\\cdot 0 + 2\\cdot 1 & 1\\cdot 1 + 2\\cdot 0 \\\\ 3\\cdot 0 + 4\\cdot 1 & 3\\cdot 1 + 4\\cdot 0 \\end{bmatrix} = \\begin{bmatrix} 2 & 1 \\\\ 4 & 3 \\end{bmatrix}$$",
          "<strong>Opsi D (Salah):</strong> Hitung balik $BA$: $$BA = \\begin{bmatrix} 0\\cdot 1 + 1\\cdot 3 & 0\\cdot 2 + 1\\cdot 4 \\\\ 1\\cdot 1 + 0\\cdot 3 & 1\\cdot 2 + 0\\cdot 4 \\end{bmatrix} = \\begin{bmatrix} 3 & 4 \\\\ 1 & 2 \\end{bmatrix} \\neq AB$$",
          "<strong>Opsi E (Benar):</strong> Pada transpose $A^T$, baris ke-1 $(1, 2)$ menjadi kolom ke-1 dan baris ke-2 $(3, 4)$ menjadi kolom ke-2: $$A^T = \\begin{bmatrix} 1 & 3 \\\\ 2 & 4 \\end{bmatrix}$$"
        ],
        "diagramSvg": "<svg viewBox=\"0 0 600 144\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Visualisasi perkalian matriks AB vs BA dan transpose\">\n            <rect x=\"12\" y=\"18\" width=\"180\" height=\"86\" rx=\"8\" fill=\"#EDF3EC\" stroke=\"#C8DEC5\" stroke-width=\"1.5\"/>\n            <text x=\"102\" y=\"38\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"10.5\" font-weight=\"600\" fill=\"#346538\">AB (TUKAR KOLOM A)</text>\n            <text x=\"102\" y=\"64\" text-anchor=\"middle\" font-family=\"Newsreader, serif\" font-size=\"16\" font-weight=\"700\" fill=\"#346538\">[ 2    1 ]</text>\n            <text x=\"102\" y=\"88\" text-anchor=\"middle\" font-family=\"Newsreader, serif\" font-size=\"16\" font-weight=\"700\" fill=\"#346538\">[ 4    3 ]</text>\n            <rect x=\"210\" y=\"18\" width=\"180\" height=\"86\" rx=\"8\" fill=\"#FDEBEC\" stroke=\"#F2C7C9\"/>\n            <text x=\"300\" y=\"38\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"10.5\" font-weight=\"600\" fill=\"#9F2F2D\">BA (TUKAR BARIS A)</text>\n            <text x=\"300\" y=\"64\" text-anchor=\"middle\" font-family=\"Newsreader, serif\" font-size=\"16\" font-weight=\"700\" fill=\"#9F2F2D\">[ 3    4 ]</text>\n            <text x=\"300\" y=\"88\" text-anchor=\"middle\" font-family=\"Newsreader, serif\" font-size=\"16\" font-weight=\"700\" fill=\"#9F2F2D\">[ 1    2 ]</text>\n            <rect x=\"408\" y=\"18\" width=\"180\" height=\"86\" rx=\"8\" fill=\"#EDF3EC\" stroke=\"#C8DEC5\" stroke-width=\"1.5\"/>\n            <text x=\"498\" y=\"38\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"10.5\" font-weight=\"600\" fill=\"#346538\">TRANSPOSE Aᵀ</text>\n            <text x=\"498\" y=\"64\" text-anchor=\"middle\" font-family=\"Newsreader, serif\" font-size=\"16\" font-weight=\"700\" fill=\"#346538\">[ 1    3 ]</text>\n            <text x=\"498\" y=\"88\" text-anchor=\"middle\" font-family=\"Newsreader, serif\" font-size=\"16\" font-weight=\"700\" fill=\"#346538\">[ 2    4 ]</text>\n            <text x=\"300\" y=\"128\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"11\" fill=\"#686764\">Perkalian matriks tidak komutatif (AB ≠ BA). B adalah matriks permutasi tukar baris/kolom.</text>\n          </svg>"
      }
    },
    {
      "id": "mtk11-14",
      "number": 14,
      "type": "kategori",
      "genre": "Matriks B/S",
      "topic": "Komposisi Fungsi Mesin Produksi",
      "prompt": "Sebuah usaha percetakan bernama Percetakan Kreatif Mandiri menggunakan dua mesin digital untuk mengolah desain sebelum dicetak.\n• Mesin pertama (mesin A) mengolah ukuran desain dengan fungsi f(x) = 3x - 1\n• Mesin kedua (mesin B) mengolah desain dengan fungsi g(x) = x² + 2\nDalam proses produksi, kedua mesin dapat digunakan secara berurutan. Hasil pengolahan bergantung pada urutan penggunaan mesin.\nDiketahui f(x) = 3x - 1 dan g(x) = x² + 2. Tentukan apakah setiap pernyataan berikut Benar atau Salah!",
      "promptHtml": "<p>Sebuah usaha percetakan bernama Percetakan Kreatif Mandiri menggunakan dua mesin digital untuk mengolah desain sebelum dicetak.</p><ul><li>Mesin pertama (mesin A) mengolah ukuran desain dengan fungsi $f(x) = 3x - 1$</li><li>Mesin kedua (mesin B) mengolah desain dengan fungsi $g(x) = x^2 + 2$</li></ul><p>Dalam proses produksi, kedua mesin dapat digunakan secara berurutan. Hasil pengolahan bergantung pada urutan penggunaan mesin. Diketahui $f(x) = 3x - 1$ dan $g(x) = x^2 + 2$. Tentukan apakah setiap pernyataan berikut Benar atau Salah!</p>",
      "image": {
        "src": "11/assets/mtk/q14-mesin-komposisi.png",
        "alt": "Diagram mesin A f(x) = 3x - 1 dilanjutkan mesin B g(x) = x^2 + 2",
        "caption": "Ilustrasi Soal No. 14 — Percetakan Kreatif Mandiri"
      },
      "columns": [
        "Benar",
        "Salah"
      ],
      "rows": [
        {
          "id": "r1",
          "text": "(f o g)(x) = 3x² + 5",
          "html": "$(f \\circ g)(x) = 3x^2 + 5$",
          "answer": "Benar"
        },
        {
          "id": "r2",
          "text": "(f o g)(1) = (g o f)(1)",
          "html": "$(f \\circ g)(1) = (g \\circ f)(1)$",
          "answer": "Salah"
        }
      ],
      "explanation": "1) Benar: (f o g)(x) = f(g(x)) = 3(x² + 2) − 1 = 3x² + 6 − 1 = 3x² + 5. 2) Salah: (f o g)(1) = 3(1)² + 5 = 8, sedangkan (g o f)(1) = g(f(1)) = g(3·1 − 1) = g(2) = 2² + 2 = 6. Karena 8 ≠ 6, maka (f o g)(1) ≠ (g o f)(1).",
      "solution": {
        "summary": "Kunci: <strong>1. Benar · 2. Salah</strong>",
        "concept": "Urutan mesin sangat menentukan hasil akhir! Pada $(f \\circ g)(x) = f(g(x))$, desain masuk ke <strong>mesin $g$ dulu baru mesin $f$</strong>. Sebaliknya pada $(g \\circ f)(x) = g(f(x))$, desain masuk ke <strong>mesin $f$ dulu baru mesin $g$</strong>. Karena operasinya tidak komutatif, hasilnya umumnya berbeda.",
        "known": [
          "Mesin A: $f(x) = 3x - 1$",
          "Mesin B: $g(x) = x^2 + 2$"
        ],
        "formulaTitle": "Rumus Buku Matematika",
        "formula": "$$(f \\circ g)(x) = f\\big(g(x)\\big) \\qquad\\text{sedangkan}\\qquad (g \\circ f)(x) = g\\big(f(x)\\big)$$",
        "legend": [
          "$(f \\circ g)(x)$ = hasil pengolahan lewat $g$ dahulu, lalu $f$",
          "$(g \\circ f)(x)$ = hasil pengolahan lewat $f$ dahulu, lalu $g$"
        ],
        "steps": [
          "<strong>Cek Pernyataan 1 (Benar):</strong> Masukkan $g(x) = x^2 + 2$ ke variabel $x$ pada $f(x) = 3x - 1$: $$(f \\circ g)(x) = f(x^2 + 2) = 3(x^2 + 2) - 1 = 3x^2 + 6 - 1 = 3x^2 + 5$$",
          "<strong>Cek Pernyataan 2 (Salah):</strong> Hitung kedua sisi untuk nilai input $x = 1$: $$(f \\circ g)(1) = f\\big(g(1)\\big) = f(1^2 + 2) = f(3) = 3(3) - 1 = 8$$ $$(g \\circ f)(1) = g\\big(f(1)\\big) = g(3(1) - 1) = g(2) = 2^2 + 2 = 6$$ Karena $8 \\neq 6$, maka $(f \\circ g)(1) \\neq (g \\circ f)(1)$."
        ],
        "diagramSvg": "<svg viewBox=\"0 0 600 156\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Perbandingan hasil (f o g)(1) = 8 dan (g o f)(1) = 6\">\n            <text x=\"14\" y=\"38\" font-family=\"JetBrains Mono, monospace\" font-size=\"11.5\" font-weight=\"700\" fill=\"#346538\">(f ∘ g)(1):</text>\n            <rect x=\"112\" y=\"16\" width=\"54\" height=\"36\" rx=\"6\" fill=\"#FBFBFA\" stroke=\"#D4D3CE\"/>\n            <text x=\"139\" y=\"39\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"13\" font-weight=\"700\" fill=\"#1A1A1A\">1</text>\n            <line x1=\"166\" y1=\"34\" x2=\"206\" y2=\"34\" stroke=\"#1F6C9F\" stroke-width=\"1.8\"/>\n            <polygon points=\"206,30 214,34 206,38\" fill=\"#1F6C9F\"/>\n            <text x=\"190\" y=\"26\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"10\" fill=\"#1F6C9F\">g</text>\n            <rect x=\"214\" y=\"16\" width=\"128\" height=\"36\" rx=\"6\" fill=\"#E1F3FE\" stroke=\"#BFE0F5\"/>\n            <text x=\"278\" y=\"39\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"12.5\" font-weight=\"600\" fill=\"#1F6C9F\">g(1) = 1²+2 = 3</text>\n            <line x1=\"342\" y1=\"34\" x2=\"382\" y2=\"34\" stroke=\"#346538\" stroke-width=\"1.8\"/>\n            <polygon points=\"382,30 390,34 382,38\" fill=\"#346538\"/>\n            <text x=\"366\" y=\"26\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"10\" fill=\"#346538\">f</text>\n            <rect x=\"390\" y=\"16\" width=\"190\" height=\"36\" rx=\"6\" fill=\"#EDF3EC\" stroke=\"#C8DEC5\" stroke-width=\"1.5\"/>\n            <text x=\"485\" y=\"39\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"12.5\" font-weight=\"700\" fill=\"#346538\">f(3) = 3(3)−1 = 8</text>\n            <text x=\"14\" y=\"94\" font-family=\"JetBrains Mono, monospace\" font-size=\"11.5\" font-weight=\"700\" fill=\"#9F2F2D\">(g ∘ f)(1):</text>\n            <rect x=\"112\" y=\"72\" width=\"54\" height=\"36\" rx=\"6\" fill=\"#FBFBFA\" stroke=\"#D4D3CE\"/>\n            <text x=\"139\" y=\"95\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"13\" font-weight=\"700\" fill=\"#1A1A1A\">1</text>\n            <line x1=\"166\" y1=\"90\" x2=\"206\" y2=\"90\" stroke=\"#956400\" stroke-width=\"1.8\"/>\n            <polygon points=\"206,86 214,90 206,94\" fill=\"#956400\"/>\n            <text x=\"190\" y=\"82\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"10\" fill=\"#956400\">f</text>\n            <rect x=\"214\" y=\"72\" width=\"128\" height=\"36\" rx=\"6\" fill=\"#FBF3DB\" stroke=\"#EAD8A4\"/>\n            <text x=\"278\" y=\"95\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"12.5\" font-weight=\"600\" fill=\"#956400\">f(1) = 3(1)−1 = 2</text>\n            <line x1=\"342\" y1=\"90\" x2=\"382\" y2=\"90\" stroke=\"#9F2F2D\" stroke-width=\"1.8\"/>\n            <polygon points=\"382,86 390,90 382,94\" fill=\"#9F2F2D\"/>\n            <text x=\"366\" y=\"82\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"10\" fill=\"#9F2F2D\">g</text>\n            <rect x=\"390\" y=\"72\" width=\"190\" height=\"36\" rx=\"6\" fill=\"#FDEBEC\" stroke=\"#F2C7C9\" stroke-width=\"1.5\"/>\n            <text x=\"485\" y=\"95\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"12.5\" font-weight=\"700\" fill=\"#9F2F2D\">g(2) = 2²+2 = 6</text>\n            <text x=\"300\" y=\"138\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"11.5\" font-weight=\"600\" fill=\"#9F2F2D\">Hasil berbeda (8 ≠ 6), sehingga pernyataan (f ∘ g)(1) = (g ∘ f)(1) bernilai SALAH.</text>\n          </svg>"
      }
    },
    {
      "id": "mtk11-15",
      "number": 15,
      "type": "kategori",
      "genre": "Matriks B/S",
      "topic": "Invers Fungsi Linear",
      "prompt": "Diketahui fungsi f(x) = 3x - 6. Tentukan apakah setiap pernyataan berikut Benar atau Salah!",
      "promptHtml": "<p>Diketahui fungsi $f(x) = 3x - 6$. Tentukan apakah setiap pernyataan berikut Benar atau Salah!</p>",
      "columns": [
        "Benar",
        "Salah"
      ],
      "rows": [
        {
          "id": "r1",
          "text": "f⁻¹(x) = (x + 6) / 3",
          "html": "$f^{-1}(x) = \\dfrac{x + 6}{3}$",
          "answer": "Benar"
        },
        {
          "id": "r2",
          "text": "f⁻¹(0) = -2",
          "html": "$f^{-1}(0) = -2$",
          "answer": "Salah"
        }
      ],
      "explanation": "1) Benar: y = 3x − 6 ⇒ 3x = y + 6 ⇒ x = (y + 6)/3, sehingga f⁻¹(x) = (x + 6)/3. 2) Salah: f⁻¹(0) = (0 + 6)/3 = 6/3 = 2 (bukan −2; cek balik f(2) = 3(2) − 6 = 0, sedangkan f(−2) = −12).",
      "solution": {
        "summary": "Kunci: <strong>1. Benar · 2. Salah</strong>",
        "concept": "<strong>Fungsi invers ($f^{-1}$)</strong> membalikkan operasi pada fungsi asal. Karena $f(x)$ mengalikan $x$ dengan $3$ lalu dikurangi $6$, maka inversnya bekerja terbalik: ditambah $6$ dulu lalu dibagi $3$.",
        "known": [
          "Fungsi linear: $f(x) = 3x - 6$"
        ],
        "formulaTitle": "Rumus Buku Matematika",
        "formula": "$$y = f(x) \\implies \\text{nyatakan } x \\text{ dalam } y \\implies f^{-1}(x)$$",
        "legend": [
          "$y = f(x)$ = nilai fungsi asal",
          "$f^{-1}(x)$ = rumus fungsi invers dari $f$",
          "$f^{-1}(0)$ = nilai $x$ asal yang membuat $f(x) = 0$"
        ],
        "steps": [
          "<strong>Cek Pernyataan 1 (Benar):</strong> Misalkan $y = 3x - 6$, pindahkan $-6$ ke kiri menjadi $+6$, lalu bagi $3$: $$y = 3x - 6 \\implies y + 6 = 3x \\implies x = \\frac{y + 6}{3}$$ Tukar $y \\to x$: $$f^{-1}(x) = \\frac{x + 6}{3}$$",
          "<strong>Cek Pernyataan 2 (Salah):</strong> Substitusikan $x = 0$ ke rumus $f^{-1}(x)$: $$f^{-1}(0) = \\frac{0 + 6}{3} = \\frac{6}{3} = 2 \\neq -2$$"
        ],
        "diagramSvg": "<svg viewBox=\"0 0 600 132\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Diagram invers fungsi linear f(x) = 3x - 6 pada x = 2\">\n            <rect x=\"44\" y=\"22\" width=\"144\" height=\"68\" rx=\"10\" fill=\"#EDF3EC\" stroke=\"#C8DEC5\" stroke-width=\"1.5\"/>\n            <text x=\"116\" y=\"45\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"10.5\" fill=\"#346538\">NILAI x ASAL</text>\n            <text x=\"116\" y=\"72\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"18\" font-weight=\"700\" fill=\"#346538\">x = 2</text>\n            <path d=\"M 196 42 Q 300 14 404 42\" fill=\"none\" stroke=\"#1F6C9F\" stroke-width=\"2\"/>\n            <polygon points=\"400,37 410,43 399,47\" fill=\"#1F6C9F\"/>\n            <text x=\"300\" y=\"22\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"11\" font-weight=\"600\" fill=\"#1F6C9F\">f(2) = 3(2) − 6 = 0</text>\n            <path d=\"M 404 72 Q 300 100 196 72\" fill=\"none\" stroke=\"#346538\" stroke-width=\"2\"/>\n            <polygon points=\"200,67 190,71 199,77\" fill=\"#346538\"/>\n            <text x=\"300\" y=\"102\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"11\" font-weight=\"600\" fill=\"#346538\">f⁻¹(0) = (0 + 6)/3 = +2</text>\n            <rect x=\"412\" y=\"22\" width=\"144\" height=\"68\" rx=\"10\" fill=\"#E1F3FE\" stroke=\"#BFE0F5\"/>\n            <text x=\"484\" y=\"45\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"10.5\" fill=\"#1F6C9F\">OUTPUT f(x)</text>\n            <text x=\"484\" y=\"72\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"18\" font-weight=\"700\" fill=\"#1F6C9F\">y = 0</text>\n            <text x=\"300\" y=\"124\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"11\" fill=\"#9F2F2D\">Pernyataan f⁻¹(0) = −2 salah (tanda negatif keliru; f(−2) = −12 ≠ 0).</text>\n          </svg>",
        "note": "<strong>Uji balik:</strong> $f(2) = 3(2) - 6 = 0$, sedangkan $f(-2) = 3(-2) - 6 = -12 \\neq 0$. Jadi $f^{-1}(0)$ pasti $+2$, bukan $-2$."
      }
    }
  ],
  "grade": "11"
};
