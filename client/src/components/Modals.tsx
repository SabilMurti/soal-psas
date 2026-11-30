import * as Dialog from '@radix-ui/react-dialog';
import { FileText, Upload, X } from 'lucide-react';
import { useState, type ChangeEvent } from 'react';
import { parseCustomTxt, type ParsedTxtResult } from '../utils/txtParser';

type ConfirmSubmitModalProps = {
  open: boolean;
  bodyText: string;
  onClose: () => void;
  onConfirm: () => void;
};

export function ConfirmSubmitModal({
  open,
  bodyText,
  onClose,
  onConfirm
}: ConfirmSubmitModalProps) {
  return (
    <Dialog.Root open={open} onOpenChange={(next) => !next && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="no-print fixed inset-0 z-50 bg-black/45 backdrop-blur-xs" />
        <Dialog.Content className="no-print fixed left-1/2 top-1/2 z-50 w-[min(92vw,460px)] -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6 shadow-2xl focus:outline-none">
          <Dialog.Title className="m-0 text-lg font-semibold text-[var(--text-primary)]">
            Kumpulkan &amp; Validasi Jawaban?
          </Dialog.Title>
          <Dialog.Description className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
            {bodyText}
          </Dialog.Description>
          <div className="mt-5 flex flex-wrap justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface)] px-4 py-2 text-sm font-semibold text-[var(--text-primary)] transition hover:bg-[var(--bg-muted)]"
            >
              Periksa Kembali
            </button>
            <button
              type="button"
              onClick={onConfirm}
              className="rounded-lg bg-[var(--accent-dark)] px-4 py-2 text-sm font-semibold text-[var(--accent-fg)] transition hover:opacity-90"
            >
              Ya, Validasi Sekarang
            </button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

const SAMPLE_TXT = `HEADER: Contoh Paket Impor PSAS

1. [PG] Apa hasil dari 2 + 3 × 4?
A. 20
[✓] B. 14
C. 10
D. 24

2. [PGK] Pilih dua bilangan prima!
[✓] A. 2
B. 4
[✓] C. 5
D. 9

3. [BS] Tentukan kebenaran pernyataan berikut!
- [BENAR] Air mendidih pada 100°C di tekanan 1 atm.
- [SALAH] Matahari mengelilingi bumi.`;

type ImportTxtModalProps = {
  open: boolean;
  onClose: () => void;
  onImportParsed: (parsed: ParsedTxtResult) => void;
};

export function ImportTxtModal({ open, onClose, onImportParsed }: ImportTxtModalProps) {
  const [text, setText] = useState('');
  const [error, setError] = useState('');

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setText(String(reader.result || ''));
      setError('');
    };
    reader.readAsText(file, 'utf-8');
  };

  const handleParse = () => {
    const trimmed = text.trim();
    if (!trimmed) {
      setError('Tempelkan isi soal berformat TXT terlebih dahulu.');
      return;
    }
    const parsed = parseCustomTxt(trimmed);
    if (!parsed.questions.length) {
      setError(
        'Tidak ditemukan soal valid. Pastikan format nomor mengikuti contoh: "1. [PG] Pertanyaan..." dengan kunci [✓] atau [BENAR]/[SALAH].'
      );
      return;
    }
    setError('');
    onImportParsed(parsed);
  };

  return (
    <Dialog.Root
      open={open}
      onOpenChange={(next) => {
        if (!next) {
          setError('');
          onClose();
        }
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="no-print fixed inset-0 z-50 bg-black/45 backdrop-blur-xs" />
        <Dialog.Content className="no-print fixed left-1/2 top-1/2 z-50 flex max-h-[90dvh] w-[min(94vw,680px)] -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-5 shadow-2xl focus:outline-none sm:p-6">
          <div className="mb-2 flex items-center justify-between gap-3">
            <Dialog.Title className="m-0 text-lg font-semibold text-[var(--text-primary)]">
              Impor Paket Soal Format TXT
            </Dialog.Title>
            <Dialog.Close asChild>
              <button
                type="button"
                aria-label="Tutup modal impor"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-color)] bg-[var(--bg-subtle)] text-[var(--text-primary)] hover:bg-[var(--bg-muted)]"
              >
                <X className="h-4 w-4" />
              </button>
            </Dialog.Close>
          </div>

          <Dialog.Description className="m-0 text-sm text-[var(--text-secondary)]">
            Unggah berkas <code>.txt</code> atau tempelkan soal berformat <code>[PG]</code>,{' '}
            <code>[PGK]</code>, atau <code>[BS]</code>.
          </Dialog.Description>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[var(--border-color)] bg-[var(--bg-subtle)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] hover:bg-[var(--bg-muted)]">
              <Upload className="h-3.5 w-3.5" />
              <span>Pilih Berkas .TXT</span>
              <input
                type="file"
                accept=".txt,text/plain"
                onChange={handleFileChange}
                className="sr-only"
              />
            </label>
            <button
              type="button"
              onClick={() => {
                setText(SAMPLE_TXT);
                setError('');
              }}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--blue-text)] hover:underline"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>Muat Contoh Format</span>
            </button>
          </div>

          <textarea
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              if (error) setError('');
            }}
            rows={10}
            placeholder={'HEADER: PSAS GASAL ...\n\n1. [PG] Pertanyaan...\nA. Opsi A\n[✓] B. Opsi Benar'}
            className="font-mono-meta mt-3 w-full flex-1 resize-y rounded-lg border border-[var(--border-color)] bg-[var(--bg-subtle)] p-3 text-xs leading-relaxed text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-dark)]"
          />

          {error && (
            <div className="mt-2.5 rounded-lg border border-[var(--red-border)] bg-[var(--red-bg)] px-3 py-2 text-xs text-[var(--red-text)]">
              {error}
            </div>
          )}

          <div className="mt-4 flex justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface)] px-4 py-2 text-sm font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-muted)]"
            >
              Batal
            </button>
            <button
              type="button"
              onClick={handleParse}
              className="rounded-lg bg-[var(--accent-dark)] px-4 py-2 text-sm font-semibold text-[var(--accent-fg)] hover:opacity-90"
            >
              Muat Paket Soal
            </button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
