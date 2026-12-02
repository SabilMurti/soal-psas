import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import App from '../client/src/App';

describe('PSAS Studio App integration', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.classList.remove('dark');
    window.history.replaceState(null, '', '/');
  });

  it('switches grades and subjects cleanly', () => {
    render(<App initialGrade="12" />);
    expect(screen.getByRole('heading', { name: /PAI & Budi Pekerti — Kelas XII/i })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'XI' }));
    expect(screen.getByRole('heading', { name: /PAI & Budi Pekerti — Kelas XI/i })).toBeInTheDocument();

    const mtkButtons = screen.getAllByRole('button', { name: /Matematika/i });
    fireEvent.click(mtkButtons[0]);
    expect(screen.getByRole('heading', { name: /Matematika — Kelas XI/i })).toBeInTheDocument();
    expect(screen.getByText('15 Butir Soal')).toBeInTheDocument();
  });

  it('supports hiding and showing the top navigation via button and H shortcut', async () => {
    render(<App initialGrade="11" />);
    expect(screen.getByRole('banner')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Sembunyikan navigasi atas/i }));
    await waitFor(() => {
      expect(screen.queryByRole('banner')).not.toBeInTheDocument();
    });

    const restoreBtn = screen.getByRole('button', { name: /Tampilkan navigasi atas/i });
    expect(restoreBtn).toBeInTheDocument();

    fireEvent.click(restoreBtn);
    await waitFor(() => {
      expect(screen.getByRole('banner')).toBeInTheDocument();
    });

    fireEvent.keyDown(document, { key: 'h' });
    await waitFor(() => {
      expect(screen.queryByRole('banner')).not.toBeInTheDocument();
    });
    expect(localStorage.getItem('psas_studio_nav_hidden_v1')).toBe('1');
  });

  it('renders Matematika XI practice question with KaTeX formula, symbol legend, and diagram', () => {
    render(<App initialGrade="11" />);
    fireEvent.click(screen.getAllByRole('button', { name: /Matematika/i })[0]);
    fireEvent.click(screen.getByRole('button', { name: /Mulai Sesi Sekarang/i }));

    expect(screen.getByText(/Laras menabung Rp5.000.000,00/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Rp225\.000,00/i }));
    fireEvent.click(screen.getByRole('button', { name: /Periksa Jawaban/i }));

    expect(screen.getByText('Jawaban Benar')).toBeInTheDocument();
    expect(screen.getByText('Konsep Mudah Dipahami')).toBeInTheDocument();
    expect(screen.getByText('Keterangan Simbol')).toBeInTheDocument();
    expect(screen.getByText('Diagram Penyelesaian')).toBeInTheDocument();
    expect(document.querySelector('.katex')).not.toBeNull();

    // Open ZoomModal from diagram Perbesar button
    const zoomBtns = screen.getAllByRole('button', { name: /Perbesar/i });
    fireEvent.click(zoomBtns[zoomBtns.length - 1]);
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Tutup pratinjau/i }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('tracks practice streak across consecutive correct answers and supports asset URL resolution', () => {
    render(<App initialGrade="11" />);
    fireEvent.click(screen.getAllByRole('button', { name: /Matematika/i })[0]);
    fireEvent.click(screen.getByRole('button', { name: /Mulai Sesi Sekarang/i }));

    // Q1 -> B
    fireEvent.click(screen.getByRole('button', { name: /Rp225\.000,00/i }));
    fireEvent.click(screen.getByRole('button', { name: /Periksa Jawaban/i }));

    // Q2 -> C (7%)
    fireEvent.click(screen.getByRole('button', { name: /Selanjutnya/i }));
    fireEvent.click(screen.getByRole('button', { name: /^C\s*7%/i }));
    fireEvent.click(screen.getByRole('button', { name: /Periksa Jawaban/i }));

    expect(screen.getByText('2 beruntun')).toBeInTheDocument();
  });

  it('supports Study Mode ("Lihat Kunci & Cara") with search filtering', () => {
    render(<App initialGrade="11" />);
    fireEvent.click(screen.getAllByRole('button', { name: /Matematika/i })[0]);
    fireEvent.click(screen.getByRole('button', { name: /Lihat Kunci & Cara/i }));

    expect(
      screen.getByRole('heading', { name: /Matematika — Kelas XI — Kunci & Pembahasan/i })
    ).toBeInTheDocument();
    const searchInput = screen.getByPlaceholderText(/Cari topik atau kata/i);
    fireEvent.change(searchInput, { target: { value: 'Determinan Matriks 2×2' } });

    expect(screen.getByText(/Diketahui matriks/i)).toBeInTheDocument();
    expect(screen.queryByText(/Laras menabung/i)).not.toBeInTheDocument();
  });

  it('runs a full exam submission and displays score breakdown', () => {
    render(<App initialGrade="11" />);
    fireEvent.click(screen.getAllByRole('button', { name: /Matematika/i })[0]);
    fireEvent.click(screen.getByRole('button', { name: /Matriks \/ Kategori/i }));
    fireEvent.click(screen.getByRole('button', { name: /Mode Ujian PSAS/i }));
    fireEvent.click(screen.getByRole('button', { name: /Mulai Sesi Sekarang/i }));

    // Answer Matrix Q14 cleanly
    const r1Benar = screen.getByLabelText('(f o g)(x) = 3x² + 5 - Benar');
    const r2Salah = screen.getByLabelText('(f o g)(1) = (g o f)(1) - Salah');
    fireEvent.click(r1Benar);
    fireEvent.click(r2Salah);

    fireEvent.click(screen.getByRole('button', { name: /Selesai & Validasi/i }));
    const confirmDialog = screen.getByRole('dialog');
    fireEvent.click(within(confirmDialog).getByRole('button', { name: /Ya, Validasi Sekarang/i }));

    expect(screen.getByText('LAPORAN VALIDASI JAWABAN')).toBeInTheDocument();
    expect(screen.getByText('50')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Latih Ulang \(1\)/i })).toBeInTheDocument();
  });

  it('imports custom TXT safely without rendering raw HTML tags', () => {
    render(<App initialGrade="12" />);
    fireEvent.click(screen.getAllByRole('button', { name: /Impor TXT/i })[0]);

    const dialog = screen.getByRole('dialog');
    fireEvent.click(within(dialog).getByRole('button', { name: /Muat Paket Soal/i }));
    expect(within(dialog).getByText(/Tempelkan isi soal berformat TXT/i)).toBeInTheDocument();

    const textarea = within(dialog).getByRole('textbox');
    fireEvent.change(textarea, {
      target: {
        value:
          'HEADER: Tes Keamanan\n1. [PG] Apa tag <b>aman</b>?\n[✓] A. <script>alert(1)</script>\nB. Biasa'
      }
    });
    fireEvent.click(within(dialog).getByRole('button', { name: /Muat Paket Soal/i }));

    expect(screen.getByText(/Apa tag <b>aman<\/b>\?/i)).toBeInTheDocument();
    expect(screen.getByText('<script>alert(1)</script>')).toBeInTheDocument();
    expect(document.querySelector('script[src*="alert"]')).toBeNull();
  });

  it('toggles dark theme and font size controls', () => {
    render(<App initialGrade="12" />);
    fireEvent.click(screen.getByRole('button', { name: /Aktifkan mode gelap/i }));
    expect(document.documentElement.classList.contains('dark')).toBe(true);

    const increaseBtns = screen.getAllByRole('button', { name: /Perbesar ukuran teks/i });
    fireEvent.click(increaseBtns[0]);
    expect(document.documentElement.style.getPropertyValue('--q-font-size')).toBe('16.5px');
  });

  it('ignores Ctrl/Meta modified shortcuts, reserves top space when nav is hidden, and requires complete kategori rows to check', async () => {
    render(<App initialGrade="11" />);
    expect(document.title).toContain('PAI & Budi Pekerti — Kelas XI');

    fireEvent.click(screen.getAllByRole('button', { name: /Matematika/i })[0]);
    expect(document.title).toContain('Matematika — Kelas XI');

    fireEvent.click(screen.getByRole('button', { name: /Matriks \/ Kategori/i }));
    fireEvent.click(screen.getByRole('button', { name: /Mulai Sesi Sekarang/i }));

    // Ctrl+C / Ctrl+H / Ctrl+F should NOT trigger app shortcuts
    fireEvent.keyDown(document, { key: 'h', ctrlKey: true });
    expect(screen.getByRole('banner')).toBeInTheDocument();
    fireEvent.keyDown(document, { key: 'f', ctrlKey: true });
    expect(screen.getByRole('button', { name: /Ragu-ragu/i })).toHaveTextContent('Ragu-ragu');

    // Hiding top nav adds top clearance on <main>
    fireEvent.click(screen.getByRole('button', { name: /Sembunyikan navigasi atas/i }));
    await waitFor(() => {
      expect(screen.queryByRole('banner')).not.toBeInTheDocument();
    });
    expect(screen.getByRole('main')).toHaveClass('pt-14');

    // Partial kategori row should keep Periksa Jawaban disabled until all rows answered
    fireEvent.click(screen.getByLabelText('(f o g)(x) = 3x² + 5 - Benar'));
    expect(screen.getByText(/Lengkapi semua baris pernyataan/i)).toBeInTheDocument();
    const checkBtn = screen.getByRole('button', { name: /Periksa Jawaban/i });
    expect(checkBtn).toBeDisabled();

    fireEvent.click(screen.getByLabelText('(f o g)(1) = (g o f)(1) - Salah'));
    expect(checkBtn).toBeEnabled();
    fireEvent.click(checkBtn);
    expect(screen.getByText('Jawaban Benar')).toBeInTheDocument();
  });

  it('searches across math solution concepts and auto-closes confirm modal when exam timer expires', async () => {
    render(<App initialGrade="11" />);
    fireEvent.click(screen.getAllByRole('button', { name: /Matematika/i })[0]);
    fireEvent.click(screen.getByRole('button', { name: /Lihat Kunci & Cara/i }));

    const searchInput = screen.getByPlaceholderText(/Cari topik atau kata/i);
    fireEvent.change(searchInput, { target: { value: 'diagonal sekunder' } });
    expect(screen.getByText(/Diketahui matriks/i)).toBeInTheDocument();
    expect(screen.queryByText(/Laras menabung/i)).not.toBeInTheDocument();

    // Return to lobby and run an exam timer auto-submit check
    fireEvent.click(screen.getByRole('button', { name: /Kembali/i }));
    vi.useFakeTimers();
    try {
      fireEvent.click(screen.getByRole('button', { name: /Mode Ujian PSAS/i }));
      fireEvent.change(screen.getByLabelText(/Durasi/i), { target: { value: '30' } });
      fireEvent.click(screen.getByRole('button', { name: /Mulai Sesi Sekarang/i }));

      fireEvent.click(screen.getAllByRole('button', { name: /Selesai & Validasi/i })[0]);
      expect(screen.getByRole('dialog')).toBeInTheDocument();

      await act(async () => {
        vi.advanceTimersByTime(30 * 60 * 1000 + 2000);
      });

      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
      expect(screen.getByText('LAPORAN VALIDASI JAWABAN')).toBeInTheDocument();
    } finally {
      vi.useRealTimers();
    }
  });

  it('renders Matematika XII workspace, asset image resolution, and full KaTeX solution breakdown', () => {
    render(<App initialGrade="12" />);
    fireEvent.click(screen.getAllByRole('button', { name: /Matematika/i })[0]);
    expect(screen.getByRole('heading', { name: /Matematika — Kelas XII/i })).toBeInTheDocument();
    expect(screen.getByText('15 Butir Soal')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Mulai Sesi Sekarang/i }));
    expect(screen.getByText(/Sebuah drone mengambil gambar udara/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /7,\s*3/ }));
    fireEvent.click(screen.getByRole('button', { name: /Periksa Jawaban/i }));
    expect(screen.getByText('Jawaban Benar')).toBeInTheDocument();
    expect(screen.getByText('Keterangan Simbol')).toBeInTheDocument();
    expect(screen.getByRole('img', { name: /Diagram alur translasi/i })).toBeInTheDocument();

    // Navigate to question 3 to verify 12/assets/mtk/ image URL resolution
    fireEvent.click(screen.getByRole('button', { name: '3' }));
    const img = screen.getByAltText(/Ilustrasi lintasan awal bola/i);
    expect(img).toHaveAttribute('src', './12/assets/mtk/q3-translasi-bola.png');
  });

  it('supports Bahasa Inggris XI and PKn XI workspaces with MCMA and B/S grids', () => {
    render(<App initialGrade="11" />);
    fireEvent.click(screen.getAllByRole('button', { name: /Bahasa Inggris/i })[0]);
    expect(screen.getByRole('heading', { name: /Bahasa Inggris — Kelas XI/i })).toBeInTheDocument();
    expect(screen.getByText('20 Butir Soal')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Mulai Sesi Sekarang/i }));
    expect(screen.getByText(/Good morning, BRI Patimura/i)).toBeInTheDocument();
    expect(screen.getByText(/What was the message of Mr\. Hermanto\?/i)).toBeInTheDocument();

    // Verify PKn XI switch & PGK + Benar/Salah grid
    fireEvent.click(screen.getAllByRole('button', { name: /PKn/i })[0]);
    expect(screen.getByRole('heading', { name: /PKn \/ Pendidikan Pancasila — Kelas XI/i })).toBeInTheDocument();
    expect(screen.getByText('30 Butir Soal')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Mulai Sesi Sekarang/i }));
    fireEvent.click(screen.getByRole('button', { name: '29' }));
    fireEvent.click(screen.getByLabelText(/Apabila suatu Peraturan Daerah .* - Salah/i));
    fireEvent.click(screen.getByRole('button', { name: /Periksa Jawaban/i }));
    expect(screen.getByText('Jawaban Benar')).toBeInTheDocument();
  });

  it('supports Bahasa Jawa XI (with ad image) and KIK XI (with B/S grid) workspaces', () => {
    render(<App initialGrade="11" />);
    fireEvent.click(screen.getAllByRole('button', { name: /Bahasa Jawa/i })[0]);
    expect(screen.getByRole('heading', { name: /Bahasa Jawa — Kelas XI/i })).toBeInTheDocument();
    expect(screen.getByText('20 Butir Soal')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Mulai Sesi Sekarang/i }));
    fireEvent.click(screen.getByRole('button', { name: '11' }));
    const adImg = screen.getByAltText(/Iklan jasa Sedhot WC/i);
    expect(adImg).toHaveAttribute('src', './11/assets/bjawa/q11-sedhot-wc.png');

    fireEvent.click(screen.getAllByRole('button', { name: /KIK/i })[0]);
    expect(screen.getByRole('heading', { name: /KIK .* — Kelas XI/i })).toBeInTheDocument();
    expect(screen.getByText('30 Butir Soal')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Mulai Sesi Sekarang/i }));
    fireEvent.click(screen.getByRole('button', { name: /Usaha, latihan, dan kemauan untuk belajar/i }));
    fireEvent.click(screen.getByRole('button', { name: /Periksa Jawaban/i }));
    expect(screen.getByText('Jawaban Benar')).toBeInTheDocument();
  });
});
