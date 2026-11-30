(() => {
  'use strict';

  window.PSAS_DATASETS = window.PSAS_DATASETS || {};

  const frac = (num, den) =>
    `<span class="math-frac"><span class="math-num">${num}</span><span class="math-den">${den}</span></span>`;

  const mat = (a, b, c, d) =>
    `<span class="math-matrix"><span>${a}</span><span>${b}</span><span>${c}</span><span>${d}</span></span>`;

  const math = (expr) => `<span class="math-expr">${expr}</span>`;

  const solBox = ({ summary, formulaTitle = 'Rumus & Konsep Dasar', formula, steps = [], table = '', diagram = '', note = '' }) => {
    const parts = [`<div class="solution-box">`];
    if (summary) parts.push(`<p class="solution-summary">${summary}</p>`);
    if (formula) {
      parts.push(
        `<div class="solution-formula"><span class="solution-label">${formulaTitle}</span><div class="solution-formula-line">${formula}</div></div>`
      );
    }
    if (steps.length > 0) {
      parts.push(
        `<ol class="solution-steps">${steps
          .map(
            (st, idx) =>
              `<li class="solution-step"><span class="step-num">${idx + 1}</span><div class="step-body">${st}</div></li>`
          )
          .join('')}</ol>`
      );
    }
    if (table) parts.push(`<div class="solution-table-wrap">${table}</div>`);
    if (diagram) parts.push(`<div class="solution-diagram">${diagram}</div>`);
    if (note) parts.push(`<div class="solution-note">${note}</div>`);
    parts.push(`</div>`);
    return parts.join('');
  };

  window.PSAS_DATASETS.mtk = {
    id: 'mtk',
    title: 'Matematika — Kelas XI',
    subtitle: 'PSAS Gasal 2026/2027',
    sourceLabel:
      'Sumber: 11/MTK11/PSAS GASAL 2026_2027 MATEMATIKA KELAS XI.pdf, Screenshot Soal PGK & Matriks B/S, serta XI/jawaban-matematika-xi.txt',
    keyNote:
      'Seluruh 15 butir soal bersumber langsung dari PDF dan gambar naskah PSAS Matematika Kelas XI. Pilihan yang sempat tertandai pada PDF/screenshot asli sudah dikoreksi dan diverifikasi 100% beserta rumus, langkah penyelesaian, tabel, dan diagram visual.',
    defaultMinutes: 75,
    instructions: [
      'Nomor 1–10 (Pilihan Ganda): Pilih satu jawaban yang paling tepat.',
      'Nomor 11–13 (PG Kompleks / MCMA): Pilih tepat tiga pernyataan yang benar.',
      'Nomor 14–15 (Matriks Benar / Salah): Tentukan Benar atau Salah pada setiap baris pernyataan.'
    ],
    questions: [
      {
        id: 'mtk11-1',
        number: 1,
        type: 'pg',
        genre: 'Matematika Keuangan',
        topic: 'Bunga Tunggal',
        prompt:
          'Laras menabung Rp5.000.000,00 di Koperasi Sejahtera dengan bunga tunggal 6% per tahun. Besar bunga yang diperoleh Laras setelah 9 bulan adalah ....',
        image: {
          src: 'assets/mtk/q1-koperasi-sejahtera.png',
          alt: 'Ilustrasi Laras menabung di Koperasi Sejahtera',
          caption: 'Ilustrasi Soal No. 1 — Koperasi Sejahtera'
        },
        options: [
          { key: 'A', text: 'Rp150.000,00' },
          { key: 'B', text: 'Rp225.000,00' },
          { key: 'C', text: 'Rp270.000,00' },
          { key: 'D', text: 'Rp300.000,00' },
          { key: 'E', text: 'Rp450.000,00' }
        ],
        answer: 'B',
        explanation:
          'Diketahui M₀ = Rp5.000.000,00; i = 6%/tahun; n = 9 bulan = 9/12 = 3/4 tahun. Rumus bunga tunggal: B = M₀ × i × (n/12) = 5.000.000 × (6/100) × (9/12) = 300.000 × 3/4 = Rp225.000,00. Jawaban: B.',
        explanationHtml: solBox({
          summary: 'Kunci: <strong>B. Rp225.000,00</strong> (Catatan: opsi Rp450.000,00 yang terpilih pada PDF asli keliru).',
          formula: `${math('B = M<sub>0</sub> × i × ' + frac('n', '12'))} &nbsp;|&nbsp; dengan ${math('M<sub>0</sub> = Rp5.000.000,00')}, ${math('i = 6%')}/tahun, ${math('n = 9')} bulan`,
          steps: [
            `Ubah satuan waktu dari bulan ke tahun: ${math('t = ' + frac('9', '12') + ' = ' + frac('3', '4'))} tahun.`,
            `Hitung bunga selama 1 tahun penuh: ${math('B<sub>1 thn</sub> = 5.000.000 × ' + frac('6', '100') + ' = Rp300.000,00')}.`,
            `Kalikan dengan proporsi waktu 9 bulan: ${math('B = 300.000 × ' + frac('3', '4') + ' = <strong>Rp225.000,00</strong>')}.`
          ],
          diagram: `<svg viewBox="0 0 600 132" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagram alur bunga tunggal 9 bulan">
            <rect x="12" y="24" width="166" height="72" rx="10" fill="#FBFBFA" stroke="#D4D3CE"/>
            <text x="95" y="49" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" fill="#686764">MODAL AWAL (M₀)</text>
            <text x="95" y="75" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="15" font-weight="700" fill="#1A1A1A">Rp5.000.000</text>
            <line x1="178" y1="60" x2="246" y2="60" stroke="#1F6C9F" stroke-width="2"/>
            <polygon points="246,55 256,60 246,65" fill="#1F6C9F"/>
            <text x="214" y="48" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" fill="#1F6C9F">× 6%/thn</text>
            <rect x="256" y="24" width="144" height="72" rx="10" fill="#E1F3FE" stroke="#BFE0F5"/>
            <text x="328" y="49" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" fill="#1F6C9F">BUNGA 1 TAHUN</text>
            <text x="328" y="75" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="15" font-weight="700" fill="#1F6C9F">Rp300.000</text>
            <line x1="400" y1="60" x2="454" y2="60" stroke="#346538" stroke-width="2"/>
            <polygon points="454,55 464,60 454,65" fill="#346538"/>
            <text x="428" y="48" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" fill="#346538">× 9/12</text>
            <rect x="464" y="20" width="124" height="80" rx="10" fill="#EDF3EC" stroke="#C8DEC5" stroke-width="1.5"/>
            <text x="526" y="47" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" fill="#346538">BUNGA 9 BLN</text>
            <text x="526" y="75" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="16" font-weight="700" fill="#346538">Rp225.000</text>
            <text x="300" y="122" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" fill="#686764">Total tabungan akhir setelah 9 bulan = Rp5.000.000 + Rp225.000 = Rp5.225.000,00</text>
          </svg>`
        })
      },
      {
        id: 'mtk11-2',
        number: 2,
        type: 'pg',
        genre: 'Matematika Keuangan',
        topic: 'Bunga Tunggal (Suku Bunga)',
        prompt:
          'Pak Amir meminjam uang di Bank Makmur sebesar Rp8.000.000,00 dengan bunga tunggal. Setelah 2 tahun 6 bulan, ia harus mengembalikan seluruh pinjaman sebesar Rp9.400.000,00. Suku bunga tunggal per tahun yang dikenakan adalah ....',
        image: {
          src: 'assets/mtk/q2-bank-makmur.png',
          alt: 'Ilustrasi Pak Amir meminjam uang di Bank Makmur',
          caption: 'Ilustrasi Soal No. 2 — Bank Makmur'
        },
        options: [
          { key: 'A', text: '5%' },
          { key: 'B', text: '6%' },
          { key: 'C', text: '7%' },
          { key: 'D', text: '8%' },
          { key: 'E', text: '9%' }
        ],
        answer: 'C',
        explanation:
          'Total bunga B = Rp9.400.000 - Rp8.000.000 = Rp1.400.000,00. Waktu t = 2 tahun 6 bulan = 2,5 tahun. Dari B = M₀ × i × t diperoleh 1.400.000 = 8.000.000 × i × 2,5 = 20.000.000 × i, sehingga i = 1.400.000 / 20.000.000 = 0,07 = 7%. Jawaban: C.',
        explanationHtml: solBox({
          summary: 'Kunci: <strong>C. 7%</strong> (Catatan: opsi 9% yang terpilih pada PDF asli keliru).',
          formula: `${math('B = M<sub>t</sub> − M<sub>0</sub>')} &nbsp;dan&nbsp; ${math('i = ' + frac('B', 'M<sub>0</sub> × t') + ' × 100%')}`,
          steps: [
            `Hitung besar bunga total selama masa pinjaman: ${math('B = 9.400.000 − 8.000.000 = Rp1.400.000,00')}.`,
            `Konversi lama pinjaman ke satuan tahun: ${math('t = 2 + ' + frac('6', '12') + ' = 2,5')} tahun.`,
            `Substitusi ke persamaan bunga tunggal: ${math('1.400.000 = 8.000.000 × i × 2,5 ⇒ 1.400.000 = 20.000.000 × i')}.`,
            `Selesaikan suku bunga: ${math('i = ' + frac('1.400.000', '20.000.000') + ' = ' + frac('7', '100') + ' = <strong>7%</strong>')} per tahun.`
          ],
          diagram: `<svg viewBox="0 0 600 144" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagram perhitungan suku bunga tunggal Bank Makmur">
            <rect x="16" y="18" width="150" height="62" rx="9" fill="#FBFBFA" stroke="#D4D3CE"/>
            <text x="91" y="41" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10.5" fill="#686764">PINJAMAN (M₀)</text>
            <text x="91" y="64" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="14.5" font-weight="700" fill="#1A1A1A">Rp8.000.000</text>
            <line x1="166" y1="49" x2="246" y2="49" stroke="#1A1A1A" stroke-width="1.8"/>
            <polygon points="246,44 256,49 246,54" fill="#1A1A1A"/>
            <text x="208" y="38" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" fill="#686764">t = 2,5 tahun</text>
            <rect x="256" y="18" width="166" height="62" rx="9" fill="#FBF3DB" stroke="#EAD8A4"/>
            <text x="339" y="41" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10.5" fill="#956400">PENGEMBALIAN (Mₜ)</text>
            <text x="339" y="64" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="14.5" font-weight="700" fill="#956400">Rp9.400.000</text>
            <line x1="422" y1="49" x2="458" y2="49" stroke="#346538" stroke-width="2"/>
            <polygon points="458,44 468,49 458,54" fill="#346538"/>
            <rect x="468" y="14" width="118" height="70" rx="9" fill="#EDF3EC" stroke="#C8DEC5" stroke-width="1.5"/>
            <text x="527" y="40" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10.5" fill="#346538">SUKU BUNGA (i)</text>
            <text x="527" y="66" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="18" font-weight="700" fill="#346538">7% / thn</text>
            <rect x="16" y="96" width="570" height="34" rx="7" fill="#F1F0EC"/>
            <text x="301" y="117" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" fill="#2F3437">B = Rp1.400.000  •  Bunga/thn = Rp560.000  •  560.000 ÷ 8.000.000 = 7%</text>
          </svg>`
        })
      },
      {
        id: 'mtk11-3',
        number: 3,
        type: 'pg',
        genre: 'Matematika Keuangan',
        topic: 'Bunga Majemuk',
        prompt:
          'Rina ingin mempersiapkan modal untuk membuka usaha percetakan setelah lulus SMK. Ia menyimpan uang sebesar Rp10.000.000,00 di Bank dengan bunga majemuk 10% per tahun. Jika bunga dihitung setiap akhir tahun dan uang tidak diambil selama 3 tahun, jumlah tabungan Rina setelah 3 tahun adalah ....',
        image: {
          src: 'assets/mtk/q3-bunga-majemuk.png',
          alt: 'Ilustrasi Rina menabung dengan bunga majemuk 10% selama 3 tahun',
          caption: 'Ilustrasi Soal No. 3 — Bunga Majemuk'
        },
        options: [
          { key: 'A', text: 'Rp13.000.000,00' },
          { key: 'B', text: 'Rp13.100.000,00' },
          { key: 'C', text: 'Rp13.300.000,00' },
          { key: 'D', text: 'Rp13.310.000,00' },
          { key: 'E', text: 'Rp14.641.000,00' }
        ],
        answer: 'D',
        explanation:
          'Bunga majemuk: Mₙ = M₀(1 + i)ⁿ. Dengan M₀ = 10.000.000, i = 10% = 0,1, n = 3: M₃ = 10.000.000 × (1,1)³ = 10.000.000 × 1,331 = Rp13.310.000,00. Jawaban: D.',
        explanationHtml: solBox({
          summary: 'Kunci: <strong>D. Rp13.310.000,00</strong> (Catatan: Rp13.300.000,00 pada PDF asli keliru).',
          formula: `${math('M<sub>n</sub> = M<sub>0</sub>(1 + i)<sup>n</sup>')} &nbsp;|&nbsp; ${math('M<sub>0</sub> = Rp10.000.000')}, ${math('i = 0,1')}, ${math('n = 3')}`,
          steps: [
            `Substitusi ke rumus modal akhir: ${math('M<sub>3</sub> = 10.000.000 × (1 + 0,1)<sup>3</sup> = 10.000.000 × (1,1)<sup>3</sup>')}.`,
            `Hitung pangkat faktor bunga: ${math('1,1<sup>3</sup> = 1,1 × 1,1 × 1,1 = 1,21 × 1,1 = 1,331')}.`,
            `Kalikan dengan modal awal: ${math('M<sub>3</sub> = 10.000.000 × 1,331 = <strong>Rp13.310.000,00</strong>')}.`
          ],
          table: `<table class="solution-table">
            <thead><tr><th>Akhir Tahun</th><th class="num">Saldo Awal Periode</th><th class="num">Bunga (10%)</th><th class="num">Saldo Akhir</th></tr></thead>
            <tbody>
              <tr><td>Tahun ke-1</td><td class="num">Rp10.000.000</td><td class="num">Rp1.000.000</td><td class="num">Rp11.000.000</td></tr>
              <tr><td>Tahun ke-2</td><td class="num">Rp11.000.000</td><td class="num">Rp1.100.000</td><td class="num">Rp12.100.000</td></tr>
              <tr class="hl-row"><td>Tahun ke-3</td><td class="num">Rp12.100.000</td><td class="num">Rp1.210.000</td><td class="num">Rp13.310.000</td></tr>
            </tbody>
          </table>`,
          diagram: `<svg viewBox="0 0 600 135" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Pertumbuhan eksponensial bunga majemuk 3 tahun">
            <rect x="10" y="28" width="112" height="62" rx="8" fill="#FBFBFA" stroke="#D4D3CE"/>
            <text x="66" y="50" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10.5" fill="#686764">AWAL (n=0)</text>
            <text x="66" y="72" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="700" fill="#1A1A1A">Rp10,00 jt</text>
            <line x1="122" y1="59" x2="156" y2="59" stroke="#1F6C9F" stroke-width="1.8"/>
            <polygon points="156,55 164,59 156,63" fill="#1F6C9F"/>
            <text x="142" y="48" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#1F6C9F">+1 jt</text>
            <rect x="164" y="28" width="112" height="62" rx="8" fill="#FBFBFA" stroke="#D4D3CE"/>
            <text x="220" y="50" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10.5" fill="#686764">TAHUN 1</text>
            <text x="220" y="72" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="700" fill="#1A1A1A">Rp11,00 jt</text>
            <line x1="276" y1="59" x2="310" y2="59" stroke="#1F6C9F" stroke-width="1.8"/>
            <polygon points="310,55 318,59 310,63" fill="#1F6C9F"/>
            <text x="296" y="48" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#1F6C9F">+1,1 jt</text>
            <rect x="318" y="28" width="112" height="62" rx="8" fill="#FBFBFA" stroke="#D4D3CE"/>
            <text x="374" y="50" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10.5" fill="#686764">TAHUN 2</text>
            <text x="374" y="72" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="700" fill="#1A1A1A">Rp12,10 jt</text>
            <line x1="430" y1="59" x2="464" y2="59" stroke="#346538" stroke-width="2"/>
            <polygon points="464,55 472,59 464,63" fill="#346538"/>
            <text x="450" y="48" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#346538">+1,21 jt</text>
            <rect x="472" y="22" width="118" height="74" rx="9" fill="#EDF3EC" stroke="#C8DEC5" stroke-width="1.5"/>
            <text x="531" y="48" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10.5" fill="#346538">TAHUN 3</text>
            <text x="531" y="73" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="13.5" font-weight="700" fill="#346538">Rp13.310.000</text>
            <text x="300" y="122" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" fill="#686764">Setiap tahun bunga ikut berbunga (×1,1 per periode). Jika bunga tunggal hanya Rp13.000.000.</text>
          </svg>`
        })
      },
      {
        id: 'mtk11-4',
        number: 4,
        type: 'pg',
        genre: 'Matematika Keuangan',
        topic: 'Anuitas',
        prompt:
          'Suatu pinjaman sebesar Rp5.000.000,00 dilunasi dengan sistem anuitas tahunan sebesar Rp1.500.000,00 dengan suku bunga 10% per tahun. Besar angsuran pada akhir tahun kedua adalah ....',
        options: [
          { key: 'A', text: 'Rp400.000,00' },
          { key: 'B', text: 'Rp1.000.000,00' },
          { key: 'C', text: 'Rp1.050.000,00' },
          { key: 'D', text: 'Rp1.085.000,00' },
          { key: 'E', text: 'Rp1.100.000,00' }
        ],
        answer: 'E',
        explanation:
          'Tahun 1: b₁ = 10% × 5.000.000 = Rp500.000,00; a₁ = A − b₁ = 1.500.000 − 500.000 = Rp1.000.000,00; sisa pinjaman S₁ = 5.000.000 − 1.000.000 = Rp4.000.000,00. Tahun 2: b₂ = 10% × 4.000.000 = Rp400.000,00; a₂ = 1.500.000 − 400.000 = Rp1.100.000,00 (atau a₂ = a₁(1 + i)¹ = 1.000.000 × 1,1 = Rp1.100.000,00). Jawaban: E.',
        explanationHtml: solBox({
          summary: 'Kunci: <strong>E. Rp1.100.000,00</strong>',
          formula: `${math('A = a<sub>n</sub> + b<sub>n</sub>')}, &nbsp;${math('b<sub>n</sub> = i × S<sub>n−1</sub>')}, &nbsp;serta rumus cepat &nbsp;${math('a<sub>n</sub> = a<sub>1</sub>(1 + i)<sup>n−1</sup>')}`,
          steps: [
            `<strong>Tahun ke-1:</strong> Hitung bunga pertama ${math('b<sub>1</sub> = 10% × 5.000.000 = Rp500.000,00')}.`,
            `Hitung angsuran pertama: ${math('a<sub>1</sub> = A − b<sub>1</sub> = 1.500.000 − 500.000 = Rp1.000.000,00')}.`,
            `Hitung sisa pinjaman setelah tahun ke-1: ${math('S<sub>1</sub> = 5.000.000 − 1.000.000 = Rp4.000.000,00')}.`,
            `<strong>Tahun ke-2:</strong> Bunga kedua ${math('b<sub>2</sub> = 10% × 4.000.000 = Rp400.000,00')}, sehingga angsuran kedua ${math('a<sub>2</sub> = 1.500.000 − 400.000 = <strong>Rp1.100.000,00</strong>')}.`
          ],
          table: `<table class="solution-table">
            <thead><tr><th>Tahun</th><th class="num">Sisa Awal</th><th class="num">Anuitas (A)</th><th class="num">Bunga (10%)</th><th class="num">Angsuran (aₙ)</th><th class="num">Sisa Akhir</th></tr></thead>
            <tbody>
              <tr><td>Tahun 1</td><td class="num">Rp5.000.000</td><td class="num">Rp1.500.000</td><td class="num">Rp500.000</td><td class="num">Rp1.000.000</td><td class="num">Rp4.000.000</td></tr>
              <tr class="hl-row"><td>Tahun 2</td><td class="num">Rp4.000.000</td><td class="num">Rp1.500.000</td><td class="num">Rp400.000</td><td class="num">Rp1.100.000</td><td class="num">Rp2.900.000</td></tr>
            </tbody>
          </table>`,
          diagram: `<svg viewBox="0 0 600 132" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Komposisi anuitas tahun 1 dan tahun 2">
            <text x="16" y="34" font-family="JetBrains Mono, monospace" font-size="11.5" font-weight="600" fill="#1A1A1A">TAHUN 1 (A = 1,5 jt)</text>
            <rect x="190" y="18" width="130" height="26" rx="4" fill="#FBF3DB" stroke="#EAD8A4"/>
            <text x="255" y="35" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="600" fill="#956400">Bunga b₁: 500 rb</text>
            <rect x="324" y="18" width="260" height="26" rx="4" fill="#E1F3FE" stroke="#BFE0F5"/>
            <text x="454" y="35" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="600" fill="#1F6C9F">Angsuran a₁: 1.000 rb</text>
            <text x="16" y="82" font-family="JetBrains Mono, monospace" font-size="11.5" font-weight="600" fill="#1A1A1A">TAHUN 2 (A = 1,5 jt)</text>
            <rect x="190" y="66" width="104" height="26" rx="4" fill="#FBF3DB" stroke="#EAD8A4"/>
            <text x="242" y="83" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="600" fill="#956400">b₂: 400 rb</text>
            <rect x="298" y="66" width="286" height="26" rx="4" fill="#EDF3EC" stroke="#C8DEC5" stroke-width="1.5"/>
            <text x="441" y="83" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="700" fill="#346538">Angsuran a₂: Rp1.100.000</text>
            <text x="300" y="118" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" fill="#686764">Rumus cepat: a₂ = a₁(1 + i)¹ = 1.000.000 × 1,1 = Rp1.100.000,00</text>
          </svg>`
        })
      },
      {
        id: 'mtk11-5',
        number: 5,
        type: 'pg',
        genre: 'Aljabar Linear',
        topic: 'Operasi Matriks (2A − B)',
        prompt:
          'Hasna bekerja sebagai staf administrasi di Percetakan Terampil. Setiap hari, percetakan tersebut memproduksi dua jenis produk, yaitu brosur dan poster menggunakan dua mesin cetak.\nDalam satu kali proses produksi, data biaya produksi kedua mesin dinyatakan dalam matriks A = [[2, 1], [3, 4]]. Sementara itu, matriks penyesuaian biaya produksi dinyatakan sebagai B = [[1, 0], [-2, 5]]. Karena mesin A digunakan sebanyak dua kali proses produksi, Hasna ingin menghitung selisih total biaya produksi dari mesin B. Jika data dinyatakan dalam operasi matriks 2A - B, maka hasilnya adalah ....',
        promptHtml: `<p>Hasna bekerja sebagai staf administrasi di Percetakan Terampil. Setiap hari, percetakan tersebut memproduksi dua jenis produk, yaitu brosur dan poster menggunakan dua mesin cetak.</p><p>Dalam satu kali proses produksi, data biaya produksi kedua mesin dinyatakan dalam matriks berikut:</p><p>${math('A = ' + mat(2, 1, 3, 4))}</p><p>Sementara itu, matriks penyesuaian biaya produksi dinyatakan sebagai</p><p>${math('B = ' + mat(1, 0, '−2', 5))}</p><p>Karena mesin A digunakan sebanyak dua kali proses produksi, Hasna ingin menghitung selisih total biaya produksi dari mesin B. Jika data dinyatakan dalam operasi matriks ${math('2A − B')}, maka hasilnya adalah ....</p>`,
        image: {
          src: 'assets/mtk/q5-percetakan-terampil.png',
          alt: 'Ilustrasi proses produksi Percetakan Terampil (Mesin Cetak Brosur & Poster)',
          caption: 'Ilustrasi Soal No. 5 — Percetakan Terampil'
        },
        options: [
          { key: 'A', text: 'Opsi 1: [[5, 2], [4, 13]]', html: `<strong>Opsi 1:</strong> &nbsp;${mat(5, 2, 4, 13)}` },
          { key: 'B', text: 'Opsi 2: [[3, 2], [4, 3]]', html: `<strong>Opsi 2:</strong> &nbsp;${mat(3, 2, 4, 3)}` },
          { key: 'C', text: 'Opsi 3: [[3, 2], [8, 3]]', html: `<strong>Opsi 3:</strong> &nbsp;${mat(3, 2, 8, 3)}` },
          { key: 'D', text: 'Opsi 4: [[3, -2], [8, 3]]', html: `<strong>Opsi 4:</strong> &nbsp;${mat(3, '−2', 8, 3)}` },
          { key: 'E', text: 'Opsi 5: [[5, 2], [8, 13]]', html: `<strong>Opsi 5:</strong> &nbsp;${mat(5, 2, 8, 13)}` }
        ],
        answer: 'C',
        explanation:
          'Langkah 1: 2A = 2 × [[2, 1], [3, 4]] = [[4, 2], [6, 8]]. Langkah 2: 2A − B = [[4, 2], [6, 8]] − [[1, 0], [-2, 5]] = [[4-1, 2-0], [6-(-2), 8-5]] = [[3, 2], [8, 3]]. Perhatikan baris 2 kolom 1: 6 − (−2) = 6 + 2 = 8. Jawaban: C (Opsi 3).',
        explanationHtml: solBox({
          summary: `Kunci: <strong>C (Opsi 3)</strong> yaitu ${mat(3, 2, 8, 3)} (Catatan: Opsi 5 yang terpilih pada PDF asli keliru karena menjumlahkan ${math('2A + B')}).`,
          formula: `Perkalian skalar ${math('kA')} mengalikan tiap elemen dengan ${math('k')}, lalu pengurangan ${math('2A − B')} mengurangkan elemen-elemen yang seletak.`,
          steps: [
            `Hitung perkalian skalar ${math('2A')}: ${math('2' + mat(2, 1, 3, 4) + ' = ' + mat('2×2', '2×1', '2×3', '2×4') + ' = ' + mat(4, 2, 6, 8))}.`,
            `Kurangkan dengan matriks ${math('B')}: ${math(mat(4, 2, 6, 8) + ' − ' + mat(1, 0, '−2', 5) + ' = ' + mat('4 − 1', '2 − 0', '6 − (−2)', '8 − 5'))}.`,
            `Hasil tiap elemen: baris 1 → ${math('3, 2')}; baris 2 → ${math('6 + 2 = 8, 3')}, sehingga hasilnya ${math('<strong>' + mat(3, 2, 8, 3) + '</strong>')}.`
          ],
          diagram: `<svg viewBox="0 0 600 138" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Visualisasi operasi matriks 2A minus B">
            <rect x="14" y="18" width="128" height="82" rx="8" fill="#FBFBFA" stroke="#D4D3CE"/>
            <text x="78" y="37" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" fill="#686764">2A</text>
            <text x="56" y="64" text-anchor="middle" font-family="Newsreader, serif" font-size="17" fill="#1A1A1A">4</text>
            <text x="100" y="64" text-anchor="middle" font-family="Newsreader, serif" font-size="17" fill="#1A1A1A">2</text>
            <text x="56" y="88" text-anchor="middle" font-family="Newsreader, serif" font-size="17" font-weight="700" fill="#1F6C9F">6</text>
            <text x="100" y="88" text-anchor="middle" font-family="Newsreader, serif" font-size="17" fill="#1A1A1A">8</text>
            <text x="166" y="68" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="22" font-weight="700" fill="#1A1A1A">−</text>
            <rect x="190" y="18" width="128" height="82" rx="8" fill="#FBFBFA" stroke="#D4D3CE"/>
            <text x="254" y="37" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" fill="#686764">B</text>
            <text x="232" y="64" text-anchor="middle" font-family="Newsreader, serif" font-size="17" fill="#1A1A1A">1</text>
            <text x="276" y="64" text-anchor="middle" font-family="Newsreader, serif" font-size="17" fill="#1A1A1A">0</text>
            <text x="232" y="88" text-anchor="middle" font-family="Newsreader, serif" font-size="17" font-weight="700" fill="#9F2F2D">−2</text>
            <text x="276" y="88" text-anchor="middle" font-family="Newsreader, serif" font-size="17" fill="#1A1A1A">5</text>
            <text x="342" y="68" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="22" font-weight="700" fill="#1A1A1A">=</text>
            <rect x="366" y="18" width="218" height="82" rx="8" fill="#EDF3EC" stroke="#C8DEC5" stroke-width="1.5"/>
            <text x="475" y="37" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" fill="#346538">HASIL (OPSI 3)</text>
            <text x="424" y="64" text-anchor="middle" font-family="Newsreader, serif" font-size="15.5" fill="#346538">4−1 = 3</text>
            <text x="524" y="64" text-anchor="middle" font-family="Newsreader, serif" font-size="15.5" fill="#346538">2−0 = 2</text>
            <text x="424" y="88" text-anchor="middle" font-family="Newsreader, serif" font-size="15.5" font-weight="700" fill="#346538">6−(−2) = 8</text>
            <text x="524" y="88" text-anchor="middle" font-family="Newsreader, serif" font-size="15.5" fill="#346538">8−5 = 3</text>
            <text x="300" y="124" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" fill="#9F2F2D">Jebakan umum: 6 − (−2) = 6 + 2 = 8 (bukan 6 − 2 = 4)</text>
          </svg>`
        })
      },
      {
        id: 'mtk11-6',
        number: 6,
        type: 'pg',
        genre: 'Aljabar Linear',
        topic: 'Determinan Matriks 2×2',
        prompt: 'Diketahui matriks A = [[2, x], [3, 4]]. Jika determinan matriks A adalah -1, maka nilai x adalah ....',
        promptHtml: `<p>Diketahui matriks ${math('A = ' + mat(2, '<var>x</var>', 3, 4))}. Jika determinan matriks ${math('A')} adalah ${math('−1')}, maka nilai ${math('<var>x</var>')} adalah ....</p>`,
        options: [
          { key: 'A', text: '-3' },
          { key: 'B', text: '-1' },
          { key: 'C', text: '1' },
          { key: 'D', text: '3' },
          { key: 'E', text: '5' }
        ],
        answer: 'D',
        explanation:
          'det(A) = (2)(4) − (x)(3) = 8 − 3x. Karena det(A) = −1, maka 8 − 3x = −1 ⇒ −3x = −9 ⇒ x = 3. Jawaban: D.',
        explanationHtml: solBox({
          summary: 'Kunci: <strong>D. 3</strong> (Catatan: opsi −1 pada PDF asli keliru).',
          formula: `Untuk ${math('A = ' + mat('<var>a</var>', '<var>b</var>', '<var>c</var>', '<var>d</var>'))}, berlaku ${math('det(A) = ad − bc')}`,
          steps: [
            `Terapkan rumus determinan pada ${math('A = ' + mat(2, '<var>x</var>', 3, 4))}: ${math('det(A) = (2)(4) − (x)(3) = 8 − 3x')}.`,
            `Diketahui ${math('det(A) = −1')}, sehingga: ${math('8 − 3x = −1')}.`,
            `Pindahkan konstanta: ${math('−3x = −1 − 8 ⇒ −3x = −9 ⇒ x = ' + frac('−9', '−3') + ' = <strong>3</strong>')}.`
          ],
          diagram: `<svg viewBox="0 0 600 154" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagram perkalian silang determinan matriks 2x2">
            <rect x="24" y="18" width="160" height="104" rx="10" fill="#FBFBFA" stroke="#D4D3CE"/>
            <line x1="60" y1="45" x2="148" y2="95" stroke="#346538" stroke-width="2.5" stroke-dasharray="4 3"/>
            <line x1="148" y1="45" x2="60" y2="95" stroke="#9F2F2D" stroke-width="2.5" stroke-dasharray="4 3"/>
            <circle cx="60" cy="45" r="15" fill="#EDF3EC" stroke="#346538"/>
            <circle cx="148" cy="95" r="15" fill="#EDF3EC" stroke="#346538"/>
            <circle cx="148" cy="45" r="15" fill="#FDEBEC" stroke="#9F2F2D"/>
            <circle cx="60" cy="95" r="15" fill="#FDEBEC" stroke="#9F2F2D"/>
            <text x="60" y="50" text-anchor="middle" font-family="Newsreader, serif" font-size="16" font-weight="700" fill="#346538">2</text>
            <text x="148" y="100" text-anchor="middle" font-family="Newsreader, serif" font-size="16" font-weight="700" fill="#346538">4</text>
            <text x="148" y="50" text-anchor="middle" font-family="Newsreader, serif" font-size="16" font-style="italic" font-weight="700" fill="#9F2F2D">x</text>
            <text x="60" y="100" text-anchor="middle" font-family="Newsreader, serif" font-size="16" font-weight="700" fill="#9F2F2D">3</text>
            <rect x="212" y="18" width="364" height="104" rx="10" fill="#FFFFFF" stroke="#EAEAEA"/>
            <text x="230" y="45" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="600" fill="#346538">Diagonal Utama (+):  2 × 4 = 8</text>
            <text x="230" y="72" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="600" fill="#9F2F2D">Diagonal Sekunder (−):  x × 3 = 3x</text>
            <text x="230" y="102" font-family="JetBrains Mono, monospace" font-size="13.5" font-weight="700" fill="#1A1A1A">det(A) = 8 − 3x = −1  ⇒  x = 3</text>
            <text x="300" y="142" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" fill="#686764">Uji balik: (2)(4) − (3)(3) = 8 − 9 = −1 (Cocok)</text>
          </svg>`
        })
      },
      {
        id: 'mtk11-7',
        number: 7,
        type: 'pg',
        genre: 'Fungsi',
        topic: 'Komposisi Fungsi (f o g)(x)',
        prompt: 'Diketahui f(x) = 2x + 3 dan g(x) = x² - 1. Rumus fungsi (f o g)(x) adalah ....',
        promptHtml: `<p>Diketahui ${math('f(x) = 2x + 3')} dan ${math('g(x) = x<sup>2</sup> − 1')}. Rumus fungsi ${math('(f ∘ g)(x)')} adalah ....</p>`,
        options: [
          { key: 'A', text: '2x² + 1', html: math('2x<sup>2</sup> + 1') },
          { key: 'B', text: '2x² + 5', html: math('2x<sup>2</sup> + 5') },
          { key: 'C', text: '4x² + 12x + 8', html: math('4x<sup>2</sup> + 12x + 8') },
          { key: 'D', text: '2x² - 1', html: math('2x<sup>2</sup> − 1') },
          { key: 'E', text: '2x² + 3', html: math('2x<sup>2</sup> + 3') }
        ],
        answer: 'A',
        explanation:
          '(f o g)(x) = f(g(x)) = 2(g(x)) + 3 = 2(x² − 1) + 3 = 2x² − 2 + 3 = 2x² + 1. Jawaban: A.',
        explanationHtml: solBox({
          summary: `Kunci: <strong>A. ${math('2x<sup>2</sup> + 1')}</strong> (Catatan: opsi E pada PDF asli keliru).`,
          formula: `${math('(f ∘ g)(x) = f(g(x))')} — fungsi kanan (${math('g')}) disubstitusikan ke variabel ${math('x')} pada fungsi kiri (${math('f')}).`,
          steps: [
            `Tuliskan definisi komposisi: ${math('(f ∘ g)(x) = f(g(x)) = f(x<sup>2</sup> − 1)')}.`,
            `Ganti ${math('x')} pada ${math('f(x) = 2x + 3')} dengan ${math('(x<sup>2</sup> − 1)')}: ${math('2(x<sup>2</sup> − 1) + 3')}.`,
            `Jabarkan dan sederhanakan: ${math('2x<sup>2</sup> − 2 + 3 = <strong>2x<sup>2</sup> + 1</strong>')}.`
          ],
          diagram: `<svg viewBox="0 0 600 124" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagram mesin fungsi komposisi f o g">
            <rect x="14" y="28" width="84" height="54" rx="8" fill="#FBFBFA" stroke="#D4D3CE"/>
            <text x="56" y="49" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" fill="#686764">INPUT</text>
            <text x="56" y="69" text-anchor="middle" font-family="Newsreader, serif" font-size="17" font-style="italic" font-weight="700" fill="#1A1A1A">x</text>
            <line x1="98" y1="55" x2="132" y2="55" stroke="#1F6C9F" stroke-width="2"/>
            <polygon points="132,50 140,55 132,60" fill="#1F6C9F"/>
            <rect x="140" y="22" width="136" height="66" rx="9" fill="#E1F3FE" stroke="#BFE0F5"/>
            <text x="208" y="45" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="600" fill="#1F6C9F">FUNGSI g(x)</text>
            <text x="208" y="69" text-anchor="middle" font-family="Newsreader, serif" font-size="16" font-weight="700" fill="#1F6C9F">x² − 1</text>
            <line x1="276" y1="55" x2="310" y2="55" stroke="#1F6C9F" stroke-width="2"/>
            <polygon points="310,50 318,55 310,60" fill="#1F6C9F"/>
            <rect x="318" y="22" width="136" height="66" rx="9" fill="#FBF3DB" stroke="#EAD8A4"/>
            <text x="386" y="45" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="600" fill="#956400">FUNGSI f(u)</text>
            <text x="386" y="69" text-anchor="middle" font-family="Newsreader, serif" font-size="15" font-weight="700" fill="#956400">2(x² − 1) + 3</text>
            <line x1="454" y1="55" x2="486" y2="55" stroke="#346538" stroke-width="2"/>
            <polygon points="486,50 494,55 486,60" fill="#346538"/>
            <rect x="494" y="22" width="94" height="66" rx="9" fill="#EDF3EC" stroke="#C8DEC5" stroke-width="1.5"/>
            <text x="541" y="45" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" fill="#346538">HASIL</text>
            <text x="541" y="69" text-anchor="middle" font-family="Newsreader, serif" font-size="16" font-weight="700" fill="#346538">2x² + 1</text>
            <text x="300" y="112" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" fill="#686764">Catatan: opsi C (4x² + 12x + 8) adalah hasil (g o f)(x), jangan terbalik urutan.</text>
          </svg>`
        })
      },
      {
        id: 'mtk11-8',
        number: 8,
        type: 'pg',
        genre: 'Fungsi',
        topic: 'Komposisi Fungsi (Mencari g(x))',
        prompt: 'Diketahui f(x) = x + 4 dan (g o f)(x) = 3x + 2. Rumus fungsi g(x) adalah ....',
        promptHtml: `<p>Diketahui ${math('f(x) = x + 4')} dan ${math('(g ∘ f)(x) = 3x + 2')}. Rumus fungsi ${math('g(x)')} adalah ....</p>`,
        options: [
          { key: 'A', text: '3x + 10', html: math('3x + 10') },
          { key: 'B', text: '3x - 10', html: math('3x − 10') },
          { key: 'C', text: '3x - 2', html: math('3x − 2') },
          { key: 'D', text: '3x + 14', html: math('3x + 14') },
          { key: 'E', text: 'x - 2', html: math('x − 2') }
        ],
        answer: 'B',
        explanation:
          '(g o f)(x) = g(f(x)) = g(x + 4) = 3x + 2. Misalkan u = x + 4, maka x = u − 4. Jadi g(u) = 3(u − 4) + 2 = 3u − 12 + 2 = 3u − 10, sehingga g(x) = 3x − 10. Jawaban: B.',
        explanationHtml: solBox({
          summary: `Kunci: <strong>B. ${math('3x − 10')}</strong> (Catatan: opsi C pada PDF asli keliru).`,
          formula: `${math('(g ∘ f)(x) = g(f(x)) = 3x + 2')} &nbsp;dengan pemisalan&nbsp; ${math('u = f(x)')}`,
          steps: [
            `Substitusi ${math('f(x) = x + 4')} ke persamaan komposisi: ${math('g(x + 4) = 3x + 2')}.`,
            `Misalkan ${math('u = x + 4')}, sehingga ${math('x = u − 4')}.`,
            `Gantikan ${math('x')} dengan ${math('u − 4')}: ${math('g(u) = 3(u − 4) + 2 = 3u − 12 + 2 = 3u − 10')}.`,
            `Kembalikan variabel ${math('u → x')}: ${math('<strong>g(x) = 3x − 10</strong>')}.`
          ],
          diagram: `<svg viewBox="0 0 600 124" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Skema substitusi balik mencari g(x)">
            <rect x="14" y="22" width="136" height="64" rx="8" fill="#FBFBFA" stroke="#D4D3CE"/>
            <text x="82" y="45" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10.5" fill="#686764">DIKETAHUI</text>
            <text x="82" y="68" text-anchor="middle" font-family="Newsreader, serif" font-size="13.5" font-weight="700" fill="#1A1A1A">g(x + 4) = 3x + 2</text>
            <line x1="150" y1="54" x2="178" y2="54" stroke="#1F6C9F" stroke-width="2"/>
            <polygon points="178,49 186,54 178,59" fill="#1F6C9F"/>
            <rect x="186" y="22" width="130" height="64" rx="8" fill="#E1F3FE" stroke="#BFE0F5"/>
            <text x="251" y="45" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10.5" fill="#1F6C9F">MISAL u = x + 4</text>
            <text x="251" y="68" text-anchor="middle" font-family="Newsreader, serif" font-size="15.5" font-weight="700" fill="#1F6C9F">x = u − 4</text>
            <line x1="316" y1="54" x2="348" y2="54" stroke="#1F6C9F" stroke-width="2"/>
            <polygon points="348,49 356,54 348,59" fill="#1F6C9F"/>
            <rect x="356" y="22" width="124" height="64" rx="8" fill="#FBF3DB" stroke="#EAD8A4"/>
            <text x="418" y="45" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10.5" fill="#956400">SUBSTITUSI</text>
            <text x="418" y="68" text-anchor="middle" font-family="Newsreader, serif" font-size="14.5" font-weight="700" fill="#956400">3(u − 4) + 2</text>
            <line x1="480" y1="54" x2="504" y2="54" stroke="#346538" stroke-width="2"/>
            <polygon points="504,49 512,54 504,59" fill="#346538"/>
            <rect x="512" y="22" width="76" height="64" rx="8" fill="#EDF3EC" stroke="#C8DEC5" stroke-width="1.5"/>
            <text x="550" y="45" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" fill="#346538">g(x)</text>
            <text x="550" y="68" text-anchor="middle" font-family="Newsreader, serif" font-size="15" font-weight="700" fill="#346538">3x−10</text>
            <text x="300" y="112" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" fill="#686764">Uji balik: g(f(x)) = 3(x + 4) − 10 = 3x + 12 − 10 = 3x + 2 (Cocok)</text>
          </svg>`
        })
      },
      {
        id: 'mtk11-9',
        number: 9,
        type: 'pg',
        genre: 'Fungsi',
        topic: 'Invers Fungsi Rasional',
        prompt: 'Diketahui f(x) = (2x + 1)/(x - 3), dengan x ≠ 3. Invers fungsi f, yaitu f⁻¹(x), adalah ....',
        promptHtml: `<p>Diketahui ${math('f(x) = ' + frac('2x + 1', 'x − 3'))}, dengan ${math('x ≠ 3')}. Invers fungsi ${math('f')}, yaitu ${math('f<sup>−1</sup>(x)')}, adalah ....</p>`,
        options: [
          { key: 'A', text: '(3x - 1)/(x - 2), x ≠ 2', html: math(frac('3x − 1', 'x − 2') + ', &nbsp;x ≠ 2') },
          { key: 'B', text: '(3x + 1)/(x + 2), x ≠ -2', html: math(frac('3x + 1', 'x + 2') + ', &nbsp;x ≠ −2') },
          { key: 'C', text: '(x - 3)/(2x + 1), x ≠ -1/2', html: math(frac('x − 3', '2x + 1') + ', &nbsp;x ≠ −' + frac('1', '2')) },
          { key: 'D', text: '(2x - 1)/(x + 3), x ≠ -3', html: math(frac('2x − 1', 'x + 3') + ', &nbsp;x ≠ −3') },
          { key: 'E', text: '(3x + 1)/(x - 2), x ≠ 2', html: math(frac('3x + 1', 'x − 2') + ', &nbsp;x ≠ 2') }
        ],
        answer: 'E',
        explanation:
          'Misalkan y = (2x + 1)/(x − 3) ⇒ y(x − 3) = 2x + 1 ⇒ xy − 3y = 2x + 1 ⇒ xy − 2x = 3y + 1 ⇒ x(y − 2) = 3y + 1 ⇒ x = (3y + 1)/(y − 2). Jadi f⁻¹(x) = (3x + 1)/(x − 2), dengan x ≠ 2. Jawaban: E.',
        explanationHtml: solBox({
          summary: `Kunci: <strong>E. ${math(frac('3x + 1', 'x − 2') + ', x ≠ 2')}</strong> (Catatan: opsi D pada PDF asli keliru).`,
          formula: `Cara aljabar: ubah ${math('y = f(x)')} menjadi ${math('x = ...')} &nbsp;|&nbsp; Rumus cepat: ${math('f(x) = ' + frac('ax + b', 'cx + d') + ' ⇒ f<sup>−1</sup>(x) = ' + frac('−dx + b', 'cx − a'))}`,
          steps: [
            `Misalkan ${math('y = ' + frac('2x + 1', 'x − 3'))}, lalu kalikan silang: ${math('y(x − 3) = 2x + 1 ⇒ xy − 3y = 2x + 1')}.`,
            `Kumpulkan suku bervariabel ${math('x')} di kiri: ${math('xy − 2x = 3y + 1 ⇒ x(y − 2) = 3y + 1')}.`,
            `Bagi kedua ruas dengan ${math('(y − 2)')}: ${math('x = ' + frac('3y + 1', 'y − 2'))}, syarat penyebut ${math('y − 2 ≠ 0 ⇒ y ≠ 2')}.`,
            `Ganti ${math('y → x')}, diperoleh ${math('<strong>f<sup>−1</sup>(x) = ' + frac('3x + 1', 'x − 2') + ', x ≠ 2</strong>')}.`
          ],
          diagram: `<svg viewBox="0 0 600 148" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Rumus cepat tukar dan ubah tanda invers fungsi rasional">
            <rect x="28" y="20" width="210" height="92" rx="10" fill="#FBFBFA" stroke="#D4D3CE"/>
            <text x="133" y="41" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10.5" fill="#686764">FUNGSI AWAL f(x)</text>
            <rect x="83" y="48" width="32" height="24" rx="4" fill="#FBF3DB" stroke="#EAD8A4"/>
            <text x="99" y="65" text-anchor="middle" font-family="Newsreader, serif" font-size="16" font-weight="700" fill="#956400">+2</text>
            <text x="136" y="65" text-anchor="middle" font-family="Newsreader, serif" font-size="16" fill="#1A1A1A">x + 1</text>
            <line x1="78" y1="76" x2="188" y2="76" stroke="#1A1A1A" stroke-width="1.5"/>
            <text x="115" y="96" text-anchor="middle" font-family="Newsreader, serif" font-size="16" fill="#1A1A1A">1x</text>
            <rect x="136" y="80" width="32" height="24" rx="4" fill="#E1F3FE" stroke="#BFE0F5"/>
            <text x="152" y="97" text-anchor="middle" font-family="Newsreader, serif" font-size="16" font-weight="700" fill="#1F6C9F">−3</text>
            <line x1="238" y1="66" x2="344" y2="66" stroke="#346538" stroke-width="2"/>
            <polygon points="344,61 354,66 344,71" fill="#346538"/>
            <text x="294" y="54" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="600" fill="#346538">TUKAR &amp; UBAH</text>
            <text x="294" y="83" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="600" fill="#346538">TANDA (a ↔ −d)</text>
            <rect x="354" y="20" width="218" height="92" rx="10" fill="#EDF3EC" stroke="#C8DEC5" stroke-width="1.5"/>
            <text x="463" y="41" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10.5" fill="#346538">INVERS f⁻¹(x)</text>
            <rect x="392" y="48" width="32" height="24" rx="4" fill="#E1F3FE" stroke="#BFE0F5"/>
            <text x="408" y="65" text-anchor="middle" font-family="Newsreader, serif" font-size="16" font-weight="700" fill="#1F6C9F">+3</text>
            <text x="445" y="65" text-anchor="middle" font-family="Newsreader, serif" font-size="16" fill="#346538">x + 1</text>
            <line x1="386" y1="76" x2="496" y2="76" stroke="#346538" stroke-width="1.5"/>
            <text x="424" y="96" text-anchor="middle" font-family="Newsreader, serif" font-size="16" fill="#346538">1x</text>
            <rect x="444" y="80" width="32" height="24" rx="4" fill="#FBF3DB" stroke="#EAD8A4"/>
            <text x="460" y="97" text-anchor="middle" font-family="Newsreader, serif" font-size="16" font-weight="700" fill="#956400">−2</text>
            <text x="534" y="80" text-anchor="middle" font-family="Newsreader, serif" font-size="14" font-weight="600" fill="#346538">, x ≠ 2</text>
            <text x="300" y="135" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" fill="#686764">Koefisien a = +2 dan d = −3 bertukar posisi sekaligus berbalik tanda menjadi +3 dan −2.</text>
          </svg>`
        })
      },
      {
        id: 'mtk11-10',
        number: 10,
        type: 'pg',
        genre: 'Fungsi',
        topic: 'Nilai Invers Fungsi f⁻¹(3)',
        prompt: 'Diketahui f(x) = (2x - 1)/(x + 4), dengan x ≠ -4. Nilai f⁻¹(3) adalah ....',
        promptHtml: `<p>Diketahui ${math('f(x) = ' + frac('2x − 1', 'x + 4'))}, dengan ${math('x ≠ −4')}. Nilai ${math('f<sup>−1</sup>(3)')} adalah ....</p>`,
        options: [
          { key: 'A', text: '13' },
          { key: 'B', text: '11' },
          { key: 'C', text: '1' },
          { key: 'D', text: '-11' },
          { key: 'E', text: '-13' }
        ],
        answer: 'E',
        explanation:
          'Gunakan sifat f⁻¹(3) = a ⇔ f(a) = 3, sehingga (2a − 1)/(a + 4) = 3 ⇒ 2a − 1 = 3a + 12 ⇒ −a = 13 ⇒ a = −13. Atau cari rumus invers f⁻¹(x) = (−4x − 1)/(x − 2), lalu f⁻¹(3) = (−12 − 1)/(3 − 2) = −13. Jawaban: E.',
        explanationHtml: solBox({
          summary: 'Kunci: <strong>E. −13</strong> (Catatan: opsi 1 pada PDF asli keliru).',
          formula: `Sifat dasar invers: ${math('f<sup>−1</sup>(k) = a &nbsp;⇔&nbsp; f(a) = k')}`,
          steps: [
            `Misalkan ${math('f<sup>−1</sup>(3) = a')}, sehingga berlaku ${math('f(a) = 3')}.`,
            `Substitusi ke rumus fungsi: ${math(frac('2a − 1', 'a + 4') + ' = 3')}.`,
            `Kalikan silang: ${math('2a − 1 = 3(a + 4) ⇒ 2a − 1 = 3a + 12')}.`,
            `Selesaikan untuk ${math('a')}: ${math('2a − 3a = 12 + 1 ⇒ −a = 13 ⇒ <strong>a = −13</strong>')}.`
          ],
          diagram: `<svg viewBox="0 0 600 130" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagram pemetaan dua arah fungsi dan invers f⁻¹(3) = -13">
            <rect x="64" y="24" width="150" height="68" rx="10" fill="#EDF3EC" stroke="#C8DEC5" stroke-width="1.5"/>
            <text x="139" y="48" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10.5" fill="#346538">DOMAIN (a)</text>
            <text x="139" y="75" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="18" font-weight="700" fill="#346538">a = −13</text>
            <path d="M 222 44 Q 300 18 378 44" fill="none" stroke="#1F6C9F" stroke-width="2"/>
            <polygon points="374,39 384,45 373,49" fill="#1F6C9F"/>
            <text x="300" y="24" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" font-weight="600" fill="#1F6C9F">f(−13) = (2(−13)−1) / (−13+4) = 3</text>
            <path d="M 378 72 Q 300 98 222 72" fill="none" stroke="#346538" stroke-width="2"/>
            <polygon points="226,67 216,71 225,77" fill="#346538"/>
            <text x="300" y="102" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" font-weight="600" fill="#346538">f⁻¹(3) = −13</text>
            <rect x="386" y="24" width="150" height="68" rx="10" fill="#E1F3FE" stroke="#BFE0F5"/>
            <text x="461" y="48" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10.5" fill="#1F6C9F">KODOMAIN (y)</text>
            <text x="461" y="75" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="18" font-weight="700" fill="#1F6C9F">y = 3</text>
            <text x="300" y="122" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11" fill="#686764">Alternatif via rumus invers: f⁻¹(x) = (−4x − 1)/(x − 2) ⇒ f⁻¹(3) = (−12 − 1)/(3 − 2) = −13</text>
          </svg>`
        })
      },
      {
        id: 'mtk11-11',
        number: 11,
        type: 'pgk',
        genre: 'MCMA',
        topic: 'Bunga Majemuk vs Bunga Tunggal',
        prompt:
          'Modal sebesar Rp20.000.000,00 dibungakan dengan bunga majemuk 10% per tahun selama 2 tahun. Pilihlah tiga pernyataan yang benar!',
        options: [
          { key: 'A', text: 'Bunga pada tahun pertama adalah Rp2.000.000,00.' },
          { key: 'B', text: 'Bunga pada tahun kedua adalah Rp2.200.000,00.' },
          { key: 'C', text: 'Total bunga selama 2 tahun adalah Rp4.000.000,00.' },
          { key: 'D', text: 'Modal akhir setelah 2 tahun adalah Rp24.200.000,00.' },
          { key: 'E', text: 'Jika dihitung dengan bunga tunggal 10% per tahun, modal akhir setelah 2 tahun juga Rp24.200.000,00.' }
        ],
        answer: ['A', 'B', 'D'],
        explanation:
          'Bunga tahun 1: 10% × 20.000.000 = Rp2.000.000,00 (A benar), saldo menjadi Rp22.000.000,00. Bunga tahun 2: 10% × 22.000.000 = Rp2.200.000,00 (B benar). Modal akhir majemuk: Rp24.200.000,00 (D benar). Total bunga majemuk seharusnya Rp4.200.000,00 (C salah), sedangkan modal akhir bunga tunggal hanya Rp24.000.000,00 (E salah). Kunci: A, B, D.',
        explanationHtml: solBox({
          summary: 'Kunci: <strong>A, B, dan D</strong> (Catatan: centang B, C, E pada screenshot asli keliru).',
          formula: `Bunga Majemuk: ${math('M<sub>n</sub> = M<sub>0</sub>(1 + i)<sup>n</sup>')} &nbsp;|&nbsp; Bunga Tunggal: ${math('M<sub>t</sub> = M<sub>0</sub>(1 + i · t)')}`,
          steps: [
            `<strong>Tahun 1:</strong> ${math('B<sub>1</sub> = 10% × 20.000.000 = <strong>Rp2.000.000,00</strong>')} → saldo menjadi ${math('M<sub>1</sub> = Rp22.000.000,00')} (Opsi <strong>A Benar</strong>).`,
            `<strong>Tahun 2:</strong> ${math('B<sub>2</sub> = 10% × 22.000.000 = <strong>Rp2.200.000,00</strong>')} (Opsi <strong>B Benar</strong>).`,
            `<strong>Modal Akhir Majemuk:</strong> ${math('M<sub>2</sub> = 20.000.000 × (1,1)<sup>2</sup> = <strong>Rp24.200.000,00</strong>')} (Opsi <strong>D Benar</strong>).`,
            `<strong>Cek Opsi Salah:</strong> Total bunga majemuk = ${math('2.000.000 + 2.200.000 = Rp4.200.000,00 ≠ Rp4.000.000,00')} (C salah). Bunga tunggal 2 tahun = ${math('20.000.000 × 1,2 = Rp24.000.000,00 ≠ Rp24.200.000,00')} (E salah).`
          ],
          table: `<table class="solution-table">
            <thead><tr><th>Perbandingan (M₀ = Rp20 jt, 10%/thn)</th><th class="num">Bunga Tahun 1</th><th class="num">Bunga Tahun 2</th><th class="num">Total Bunga</th><th class="num">Modal Akhir</th></tr></thead>
            <tbody>
              <tr class="hl-row"><td>Bunga Majemuk</td><td class="num">Rp2.000.000</td><td class="num">Rp2.200.000</td><td class="num">Rp4.200.000</td><td class="num">Rp24.200.000</td></tr>
              <tr><td>Bunga Tunggal</td><td class="num">Rp2.000.000</td><td class="num">Rp2.000.000</td><td class="num">Rp4.000.000</td><td class="num">Rp24.000.000</td></tr>
            </tbody>
          </table>`,
          diagram: `<svg viewBox="0 0 600 140" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Perbandingan pertumbuhan modal bunga majemuk vs bunga tunggal">
            <text x="16" y="34" font-family="JetBrains Mono, monospace" font-size="11" font-weight="600" fill="#346538">BUNGA MAJEMUK</text>
            <rect x="160" y="18" width="220" height="24" rx="4" fill="#F1F0EC" stroke="#D4D3CE"/>
            <text x="270" y="34" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11" fill="#1A1A1A">Modal 20 jt</text>
            <rect x="382" y="18" width="70" height="24" rx="4" fill="#E1F3FE" stroke="#BFE0F5"/>
            <text x="417" y="34" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="10.5" fill="#1F6C9F">+2 jt</text>
            <rect x="454" y="18" width="84" height="24" rx="4" fill="#EDF3EC" stroke="#C8DEC5" stroke-width="1.5"/>
            <text x="496" y="34" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="10.5" font-weight="700" fill="#346538">+2,2 jt</text>
            <text x="546" y="34" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" fill="#346538">24,2 jt</text>
            <text x="16" y="76" font-family="JetBrains Mono, monospace" font-size="11" font-weight="600" fill="#686764">BUNGA TUNGGAL</text>
            <rect x="160" y="60" width="220" height="24" rx="4" fill="#F1F0EC" stroke="#D4D3CE"/>
            <text x="270" y="76" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11" fill="#1A1A1A">Modal 20 jt</text>
            <rect x="382" y="60" width="70" height="24" rx="4" fill="#FBF3DB" stroke="#EAD8A4"/>
            <text x="417" y="76" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="10.5" fill="#956400">+2 jt</text>
            <rect x="454" y="60" width="70" height="24" rx="4" fill="#FBF3DB" stroke="#EAD8A4"/>
            <text x="489" y="76" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="10.5" fill="#956400">+2 jt</text>
            <text x="534" y="76" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" fill="#956400">24,0 jt</text>
            <text x="300" y="116" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" fill="#686764">Selisih Rp200.000 pada tahun ke-2 berasal dari 10% × bunga tahun pertama (10% × Rp2.000.000).</text>
          </svg>`
        })
      },
      {
        id: 'mtk11-12',
        number: 12,
        type: 'pgk',
        genre: 'MCMA',
        topic: 'Anuitas Pinjaman',
        prompt:
          'Suatu pinjaman di Koperasi Anugerah Rp6.000.000,00 dilunasi dengan anuitas Rp2.000.000,00 per tahun dengan suku bunga 5% per tahun. Pilihlah tiga pernyataan yang benar!',
        image: {
          src: 'assets/mtk/q12-koperasi-anugerah.png',
          alt: 'Ilustrasi pinjaman di Koperasi Anugerah',
          caption: 'Ilustrasi Soal No. 12 — Koperasi Anugerah'
        },
        options: [
          { key: 'A', text: 'Angsuran pada tahun pertama adalah Rp2.000.000,00.' },
          { key: 'B', text: 'Bunga pada tahun pertama adalah Rp300.000,00' },
          { key: 'C', text: 'Sisa pinjaman pada akhir tahun pertama adalah Rp4.300.000,00.' },
          { key: 'D', text: 'Angsuran pada tahun kedua adalah Rp1.700.000,00.' },
          { key: 'E', text: 'Bunga pada tahun kedua adalah Rp215.000,00.' }
        ],
        answer: ['B', 'C', 'E'],
        explanation:
          'Tahun 1: b₁ = 5% × 6.000.000 = Rp300.000,00 (B benar); a₁ = 2.000.000 − 300.000 = Rp1.700.000,00 (sehingga A salah karena 2 juta adalah anuitas); S₁ = 6.000.000 − 1.700.000 = Rp4.300.000,00 (C benar). Tahun 2: b₂ = 5% × 4.300.000 = Rp215.000,00 (E benar); a₂ = 2.000.000 − 215.000 = Rp1.785.000,00 (sehingga D salah). Kunci: B, C, E.',
        explanationHtml: solBox({
          summary: 'Kunci: <strong>B, C, dan E</strong>',
          formula: `${math('b<sub>n</sub> = 5% × S<sub>n−1</sub>')}, &nbsp;${math('a<sub>n</sub> = A − b<sub>n</sub>')}, &nbsp;${math('S<sub>n</sub> = S<sub>n−1</sub> − a<sub>n</sub>')} &nbsp;(dengan ${math('A = Rp2.000.000')})`,
          steps: [
            `<strong>Tahun 1:</strong> Bunga ${math('b<sub>1</sub> = 5% × 6.000.000 = <strong>Rp300.000,00</strong>')} (<strong>B Benar</strong>).`,
            `Angsuran tahun 1: ${math('a<sub>1</sub> = 2.000.000 − 300.000 = Rp1.700.000,00')}, sehingga sisa pinjaman ${math('S<sub>1</sub> = 6.000.000 − 1.700.000 = <strong>Rp4.300.000,00</strong>')} (<strong>C Benar</strong>; A salah karena Rp2 jt adalah anuitas).`,
            `<strong>Tahun 2:</strong> Bunga ${math('b<sub>2</sub> = 5% × 4.300.000 = <strong>Rp215.000,00</strong>')} (<strong>E Benar</strong>).`,
            `Angsuran tahun 2: ${math('a<sub>2</sub> = 2.000.000 − 215.000 = Rp1.785.000,00 ≠ Rp1.700.000,00')} (D salah).`
          ],
          table: `<table class="solution-table">
            <thead><tr><th>Tahun</th><th class="num">Sisa Awal</th><th class="num">Anuitas (A)</th><th class="num">Bunga (5%)</th><th class="num">Angsuran (aₙ)</th><th class="num">Sisa Akhir</th></tr></thead>
            <tbody>
              <tr class="hl-row"><td>Tahun 1</td><td class="num">Rp6.000.000</td><td class="num">Rp2.000.000</td><td class="num">Rp300.000</td><td class="num">Rp1.700.000</td><td class="num">Rp4.300.000</td></tr>
              <tr class="hl-row"><td>Tahun 2</td><td class="num">Rp4.300.000</td><td class="num">Rp2.000.000</td><td class="num">Rp215.000</td><td class="num">Rp1.785.000</td><td class="num">Rp2.515.000</td></tr>
            </tbody>
          </table>`,
          diagram: `<svg viewBox="0 0 600 132" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Aliran pelunasan anuitas Koperasi Anugerah">
            <rect x="14" y="20" width="146" height="72" rx="9" fill="#FBFBFA" stroke="#D4D3CE"/>
            <text x="87" y="42" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10.5" fill="#686764">PINJAMAN AWAL</text>
            <text x="87" y="67" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="14" font-weight="700" fill="#1A1A1A">Rp6.000.000</text>
            <line x1="160" y1="56" x2="196" y2="56" stroke="#346538" stroke-width="2"/>
            <polygon points="196,51 204,56 196,61" fill="#346538"/>
            <text x="180" y="44" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#346538">−a₁</text>
            <rect x="204" y="16" width="194" height="80" rx="9" fill="#EDF3EC" stroke="#C8DEC5" stroke-width="1.5"/>
            <text x="301" y="37" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" fill="#346538">TH 1: b₁=300rb | a₁=1,7jt</text>
            <text x="301" y="61" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="13.5" font-weight="700" fill="#346538">Sisa S₁ = Rp4.300.000</text>
            <text x="301" y="81" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" fill="#346538">(Opsi B &amp; C Benar)</text>
            <line x1="398" y1="56" x2="432" y2="56" stroke="#346538" stroke-width="2"/>
            <polygon points="432,51 440,56 432,61" fill="#346538"/>
            <text x="416" y="44" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#346538">×5%</text>
            <rect x="440" y="16" width="146" height="80" rx="9" fill="#EDF3EC" stroke="#C8DEC5" stroke-width="1.5"/>
            <text x="513" y="38" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" fill="#346538">BUNGA TAHUN 2</text>
            <text x="513" y="63" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="14" font-weight="700" fill="#346538">b₂ = Rp215.000</text>
            <text x="513" y="82" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" fill="#346538">(Opsi E Benar)</text>
            <text x="300" y="118" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11" fill="#686764">Angsuran tahun ke-2 adalah Rp2.000.000 − Rp215.000 = Rp1.785.000,00.</text>
          </svg>`
        })
      },
      {
        id: 'mtk11-13',
        number: 13,
        type: 'pgk',
        genre: 'MCMA',
        topic: 'Operasi, Determinan & Transpose Matriks',
        prompt:
          'Seorang siswa SMK jurusan PPLG sedang membuat desain poster digital menggunakan komputer. Dalam proses pengolahan gambar, ia menggunakan dua matriks A dan matriks B, untuk mengatur perubahan posisi dan pola gambar. Diketahui matriks A = [[1, 2], [3, 4]] dan B = [[0, 1], [1, 0]]. Pilihlah tiga pernyataan yang benar!',
        promptHtml: `<p>Seorang siswa SMK jurusan PPLG sedang membuat desain poster digital menggunakan komputer. Dalam proses pengolahan gambar, ia menggunakan dua matriks ${math('A')} dan matriks ${math('B')}, untuk mengatur perubahan posisi dan pola gambar. Diketahui matriks ${math('A = ' + mat(1, 2, 3, 4))} dan ${math('B = ' + mat(0, 1, 1, 0))}. Pilihlah <strong>tiga</strong> pernyataan yang benar!</p>`,
        image: {
          src: 'assets/mtk/q13-pplg-matriks.png',
          alt: 'Ilustrasi siswa SMK jurusan PPLG mengolah matriks di komputer',
          caption: 'Ilustrasi Soal No. 13 — Siswa PPLG & Operasi Matriks'
        },
        options: [
          { key: 'A', text: 'Determinan matriks A adalah -2.', html: `Determinan matriks ${math('A')} adalah ${math('−2')}.` },
          { key: 'B', text: 'A + B = [[1, 2], [4, 4]]', html: `${math('A + B = ' + mat(1, 2, 4, 4))}` },
          { key: 'C', text: 'AB = [[2, 1], [4, 3]]', html: `${math('AB = ' + mat(2, 1, 4, 3))}` },
          { key: 'D', text: 'AB = BA.', html: `${math('AB = BA')}.` },
          { key: 'E', text: 'Transpose matriks A adalah [[1, 3], [2, 4]].', html: `Transpose matriks ${math('A')} adalah ${math(mat(1, 3, 2, 4))}.` }
        ],
        answer: ['A', 'C', 'E'],
        explanation:
          'A benar: det(A) = (1)(4) − (2)(3) = 4 − 6 = −2. B salah: A + B = [[1+0, 2+1], [3+1, 4+0]] = [[1, 3], [4, 4]] (bukan [[1, 2], [4, 4]]). C benar: AB = [[1·0+2·1, 1·1+2·0], [3·0+4·1, 3·1+4·0]] = [[2, 1], [4, 3]]. D salah: BA = [[3, 4], [1, 2]] ≠ AB. E benar: Aᵀ = [[1, 3], [2, 4]]. Kunci: A, C, E.',
        explanationHtml: solBox({
          summary: 'Kunci: <strong>A, C, dan E</strong> (Catatan: centang B, D, E pada screenshot asli keliru).',
          formula: `Cek 5 sifat matriks pada ${math('A = ' + mat(1, 2, 3, 4))} dan ${math('B = ' + mat(0, 1, 1, 0))}`,
          steps: [
            `<strong>Opsi A (Benar):</strong> ${math('det(A) = (1)(4) − (2)(3) = 4 − 6 = <strong>−2</strong>')}.`,
            `<strong>Opsi B (Salah):</strong> ${math('A + B = ' + mat('1+0', '2+1', '3+1', '4+0') + ' = ' + mat(1, 3, 4, 4) + ' ≠ ' + mat(1, 2, 4, 4))}.`,
            `<strong>Opsi C (Benar):</strong> ${math('AB = ' + mat('1·0 + 2·1', '1·1 + 2·0', '3·0 + 4·1', '3·1 + 4·0') + ' = <strong>' + mat(2, 1, 4, 3) + '</strong>')}.`,
            `<strong>Opsi D (Salah):</strong> ${math('BA = ' + mat('0·1 + 1·3', '0·2 + 1·4', '1·1 + 0·3', '1·2 + 0·4') + ' = ' + mat(3, 4, 1, 2) + ' ≠ AB')}.`,
            `<strong>Opsi E (Benar):</strong> Transpose ${math('A<sup>T</sup>')} menukar baris menjadi kolom: baris 1 ${math('(1, 2)')} menjadi kolom 1, baris 2 ${math('(3, 4)')} menjadi kolom 2 → ${math('<strong>' + mat(1, 3, 2, 4) + '</strong>')}.`
          ],
          diagram: `<svg viewBox="0 0 600 144" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Visualisasi perkalian matriks AB vs BA dan transpose">
            <rect x="12" y="18" width="180" height="86" rx="8" fill="#EDF3EC" stroke="#C8DEC5" stroke-width="1.5"/>
            <text x="102" y="38" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="600" fill="#346538">AB (TUKAR KOLOM A)</text>
            <text x="102" y="64" text-anchor="middle" font-family="Newsreader, serif" font-size="16" font-weight="700" fill="#346538">[ 2    1 ]</text>
            <text x="102" y="88" text-anchor="middle" font-family="Newsreader, serif" font-size="16" font-weight="700" fill="#346538">[ 4    3 ]</text>
            <rect x="210" y="18" width="180" height="86" rx="8" fill="#FDEBEC" stroke="#F2C7C9"/>
            <text x="300" y="38" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="600" fill="#9F2F2D">BA (TUKAR BARIS A)</text>
            <text x="300" y="64" text-anchor="middle" font-family="Newsreader, serif" font-size="16" font-weight="700" fill="#9F2F2D">[ 3    4 ]</text>
            <text x="300" y="88" text-anchor="middle" font-family="Newsreader, serif" font-size="16" font-weight="700" fill="#9F2F2D">[ 1    2 ]</text>
            <rect x="408" y="18" width="180" height="86" rx="8" fill="#EDF3EC" stroke="#C8DEC5" stroke-width="1.5"/>
            <text x="498" y="38" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="600" fill="#346538">TRANSPOSE Aᵀ</text>
            <text x="498" y="64" text-anchor="middle" font-family="Newsreader, serif" font-size="16" font-weight="700" fill="#346538">[ 1    3 ]</text>
            <text x="498" y="88" text-anchor="middle" font-family="Newsreader, serif" font-size="16" font-weight="700" fill="#346538">[ 2    4 ]</text>
            <text x="300" y="128" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11" fill="#686764">Perkalian matriks tidak komutatif (AB ≠ BA). B adalah matriks permutasi tukar baris/kolom.</text>
          </svg>`
        })
      },
      {
        id: 'mtk11-14',
        number: 14,
        type: 'kategori',
        genre: 'Matriks B/S',
        topic: 'Komposisi Fungsi Mesin Produksi',
        prompt:
          'Sebuah usaha percetakan bernama Percetakan Kreatif Mandiri menggunakan dua mesin digital untuk mengolah desain sebelum dicetak.\n• Mesin pertama (mesin A) mengolah ukuran desain dengan fungsi f(x) = 3x - 1\n• Mesin kedua (mesin B) mengolah desain dengan fungsi g(x) = x² + 2\nDalam proses produksi, kedua mesin dapat digunakan secara berurutan. Hasil pengolahan bergantung pada urutan penggunaan mesin.\nDiketahui f(x) = 3x - 1 dan g(x) = x² + 2. Tentukan apakah setiap pernyataan berikut Benar atau Salah!',
        promptHtml: `<p>Sebuah usaha percetakan bernama Percetakan Kreatif Mandiri menggunakan dua mesin digital untuk mengolah desain sebelum dicetak.</p><ul><li>Mesin pertama (mesin A) mengolah ukuran desain dengan fungsi ${math('f(x) = 3x − 1')}</li><li>Mesin kedua (mesin B) mengolah desain dengan fungsi ${math('g(x) = x<sup>2</sup> + 2')}</li></ul><p>Dalam proses produksi, kedua mesin dapat digunakan secara berurutan. Hasil pengolahan bergantung pada urutan penggunaan mesin. Diketahui ${math('f(x) = 3x − 1')} dan ${math('g(x) = x<sup>2</sup> + 2')}. Tentukan apakah setiap pernyataan berikut Benar atau Salah!</p>`,
        image: {
          src: 'assets/mtk/q14-mesin-komposisi.png',
          alt: 'Diagram mesin A f(x) = 3x - 1 dilanjutkan mesin B g(x) = x^2 + 2',
          caption: 'Ilustrasi Soal No. 14 — Percetakan Kreatif Mandiri'
        },
        columns: ['Benar', 'Salah'],
        rows: [
          {
            id: 'r1',
            text: '(f o g)(x) = 3x² + 5',
            html: math('(f ∘ g)(x) = 3x<sup>2</sup> + 5'),
            answer: 'Benar'
          },
          {
            id: 'r2',
            text: '(f o g)(1) = (g o f)(1)',
            html: math('(f ∘ g)(1) = (g ∘ f)(1)'),
            answer: 'Salah'
          }
        ],
        explanation:
          '1) Benar: (f o g)(x) = f(g(x)) = 3(x² + 2) − 1 = 3x² + 6 − 1 = 3x² + 5. 2) Salah: (f o g)(1) = 3(1)² + 5 = 8, sedangkan (g o f)(1) = g(f(1)) = g(3·1 − 1) = g(2) = 2² + 2 = 6. Karena 8 ≠ 6, maka (f o g)(1) ≠ (g o f)(1).',
        explanationHtml: solBox({
          summary: 'Kunci: <strong>1. Benar · 2. Salah</strong>',
          formula: `${math('(f ∘ g)(x) = f(g(x))')} &nbsp;sedangkan&nbsp; ${math('(g ∘ f)(x) = g(f(x))')}`,
          steps: [
            `<strong>Pernyataan 1 (Benar):</strong> ${math('(f ∘ g)(x) = f(x<sup>2</sup> + 2) = 3(x<sup>2</sup> + 2) − 1 = 3x<sup>2</sup> + 6 − 1 = <strong>3x<sup>2</sup> + 5</strong>')}.`,
            `<strong>Pernyataan 2 (Salah):</strong> Uji nilai pada ${math('x = 1')}:<br>• ${math('(f ∘ g)(1) = f(g(1)) = f(1<sup>2</sup> + 2) = f(3) = 3(3) − 1 = <strong>8</strong>')}<br>• ${math('(g ∘ f)(1) = g(f(1)) = g(3(1) − 1) = g(2) = 2<sup>2</sup> + 2 = <strong>6</strong>')}<br>Karena ${math('8 ≠ 6')}, komposisi fungsi tidak bersifat komutatif.`
          ],
          diagram: `<svg viewBox="0 0 600 156" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Perbandingan hasil (f o g)(1) = 8 dan (g o f)(1) = 6">
            <text x="14" y="38" font-family="JetBrains Mono, monospace" font-size="11.5" font-weight="700" fill="#346538">(f ∘ g)(1):</text>
            <rect x="112" y="16" width="54" height="36" rx="6" fill="#FBFBFA" stroke="#D4D3CE"/>
            <text x="139" y="39" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" fill="#1A1A1A">1</text>
            <line x1="166" y1="34" x2="206" y2="34" stroke="#1F6C9F" stroke-width="1.8"/>
            <polygon points="206,30 214,34 206,38" fill="#1F6C9F"/>
            <text x="190" y="26" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" fill="#1F6C9F">g</text>
            <rect x="214" y="16" width="128" height="36" rx="6" fill="#E1F3FE" stroke="#BFE0F5"/>
            <text x="278" y="39" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="12.5" font-weight="600" fill="#1F6C9F">g(1) = 1²+2 = 3</text>
            <line x1="342" y1="34" x2="382" y2="34" stroke="#346538" stroke-width="1.8"/>
            <polygon points="382,30 390,34 382,38" fill="#346538"/>
            <text x="366" y="26" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" fill="#346538">f</text>
            <rect x="390" y="16" width="190" height="36" rx="6" fill="#EDF3EC" stroke="#C8DEC5" stroke-width="1.5"/>
            <text x="485" y="39" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="12.5" font-weight="700" fill="#346538">f(3) = 3(3)−1 = 8</text>
            <text x="14" y="94" font-family="JetBrains Mono, monospace" font-size="11.5" font-weight="700" fill="#9F2F2D">(g ∘ f)(1):</text>
            <rect x="112" y="72" width="54" height="36" rx="6" fill="#FBFBFA" stroke="#D4D3CE"/>
            <text x="139" y="95" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" fill="#1A1A1A">1</text>
            <line x1="166" y1="90" x2="206" y2="90" stroke="#956400" stroke-width="1.8"/>
            <polygon points="206,86 214,90 206,94" fill="#956400"/>
            <text x="190" y="82" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" fill="#956400">f</text>
            <rect x="214" y="72" width="128" height="36" rx="6" fill="#FBF3DB" stroke="#EAD8A4"/>
            <text x="278" y="95" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="12.5" font-weight="600" fill="#956400">f(1) = 3(1)−1 = 2</text>
            <line x1="342" y1="90" x2="382" y2="90" stroke="#9F2F2D" stroke-width="1.8"/>
            <polygon points="382,86 390,90 382,94" fill="#9F2F2D"/>
            <text x="366" y="82" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" fill="#9F2F2D">g</text>
            <rect x="390" y="72" width="190" height="36" rx="6" fill="#FDEBEC" stroke="#F2C7C9" stroke-width="1.5"/>
            <text x="485" y="95" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="12.5" font-weight="700" fill="#9F2F2D">g(2) = 2²+2 = 6</text>
            <text x="300" y="138" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="600" fill="#9F2F2D">Hasil berbeda (8 ≠ 6), sehingga pernyataan (f ∘ g)(1) = (g ∘ f)(1) bernilai SALAH.</text>
          </svg>`
        })
      },
      {
        id: 'mtk11-15',
        number: 15,
        type: 'kategori',
        genre: 'Matriks B/S',
        topic: 'Invers Fungsi Linear',
        prompt: 'Diketahui fungsi f(x) = 3x - 6. Tentukan apakah setiap pernyataan berikut Benar atau Salah!',
        promptHtml: `<p>Diketahui fungsi ${math('f(x) = 3x − 6')}. Tentukan apakah setiap pernyataan berikut Benar atau Salah!</p>`,
        columns: ['Benar', 'Salah'],
        rows: [
          {
            id: 'r1',
            text: 'f⁻¹(x) = (x + 6) / 3',
            html: math('f<sup>−1</sup>(x) = ' + frac('x + 6', '3')),
            answer: 'Benar'
          },
          {
            id: 'r2',
            text: 'f⁻¹(0) = -2',
            html: math('f<sup>−1</sup>(0) = −2'),
            answer: 'Salah'
          }
        ],
        explanation:
          '1) Benar: y = 3x − 6 ⇒ 3x = y + 6 ⇒ x = (y + 6)/3, sehingga f⁻¹(x) = (x + 6)/3. 2) Salah: f⁻¹(0) = (0 + 6)/3 = 6/3 = 2 (bukan −2; cek balik f(2) = 3(2) − 6 = 0, sedangkan f(−2) = −12).',
        explanationHtml: solBox({
          summary: 'Kunci: <strong>1. Benar · 2. Salah</strong>',
          formula: `Jika ${math('y = 3x − 6')}, selesaikan untuk ${math('x')} guna memperoleh ${math('f<sup>−1</sup>(x)')}.`,
          steps: [
            `<strong>Pernyataan 1 (Benar):</strong> ${math('y = 3x − 6 ⇒ y + 6 = 3x ⇒ x = ' + frac('y + 6', '3'))}, maka ${math('<strong>f<sup>−1</sup>(x) = ' + frac('x + 6', '3') + '</strong>')}.`,
            `<strong>Pernyataan 2 (Salah):</strong> Substitusikan ${math('x = 0')} ke ${math('f<sup>−1</sup>(x)')}: ${math('f<sup>−1</sup>(0) = ' + frac('0 + 6', '3') + ' = ' + frac('6', '3') + ' = <strong>2</strong> ≠ −2')}.`
          ],
          diagram: `<svg viewBox="0 0 600 132" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagram invers fungsi linear f(x) = 3x - 6 pada x = 2">
            <rect x="44" y="22" width="144" height="68" rx="10" fill="#EDF3EC" stroke="#C8DEC5" stroke-width="1.5"/>
            <text x="116" y="45" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10.5" fill="#346538">NILAI x ASAL</text>
            <text x="116" y="72" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="18" font-weight="700" fill="#346538">x = 2</text>
            <path d="M 196 42 Q 300 14 404 42" fill="none" stroke="#1F6C9F" stroke-width="2"/>
            <polygon points="400,37 410,43 399,47" fill="#1F6C9F"/>
            <text x="300" y="22" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" font-weight="600" fill="#1F6C9F">f(2) = 3(2) − 6 = 0</text>
            <path d="M 404 72 Q 300 100 196 72" fill="none" stroke="#346538" stroke-width="2"/>
            <polygon points="200,67 190,71 199,77" fill="#346538"/>
            <text x="300" y="102" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" font-weight="600" fill="#346538">f⁻¹(0) = (0 + 6)/3 = +2</text>
            <rect x="412" y="22" width="144" height="68" rx="10" fill="#E1F3FE" stroke="#BFE0F5"/>
            <text x="484" y="45" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10.5" fill="#1F6C9F">OUTPUT f(x)</text>
            <text x="484" y="72" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="18" font-weight="700" fill="#1F6C9F">y = 0</text>
            <text x="300" y="124" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11" fill="#9F2F2D">Pernyataan f⁻¹(0) = −2 salah (tanda negatif keliru; f(−2) = −12 ≠ 0).</text>
          </svg>`
        })
      }
    ]
  };
})();
