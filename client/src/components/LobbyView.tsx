import { motion } from 'framer-motion';
import {
  ArrowRight,
  BookOpenCheck,
  CheckCircle2,
  History,
  Play,
  RotateCcw,
  Shuffle,
  Sparkles,
  Timer,
  Trash2
} from 'lucide-react';
import type {
  Dataset,
  HistoryEntry,
  QuestionType,
  QuizSession,
  SubsetFilter
} from '../types/quiz';
import { cn } from '../utils/cn';
import { isQuestionAnswered, SUBSET_LABELS } from '../utils/quizEngine';

type LobbyViewProps = {
  dataset: Dataset;
  filteredCount: number;
  activeSubset: SubsetFilter;
  sessionMode: 'practice' | 'exam';
  shuffleQuestions: boolean;
  shuffleOptions: boolean;
  durationMinutes: number;
  savedSession: QuizSession | null;
  history: HistoryEntry[];
  onChangeSubset: (subset: SubsetFilter) => void;
  onChangeMode: (mode: 'practice' | 'exam') => void;
  onToggleShuffleQuestions: (val: boolean) => void;
  onToggleShuffleOptions: (val: boolean) => void;
  onChangeDuration: (minutes: number) => void;
  onStartSession: () => void;
  onOpenStudyReview: () => void;
  onResumeSession: () => void;
  onDiscardSession: () => void;
  onClearHistory: () => void;
};

const DURATION_OPTIONS = [
  { value: 0, label: 'Tanpa Batas' },
  { value: 30, label: '30 Menit' },
  { value: 45, label: '45 Menit' },
  { value: 60, label: '60 Menit' },
  { value: 70, label: '70 Menit' },
  { value: 75, label: '75 Menit' },
  { value: 90, label: '90 Menit' }
];

export function LobbyView({
  dataset,
  filteredCount,
  activeSubset,
  sessionMode,
  shuffleQuestions,
  shuffleOptions,
  durationMinutes,
  savedSession,
  history,
  onChangeSubset,
  onChangeMode,
  onToggleShuffleQuestions,
  onToggleShuffleOptions,
  onChangeDuration,
  onStartSession,
  onOpenStudyReview,
  onResumeSession,
  onDiscardSession,
  onClearHistory
}: LobbyViewProps) {
  const poolQuestions =
    activeSubset === 'all'
      ? dataset.questions
      : dataset.questions.filter((q) => q.type === activeSubset);

  const typeCounts: Record<QuestionType, number> = { pg: 0, pgk: 0, kategori: 0 };
  poolQuestions.forEach((q) => {
    typeCounts[q.type] += 1;
  });

  const fullTypeCounts: Record<QuestionType, number> = { pg: 0, pgk: 0, kategori: 0 };
  dataset.questions.forEach((q) => {
    fullTypeCounts[q.type] += 1;
  });

  const datasetHistory = history.filter((h) => h.datasetId === dataset.id).slice(0, 4);

  const savedAnsweredCount = savedSession
    ? savedSession.questions.filter((q) => isQuestionAnswered(q, savedSession.answers[q.id])).length
    : 0;
  const savedPercent =
    savedSession && savedSession.questions.length > 0
      ? Math.round((savedAnsweredCount / savedSession.questions.length) * 100)
      : 0;

  return (
    <motion.section
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22 }}
      className="flex min-w-0 flex-col gap-6"
    >
      {/* Hero Header */}
      <div className="max-w-3xl">
        <span className="font-mono-meta mb-2 inline-flex items-center gap-1.5 rounded-full border border-[var(--border-color)] bg-[var(--bg-surface)] px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-wider text-[var(--text-secondary)]">
          <Sparkles className="h-3 w-3 text-[var(--blue-text)]" />
          {dataset.subtitle}
        </span>
        <h1 className="font-serif-editorial m-0 mb-2 text-[clamp(26px,4vw,38px)] font-semibold leading-tight tracking-tight text-[var(--text-primary)]">
          {dataset.title}
        </h1>
        <p className="m-0 break-words text-sm text-[var(--text-secondary)]">{dataset.sourceLabel}</p>
      </div>

      {/* Bento Grid */}
      <div className="grid min-w-0 grid-cols-1 items-start gap-5 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
        {/* Saved Session Banner */}
        {savedSession && !savedSession.submitted && (
          <div className="col-span-full flex min-w-0 flex-col justify-between gap-4 rounded-xl border border-[var(--blue-border)] bg-[var(--bg-surface)] p-4 shadow-2xs sm:flex-row sm:items-center sm:p-5">
            <div className="min-w-0 flex-1">
              <span className="font-mono-meta inline-flex items-center rounded-full bg-[var(--blue-bg)] px-2.5 py-0.5 text-[10.5px] font-semibold uppercase tracking-wider text-[var(--blue-text)]">
                Progres Tersimpan
              </span>
              <h2 className="mt-2 text-base font-semibold text-[var(--text-primary)]">
                Lanjutkan: {savedSession.datasetTitle}
              </h2>
              <p className="mt-1 text-xs text-[var(--text-secondary)]">
                {savedSession.mode === 'exam' ? 'Mode Ujian' : 'Mode Latihan'} · {savedAnsweredCount} dari{' '}
                {savedSession.questions.length} soal terjawab ({savedPercent}%)
              </p>
              <div className="mt-2.5 h-1.5 w-full max-w-sm overflow-hidden rounded-full bg-[var(--bg-muted)]">
                <div
                  className="h-full rounded-full bg-[var(--blue-text)] transition-all"
                  style={{ width: `${savedPercent}%` }}
                />
              </div>
            </div>
            <div className="flex shrink-0 flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={onResumeSession}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[var(--accent-dark)] px-4 py-2.5 text-sm font-semibold text-[var(--accent-fg)] transition hover:opacity-90 sm:flex-initial"
              >
                <Play className="h-4 w-4" />
                <span>Lanjutkan</span>
              </button>
              <button
                type="button"
                onClick={onDiscardSession}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[var(--border-color)] bg-[var(--bg-subtle)] px-3 py-2.5 text-sm font-medium text-[var(--text-secondary)] transition hover:bg-[var(--bg-muted)] hover:text-[var(--text-primary)]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Hapus Sesi</span>
              </button>
            </div>
          </div>
        )}

        {/* Session Configuration Card */}
        <div className="min-w-0 rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-5 shadow-2xs sm:p-7">
          <div className="mb-4 flex items-center justify-between gap-3">
            <h2 className="m-0 text-[17px] font-semibold tracking-tight text-[var(--text-primary)]">
              Konfigurasi Sesi
            </h2>
            <span className="font-mono-meta rounded-full border border-[var(--border-color)] bg-[var(--bg-subtle)] px-2.5 py-0.5 text-xs text-[var(--text-secondary)]">
              {filteredCount} Butir Soal
            </span>
          </div>

          {/* Mode Selector */}
          <div className="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => onChangeMode('practice')}
              aria-pressed={sessionMode === 'practice'}
              className={cn(
                'flex flex-col rounded-xl border p-4 text-left transition',
                sessionMode === 'practice'
                  ? 'border-[var(--accent-dark)] bg-[var(--bg-surface)] ring-1 ring-[var(--accent-dark)]'
                  : 'border-[var(--border-color)] bg-[var(--bg-subtle)] hover:border-[var(--border-strong)]'
              )}
            >
              <div className="mb-2 flex w-full flex-wrap items-center justify-between gap-2">
                <span className="text-sm font-semibold text-[var(--text-primary)]">Mode Latihan</span>
                <span className="rounded-full bg-[var(--green-bg)] px-2.5 py-0.5 text-[10.5px] font-semibold uppercase tracking-wide text-[var(--green-text)]">
                  Validasi Instan
                </span>
              </div>
              <p className="m-0 text-[13px] leading-snug text-[var(--text-secondary)]">
                Cek jawaban langsung per soal beserta kunci, rumus, dan pembahasan lengkap.
              </p>
            </button>

            <button
              type="button"
              onClick={() => onChangeMode('exam')}
              aria-pressed={sessionMode === 'exam'}
              className={cn(
                'flex flex-col rounded-xl border p-4 text-left transition',
                sessionMode === 'exam'
                  ? 'border-[var(--accent-dark)] bg-[var(--bg-surface)] ring-1 ring-[var(--accent-dark)]'
                  : 'border-[var(--border-color)] bg-[var(--bg-subtle)] hover:border-[var(--border-strong)]'
              )}
            >
              <div className="mb-2 flex w-full flex-wrap items-center justify-between gap-2">
                <span className="text-sm font-semibold text-[var(--text-primary)]">Mode Ujian PSAS</span>
                <span className="rounded-full bg-[var(--yellow-bg)] px-2.5 py-0.5 text-[10.5px] font-semibold uppercase tracking-wide text-[var(--yellow-text)]">
                  Timer &amp; Skor
                </span>
              </div>
              <p className="m-0 text-[13px] leading-snug text-[var(--text-secondary)]">
                Simulasi ujian sesungguhnya. Validasi penuh tampil setelah seluruh jawaban dikumpulkan.
              </p>
            </button>
          </div>

          {/* Subset Filter Chips */}
          <div
            role="group"
            aria-label="Pilih tipe soal"
            className="mb-4 flex flex-wrap items-center gap-2 rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-3"
          >
            <span className="font-mono-meta mr-1 text-[11px] font-medium uppercase tracking-wider text-[var(--text-secondary)]">
              Cakupan:
            </span>
            {(['all', 'pg', 'pgk', 'kategori'] as SubsetFilter[]).map((sub) => {
              const count = sub === 'all' ? dataset.questions.length : fullTypeCounts[sub];
              const disabled = sub !== 'all' && count === 0;
              const active = activeSubset === sub;
              return (
                <button
                  key={sub}
                  type="button"
                  disabled={disabled}
                  onClick={() => onChangeSubset(sub)}
                  className={cn(
                    'rounded-full border px-3 py-1 text-xs font-medium transition disabled:cursor-not-allowed disabled:opacity-40',
                    active
                      ? 'border-[var(--accent-dark)] bg-[var(--accent-dark)] text-[var(--accent-fg)]'
                      : 'border-[var(--border-color)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  )}
                >
                  {SUBSET_LABELS[sub]} ({count})
                </button>
              );
            })}
          </div>

          {/* Toggles & Duration */}
          <div className="mb-5 flex flex-wrap items-center gap-x-5 gap-y-3 rounded-xl border border-[var(--border-color)] bg-[var(--bg-subtle)] p-3.5">
            <label className="inline-flex cursor-pointer items-center gap-2 text-[13.5px] text-[var(--text-body)] select-none">
              <input
                type="checkbox"
                checked={shuffleQuestions}
                onChange={(e) => onToggleShuffleQuestions(e.target.checked)}
                className="h-4 w-4 rounded accent-[var(--accent-dark)]"
              />
              <Shuffle className="h-3.5 w-3.5 text-[var(--text-secondary)]" />
              <span>Acak urutan soal</span>
            </label>

            <label className="inline-flex cursor-pointer items-center gap-2 text-[13.5px] text-[var(--text-body)] select-none">
              <input
                type="checkbox"
                checked={shuffleOptions}
                onChange={(e) => onToggleShuffleOptions(e.target.checked)}
                className="h-4 w-4 rounded accent-[var(--accent-dark)]"
              />
              <span>Acak opsi pilihan ganda</span>
            </label>

            <div
              className={cn(
                'flex w-full items-center justify-between gap-2 text-[13px] text-[var(--text-secondary)] sm:ml-auto sm:w-auto sm:justify-start',
                sessionMode !== 'exam' && 'pointer-events-none opacity-45'
              )}
            >
              <label htmlFor="examDurationSelect" className="inline-flex items-center gap-1.5">
                <Timer className="h-3.5 w-3.5" />
                <span>Durasi</span>
              </label>
              <select
                id="examDurationSelect"
                value={durationMinutes}
                onChange={(e) => onChangeDuration(Number(e.target.value))}
                className="rounded-md border border-[var(--border-color)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-[13px] font-medium text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-dark)]"
              >
                {DURATION_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Primary Action Buttons */}
          <div className="flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onOpenStudyReview}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface)] px-4 py-3 text-sm font-semibold text-[var(--text-primary)] transition hover:bg-[var(--bg-muted)] sm:w-auto"
            >
              <BookOpenCheck className="h-4 w-4" />
              <span>Lihat Kunci &amp; Cara</span>
            </button>
            <button
              type="button"
              onClick={onStartSession}
              disabled={filteredCount === 0}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[var(--accent-dark)] px-5 py-3 text-sm font-semibold text-[var(--accent-fg)] shadow-xs transition hover:opacity-90 disabled:opacity-45 sm:w-auto"
            >
              <span>Mulai Sesi Sekarang</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Composition, Instructions & History Card */}
        <div className="min-w-0 rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-5 shadow-2xs sm:p-7">
          <h2 className="m-0 text-[17px] font-semibold tracking-tight text-[var(--text-primary)]">
            Komposisi &amp; Petunjuk
          </h2>

          <div className="mt-3.5 grid grid-cols-3 gap-2.5">
            {[
              { label: 'Pilihan Ganda', val: typeCounts.pg },
              { label: 'PG Kompleks', val: typeCounts.pgk },
              { label: 'Matriks / BS', val: typeCounts.kategori }
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-lg border border-[var(--border-color)] bg-[var(--bg-subtle)] p-2.5 sm:p-3"
              >
                <div className="font-mono-meta text-lg font-semibold text-[var(--text-primary)] sm:text-xl">
                  {item.val}
                </div>
                <div className="mt-0.5 text-[11px] leading-tight text-[var(--text-secondary)] sm:text-xs">
                  {item.label}
                </div>
              </div>
            ))}
          </div>

          <div className="my-5 h-px bg-[var(--border-color)]" />

          <h3 className="font-mono-meta mb-2 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
            Ketentuan Pengerjaan
          </h3>
          <ul className="m-0 list-disc space-y-1.5 pl-4 text-[13.5px] leading-relaxed text-[var(--text-body)]">
            {dataset.instructions.map((line, i) => (
              <li key={i}>{line}</li>
            ))}
          </ul>

          {dataset.keyNote && (
            <div className="mt-4 flex items-start gap-2 rounded-lg border border-[var(--border-color)] bg-[var(--bg-subtle)] p-3 text-[12.5px] leading-relaxed text-[var(--text-secondary)]">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--green-text)]" />
              <span>{dataset.keyNote}</span>
            </div>
          )}

          {datasetHistory.length > 0 && (
            <>
              <div className="my-5 h-px bg-[var(--border-color)]" />
              <div className="mb-2.5 flex items-center justify-between gap-2">
                <h3 className="font-mono-meta m-0 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                  <History className="h-3.5 w-3.5" />
                  <span>Riwayat Skor Terakhir</span>
                </h3>
                <button
                  type="button"
                  onClick={onClearHistory}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[var(--text-secondary)] underline underline-offset-2 transition hover:text-[var(--text-primary)]"
                >
                  <Trash2 className="h-3 w-3" />
                  <span>Bersihkan</span>
                </button>
              </div>
              <div className="flex flex-col gap-2">
                {datasetHistory.map((h, i) => {
                  const badgeTone =
                    h.score >= 80
                      ? 'bg-[var(--green-bg)] text-[var(--green-text)]'
                      : h.score >= 60
                        ? 'bg-[var(--yellow-bg)] text-[var(--yellow-text)]'
                        : 'bg-[var(--red-bg)] text-[var(--red-text)]';
                  return (
                    <div
                      key={`${h.dateLabel}-${i}`}
                      className="flex items-center justify-between gap-2 rounded-lg border border-[var(--border-color)] bg-[var(--bg-subtle)] px-3 py-2 text-xs"
                    >
                      <span className="truncate text-[var(--text-body)]">
                        {h.dateLabel} · {h.modeLabel} ({h.totalQuestions} soal)
                      </span>
                      <span
                        className={cn(
                          'font-mono-meta shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-semibold',
                          badgeTone
                        )}
                      >
                        {h.score}
                      </span>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </div>
    </motion.section>
  );
}
