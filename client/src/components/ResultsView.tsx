import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Download,
  Maximize2,
  Printer,
  RotateCcw,
  Search,
  Sparkles,
  Target
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import type { Question, QuizSession } from '../types/quiz';
import { resolveAssetUrl } from '../utils/assetUrl';
import { cn } from '../utils/cn';
import {
  buildExportSummaryText,
  computeResults,
  formatCorrectKeyText,
  formatDuration,
  formatUserAnswerText,
  isTrustedDataset,
  TYPE_LABELS
} from '../utils/quizEngine';
import { MathSolutionCard } from './MathSolutionCard';
import { RichMathContent } from './RichMathContent';
import type { ZoomMediaPayload } from './ZoomModal';

type ReviewFilter = 'all' | 'wrong' | 'correct';

type ResultsViewProps = {
  session: QuizSession;
  reviewFilter: ReviewFilter;
  celebrateOnMount: boolean;
  onChangeReviewFilter: (filter: ReviewFilter) => void;
  onRetryWrong: (wrongQuestions: Question[]) => void;
  onBackToLobby: () => void;
  onZoomMedia: (media: ZoomMediaPayload) => void;
};

function ScoreRing({ score }: { score: number }) {
  const radius = 46;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (Math.min(100, Math.max(0, score)) / 100) * circumference;
  const ringColor =
    score >= 85 ? 'var(--green-text)' : score >= 70 ? 'var(--blue-text)' : 'var(--red-text)';

  return (
    <div className="relative flex h-28 w-28 items-center justify-center">
      <svg className="h-full w-full -rotate-90" viewBox="0 0 112 112" aria-hidden="true">
        <circle
          cx="56"
          cy="56"
          r={radius}
          fill="none"
          stroke="var(--bg-muted)"
          strokeWidth="8"
        />
        <motion.circle
          cx="56"
          cy="56"
          r={radius}
          fill="none"
          stroke={ringColor}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        />
      </svg>
      <div className="font-mono-meta absolute text-3xl font-bold tracking-tight text-[var(--text-primary)]">
        {score}
      </div>
    </div>
  );
}

function ReviewChoices({ q, trusted }: { q: Question; trusted: boolean }) {
  if ((q.type === 'pg' || q.type === 'pgk') && Array.isArray(q.options)) {
    const expectedSet = new Set(
      q.type === 'pgk'
        ? Array.isArray(q.answer)
          ? q.answer
          : []
        : q.answer
          ? [String(q.answer)]
          : []
    );

    return (
      <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
        {q.options.map((opt) => {
          const isKey = expectedSet.has(opt.key);
          return (
            <div
              key={opt.key}
              className={cn(
                'flex min-w-0 items-center gap-2 rounded-lg border px-3 py-2 text-[13px]',
                isKey
                  ? 'border-[var(--green-border)] bg-[var(--green-bg)] font-semibold text-[var(--green-text)]'
                  : 'border-[var(--border-color)] bg-[var(--bg-subtle)] text-[var(--text-body)]'
              )}
            >
              <span
                className={cn(
                  'font-mono-meta shrink-0 rounded border px-1.5 py-0.5 text-[11px] font-semibold',
                  isKey
                    ? 'border-[var(--green-text)] bg-[var(--green-text)] text-white'
                    : 'border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-primary)]'
                )}
              >
                {opt.key}
              </span>
              <span className="min-w-0 flex-1">
                <RichMathContent text={opt.text} html={opt.html} trusted={trusted} as="span" />
              </span>
            </div>
          );
        })}
      </div>
    );
  }

  if (q.type === 'kategori' && Array.isArray(q.rows)) {
    return (
      <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
        {q.rows.map((row, idx) => {
          const isBenar = row.answer === 'Benar' || row.answer === 'Tepat' || row.answer === 'Sesuai';
          return (
            <div
              key={row.id}
              className={cn(
                'flex min-w-0 items-start gap-2 rounded-lg border px-3 py-2 text-[13px]',
                isBenar
                  ? 'border-[var(--green-border)] bg-[var(--green-bg)] font-semibold text-[var(--green-text)]'
                  : 'border-[var(--border-color)] bg-[var(--bg-subtle)] text-[var(--text-body)]'
              )}
            >
              <span
                className={cn(
                  'font-mono-meta shrink-0 rounded border px-1.5 py-0.5 text-[11px] font-semibold',
                  isBenar
                    ? 'border-[var(--green-text)] bg-[var(--green-text)] text-white'
                    : 'border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-primary)]'
                )}
              >
                {idx + 1}. {row.answer}
              </span>
              <span className="min-w-0 flex-1">
                <RichMathContent text={row.text} html={row.html} trusted={trusted} as="span" />
              </span>
            </div>
          );
        })}
      </div>
    );
  }

  return null;
}

export function ResultsView({
  session,
  reviewFilter,
  celebrateOnMount,
  onChangeReviewFilter,
  onRetryWrong,
  onBackToLobby,
  onZoomMedia
}: ResultsViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const isStudy = Boolean(session.isStudyMode);
  const trusted = isTrustedDataset(session.datasetId);

  const stats = useMemo(() => computeResults(session), [session]);

  useEffect(() => {
    if (!celebrateOnMount || isStudy || stats.score100 < 80) return;
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    let cancelled = false;
    import('canvas-confetti')
      .then((mod) => {
        if (cancelled) return;
        const fire = mod.default;
        fire({
          particleCount: 70,
          spread: 65,
          origin: { y: 0.65 }
        });
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [celebrateOnMount, isStudy, stats.score100]);

  const sortedTopics = useMemo(
    () =>
      Object.entries(stats.byTopic).sort(
        (a, b) => a[1].earned / a[1].max - b[1].earned / b[1].max
      ),
    [stats.byTopic]
  );

  const wrongQuestions = useMemo(
    () => stats.evaluated.filter((item) => item.ev.status !== 'correct').map((item) => item.q),
    [stats.evaluated]
  );

  const filteredList = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return stats.evaluated.filter(({ q, ev }) => {
      if (!isStudy) {
        if (reviewFilter === 'wrong' && ev.status === 'correct') return false;
        if (reviewFilter === 'correct' && ev.status !== 'correct') return false;
      }
      if (query) {
        const optionText = (q.options || []).map((o) => o.text).join(' ');
        const rowText = (q.rows || []).map((r) => r.text).join(' ');
        const solText = q.solution
          ? [
              q.solution.summary,
              q.solution.concept,
              q.solution.formulaTitle,
              q.solution.formula,
              ...(q.solution.known || []),
              ...(q.solution.legend || []),
              ...(q.solution.steps || []),
              q.solution.note
            ]
              .filter(Boolean)
              .join(' ')
          : '';
        const hay = `${q.topic || ''} ${q.genre || ''} ${q.passage || ''} ${q.prompt} ${optionText} ${rowText} ${q.explanation || ''} ${solText}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });
  }, [stats.evaluated, isStudy, reviewFilter, searchQuery]);

  const handleExport = () => {
    const content = buildExportSummaryText(session);
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `hasil-kelas${session.grade}-${session.datasetId}-${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const predicate =
    stats.score100 >= 85
      ? { label: 'Sangat Baik', tone: 'bg-[var(--green-bg)] text-[var(--green-text)]' }
      : stats.score100 >= 70
        ? { label: 'Cukup Baik', tone: 'bg-[var(--blue-bg)] text-[var(--blue-text)]' }
        : { label: 'Perlu Penguatan', tone: 'bg-[var(--red-bg)] text-[var(--red-text)]' };

  return (
    <motion.section
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="flex min-w-0 flex-col gap-6"
    >
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="min-w-0">
          <span className="font-mono-meta mb-1.5 inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-[var(--text-secondary)]">
            {isStudy ? (
              <>
                <Sparkles className="h-3.5 w-3.5 text-[var(--blue-text)]" />
                MODE PEMBAHASAN &amp; KUNCI JAWABAN
              </>
            ) : (
              <>
                <Target className="h-3.5 w-3.5 text-[var(--green-text)]" />
                LAPORAN VALIDASI JAWABAN
              </>
            )}
          </span>
          <h1 className="font-serif-editorial m-0 mb-1.5 text-[clamp(24px,3.6vw,34px)] font-semibold leading-tight text-[var(--text-primary)]">
            {isStudy ? `${session.datasetTitle} — Kunci & Pembahasan` : session.datasetTitle}
          </h1>
          <p className="m-0 text-sm text-[var(--text-secondary)]">
            {isStudy
              ? `Mode Pembahasan Lengkap · ${session.questions.length} Soal · Lengkap dengan Kunci & Cara`
              : `${session.mode === 'exam' ? 'Mode Ujian' : 'Mode Latihan'} · Durasi ${formatDuration(session.elapsedSeconds)} · ${session.questions.length} Soal`}
          </p>
        </div>

        <div className="no-print flex flex-wrap gap-2">
          {!isStudy && wrongQuestions.length > 0 && (
            <button
              type="button"
              onClick={() => onRetryWrong(wrongQuestions)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] transition hover:bg-[var(--bg-muted)] sm:text-sm"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Latih Ulang ({wrongQuestions.length})</span>
            </button>
          )}
          <button
            type="button"
            onClick={handleExport}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] transition hover:bg-[var(--bg-muted)] sm:text-sm"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Unduh TXT</span>
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] transition hover:bg-[var(--bg-muted)] sm:text-sm"
          >
            <Printer className="h-3.5 w-3.5" />
            <span>Cetak / PDF</span>
          </button>
          <button
            type="button"
            onClick={onBackToLobby}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent-dark)] px-4 py-2 text-xs font-semibold text-[var(--accent-fg)] transition hover:opacity-90 sm:text-sm"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{isStudy ? 'Kembali' : 'Ulangi Paket'}</span>
          </button>
        </div>
      </div>

      {/* Score Bento (Hidden in Study Mode) */}
      {!isStudy && (
        <div className="grid min-w-0 grid-cols-1 gap-4 lg:grid-cols-[240px_minmax(0,1fr)_minmax(0,1fr)]">
          {/* Main Score Ring Card */}
          <div className="flex flex-col items-center justify-center rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6 text-center shadow-2xs">
            <span className="font-mono-meta mb-3 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
              Skor Akhir
            </span>
            <ScoreRing score={stats.score100} />
            <span
              className={cn(
                'mt-3 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide',
                predicate.tone
              )}
            >
              {predicate.label}
            </span>
            <p className="mt-2.5 text-xs text-[var(--text-secondary)]">
              Poin terakumulasi: {stats.totalPoints} / {stats.maxPoints}
            </p>
          </div>

          {/* Summary & Accuracy by Type */}
          <div className="min-w-0 rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-5 shadow-2xs">
            <h2 className="m-0 mb-3 text-base font-semibold text-[var(--text-primary)]">
              Ringkasan Jawaban
            </h2>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {[
                { label: 'Benar Penuh', val: stats.correctCount },
                { label: 'Sebagian', val: stats.partialCount },
                { label: 'Salah', val: stats.wrongCount },
                { label: 'Kosong', val: stats.emptyCount }
              ].map((m) => (
                <div
                  key={m.label}
                  className="rounded-lg border border-[var(--border-color)] bg-[var(--bg-subtle)] p-2.5"
                >
                  <strong className="font-mono-meta block text-lg text-[var(--text-primary)]">
                    {m.val}
                  </strong>
                  <span className="text-[11px] text-[var(--text-secondary)]">{m.label}</span>
                </div>
              ))}
            </div>

            <div className="my-4 h-px bg-[var(--border-color)]" />

            <h3 className="font-mono-meta mb-2.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
              Akurasi per Tipe Soal
            </h3>
            <div className="flex flex-col gap-2.5">
              {Object.entries(stats.byType)
                .filter(([, v]) => v.max > 0)
                .map(([typeKey, v]) => {
                  const pct = Math.round((v.earned / v.max) * 100);
                  return (
                    <div key={typeKey} className="flex flex-col gap-1">
                      <div className="flex items-center justify-between text-xs text-[var(--text-body)]">
                        <span>{TYPE_LABELS[typeKey as keyof typeof TYPE_LABELS] || typeKey}</span>
                        <span className="font-mono-meta text-[var(--text-secondary)]">
                          {Number(v.earned.toFixed(1))}/{v.max} ({pct}%)
                        </span>
                      </div>
                      <div className="h-1.5 overflow-hidden rounded-full bg-[var(--bg-muted)]">
                        <div
                          className="h-full rounded-full bg-[var(--accent-dark)] transition-all"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>

          {/* Topic Analysis */}
          <div className="min-w-0 rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-5 shadow-2xs">
            <h2 className="m-0 text-base font-semibold text-[var(--text-primary)]">Analisis Materi</h2>
            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              Diurutkan dari topik yang perlu penguatan lebih.
            </p>
            <div className="mt-3 flex max-h-[220px] flex-col gap-2 overflow-y-auto pr-1">
              {sortedTopics.map(([topic, val]) => {
                const pct = Math.round((val.earned / val.max) * 100);
                const cls =
                  pct >= 80
                    ? 'bg-[var(--green-bg)] text-[var(--green-text)]'
                    : pct >= 50
                      ? 'bg-[var(--yellow-bg)] text-[var(--yellow-text)]'
                      : 'bg-[var(--red-bg)] text-[var(--red-text)]';
                return (
                  <div
                    key={topic}
                    className="flex items-center justify-between gap-2 rounded-lg border border-[var(--border-color)] bg-[var(--bg-subtle)] px-3 py-2 text-xs"
                  >
                    <span className="min-w-0 truncate text-[var(--text-body)]">{topic}</span>
                    <span
                      className={cn(
                        'font-mono-meta shrink-0 rounded-full px-2 py-0.5 text-[11px] font-semibold',
                        cls
                      )}
                    >
                      {pct}%
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Review Toolbar */}
      <div className="no-print flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <h2 className="font-serif-editorial m-0 text-2xl font-semibold text-[var(--text-primary)]">
          Pembahasan Lengkap
        </h2>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative min-w-[200px] flex-1 sm:flex-initial">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari topik atau kata..."
              className="w-full rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface)] py-1.5 pl-8 pr-3 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-dark)]"
            />
          </div>

          {!isStudy && (
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: 'all', label: 'Semua Soal' },
                  { id: 'wrong', label: 'Salah & Sebagian' },
                  { id: 'correct', label: 'Benar Penuh' }
                ] as { id: ReviewFilter; label: string }[]
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => onChangeReviewFilter(f.id)}
                  className={cn(
                    'rounded-full border px-3 py-1 text-xs font-medium transition',
                    reviewFilter === f.id
                      ? 'border-[var(--accent-dark)] bg-[var(--accent-dark)] text-[var(--accent-fg)]'
                      : 'border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  )}
                >
                  {f.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Review List */}
      <div className="flex min-w-0 flex-col gap-4">
        {filteredList.length === 0 ? (
          <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6 text-sm text-[var(--text-secondary)]">
            Tidak ada soal yang cocok dengan filter atau pencarian ini.
          </div>
        ) : (
          filteredList.map(({ q, idx, ev }) => {
            const imageUrl = trusted && q.image?.src ? resolveAssetUrl(q.image.src) : '';
            const statusBadge = isStudy
              ? { label: 'Kunci Terverifikasi', cls: 'bg-[var(--blue-bg)] text-[var(--blue-text)]' }
              : ev.status === 'correct'
                ? { label: 'Benar', cls: 'bg-[var(--green-bg)] text-[var(--green-text)]' }
                : ev.status === 'partial'
                  ? {
                      label: `Sebagian (${Math.round(ev.score * 100)}%)`,
                      cls: 'bg-[var(--yellow-bg)] text-[var(--yellow-text)]'
                    }
                  : ev.status === 'unanswered'
                    ? { label: 'Kosong', cls: 'bg-[var(--bg-muted)] text-[var(--text-secondary)]' }
                    : { label: 'Salah', cls: 'bg-[var(--red-bg)] text-[var(--red-text)]' };

            const showChoices =
              isStudy ||
              (trusted &&
                (Boolean(q.options?.some((o) => Boolean(o.html))) ||
                  q.type === 'pgk' ||
                  q.type === 'kategori'));

            return (
              <article
                key={q.id}
                className="print-card-avoid min-w-0 rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-4 shadow-2xs sm:p-6"
              >
                <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex min-w-0 flex-wrap items-center gap-1.5 sm:gap-2">
                    <span className="font-mono-meta rounded-md bg-[var(--accent-dark)] px-2.5 py-0.5 text-xs font-semibold text-[var(--accent-fg)]">
                      No. {idx + 1}
                    </span>
                    <span className="rounded-full bg-[var(--bg-muted)] px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-[var(--text-body)]">
                      {TYPE_LABELS[q.type]}
                    </span>
                    {q.topic && (
                      <span className="text-xs font-medium text-[var(--text-secondary)]">{q.topic}</span>
                    )}
                  </div>
                  <span
                    className={cn(
                      'rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide',
                      statusBadge.cls
                    )}
                  >
                    {statusBadge.label}
                  </span>
                </div>

                {q.passage && (
                  <div className="mb-4 rounded-lg border border-[var(--border-color)] border-l-3 border-l-[var(--accent-dark)] bg-[var(--bg-subtle)] p-3.5">
                    <div className="font-mono-meta mb-1.5 text-[10.5px] font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                      {q.genre === 'Puisi' ? 'Teks Puisi' : 'Teks Bacaan'}
                    </div>
                    <div
                      className={cn(
                        'print-full-passage whitespace-pre-line break-words [overflow-wrap:anywhere] text-[var(--text-body)]',
                        q.genre === 'Puisi' ? 'q-passage-poem' : 'q-passage-text'
                      )}
                    >
                      {q.passage}
                    </div>
                  </div>
                )}

                <div className="q-body-text min-w-0 font-medium text-[var(--text-primary)]">
                  <RichMathContent text={q.prompt} html={q.promptHtml} trusted={trusted} />
                </div>

                {imageUrl && q.image && (
                  <div className="mt-3">
                    <figure className="m-0 inline-flex max-w-full flex-col gap-1.5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-subtle)] p-2 sm:max-w-[400px]">
                      <div className="group relative overflow-hidden rounded-lg bg-white">
                        <img
                          src={imageUrl}
                          alt={q.image.alt || 'Ilustrasi soal'}
                          loading="lazy"
                          onClick={() =>
                            onZoomMedia({
                              kind: 'image',
                              src: imageUrl,
                              alt: q.image?.alt || 'Ilustrasi soal',
                              caption: q.image?.caption
                            })
                          }
                          className="block max-h-[260px] w-full cursor-zoom-in object-contain"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            onZoomMedia({
                              kind: 'image',
                              src: imageUrl,
                              alt: q.image?.alt || 'Ilustrasi soal',
                              caption: q.image?.caption
                            })
                          }
                          className="no-print absolute right-2 bottom-2 inline-flex items-center gap-1 rounded-md border border-neutral-200 bg-white/90 px-2 py-0.5 text-[10.5px] font-medium text-neutral-800"
                        >
                          <Maximize2 className="h-3 w-3" />
                          <span>Perbesar</span>
                        </button>
                      </div>
                      {q.image.caption && (
                        <figcaption className="font-mono-meta text-[11px] text-[var(--text-secondary)]">
                          {q.image.caption}
                        </figcaption>
                      )}
                    </figure>
                  </div>
                )}

                {showChoices && <ReviewChoices q={q} trusted={trusted} />}

                <div className="mt-3 flex flex-col gap-1 rounded-lg border border-[var(--border-color)] bg-[var(--bg-subtle)] px-3.5 py-2.5 text-[13px]">
                  {!isStudy && (
                    <div>
                      <strong className="text-[var(--text-primary)]">Jawaban kamu:</strong>{' '}
                      <span className="text-[var(--text-body)]">
                        {formatUserAnswerText(q, session.answers[q.id])}
                      </span>
                    </div>
                  )}
                  <div>
                    <strong className="text-[var(--text-primary)]">{formatCorrectKeyText(q)}</strong>
                  </div>
                </div>

                {trusted && q.solution ? (
                  <div className="mt-3 rounded-xl border border-[var(--border-color)] bg-[var(--bg-subtle)] p-3.5 sm:p-4">
                    <MathSolutionCard solution={q.solution} onZoom={onZoomMedia} />
                  </div>
                ) : (
                  q.explanation && (
                    <p className="mt-3 mb-0 text-[13.5px] leading-relaxed text-[var(--text-body)]">
                      {q.explanation}
                    </p>
                  )
                )}
              </article>
            );
          })
        )}
      </div>
    </motion.section>
  );
}
