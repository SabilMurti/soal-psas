import * as Dialog from '@radix-ui/react-dialog';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Eraser,
  Flag,
  Flame,
  LayoutGrid,
  Maximize2,
  Send,
  X
} from 'lucide-react';
import type { Question, QuestionAnswer, QuizSession } from '../types/quiz';
import { resolveAssetUrl } from '../utils/assetUrl';
import { cn } from '../utils/cn';
import {
  evaluateQuestion,
  formatCorrectKeyText,
  isQuestionAnswered,
  isQuestionComplete,
  isTrustedDataset,
  TYPE_LABELS
} from '../utils/quizEngine';
import { MathSolutionCard } from './MathSolutionCard';
import { RichMathContent } from './RichMathContent';
import type { ZoomMediaPayload } from './ZoomModal';

type SidebarFilter = 'all' | 'unanswered' | 'flagged';

type WorkspaceViewProps = {
  session: QuizSession;
  navHidden?: boolean;
  focusMode: boolean;
  passageExpanded: boolean;
  sidebarFilter: SidebarFilter;
  mobileDrawerOpen: boolean;
  practiceStreak: number;
  onTogglePassageExpanded: () => void;
  onChangeSidebarFilter: (filter: SidebarFilter) => void;
  onSetMobileDrawerOpen: (open: boolean) => void;
  onJumpToQuestion: (index: number) => void;
  onPrevQuestion: () => void;
  onNextQuestion: () => void;
  onToggleFlag: (questionId: string) => void;
  onSelectOption: (q: Question, key: string) => void;
  onSelectMatrix: (q: Question, rowId: string, colValue: string) => void;
  onCheckCurrent: () => void;
  onClearAnswer: () => void;
  onRequestFinish: () => void;
  onExitToLobby: () => void;
  onZoomMedia: (media: ZoomMediaPayload) => void;
};

function NavigatorPanelContent({
  session,
  sidebarFilter,
  onChangeSidebarFilter,
  onJumpToQuestion,
  onExitToLobby,
  onCloseDrawer
}: {
  session: QuizSession;
  sidebarFilter: SidebarFilter;
  onChangeSidebarFilter: (f: SidebarFilter) => void;
  onJumpToQuestion: (idx: number) => void;
  onExitToLobby: () => void;
  onCloseDrawer?: () => void;
}) {
  let answered = 0;
  let flagged = 0;
  let empty = 0;

  session.questions.forEach((item) => {
    if (isQuestionAnswered(item, session.answers[item.id])) answered += 1;
    else empty += 1;
    if (session.flagged[item.id]) flagged += 1;
  });

  const filteredIndexes = session.questions
    .map((item, idx) => ({ item, idx }))
    .filter(({ item }) => {
      const hasAns = isQuestionAnswered(item, session.answers[item.id]);
      const isFlag = Boolean(session.flagged[item.id]);
      if (sidebarFilter === 'unanswered' && hasAns) return false;
      if (sidebarFilter === 'flagged' && !isFlag) return false;
      return true;
    });

  return (
    <div className="flex flex-col">
      <div className="mb-4 flex items-center justify-between gap-2">
        <h2 className="m-0 text-[15px] font-semibold text-[var(--text-primary)]">Navigasi Soal</h2>
        {onCloseDrawer && (
          <button
            type="button"
            onClick={onCloseDrawer}
            aria-label="Tutup panel navigasi"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-color)] bg-[var(--bg-subtle)] text-[var(--text-body)]"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Mini Stats */}
      <div className="mb-3.5 grid grid-cols-3 gap-2">
        {[
          { label: 'Terjawab', val: answered },
          { label: 'Ragu', val: flagged },
          { label: 'Kosong', val: empty }
        ].map((st) => (
          <div
            key={st.label}
            className="rounded-lg border border-[var(--border-color)] bg-[var(--bg-subtle)] p-2 text-center"
          >
            <strong className="font-mono-meta block text-[15px] text-[var(--text-primary)]">
              {st.val}
            </strong>
            <span className="text-[11px] text-[var(--text-secondary)]">{st.label}</span>
          </div>
        ))}
      </div>

      {/* Filter Chips */}
      <div role="group" aria-label="Filter nomor soal" className="mb-3.5 flex flex-wrap gap-1.5">
        {(
          [
            { id: 'all', label: 'Semua' },
            { id: 'unanswered', label: 'Kosong' },
            { id: 'flagged', label: 'Ragu' }
          ] as { id: SidebarFilter; label: string }[]
        ).map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => onChangeSidebarFilter(f.id)}
            className={cn(
              'rounded-full border px-2.5 py-1 text-xs font-medium transition',
              sidebarFilter === f.id
                ? 'border-[var(--accent-dark)] bg-[var(--accent-dark)] text-[var(--accent-fg)]'
                : 'border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Number Grid */}
      <div className="mb-3.5 grid grid-cols-5 gap-1.5">
        {filteredIndexes.length === 0 ? (
          <span className="font-mono-meta col-span-5 py-2 text-xs text-[var(--text-secondary)]">
            Tidak ada soal pada filter ini.
          </span>
        ) : (
          filteredIndexes.map(({ item, idx }) => {
            const hasAns = isQuestionAnswered(item, session.answers[item.id]);
            const isFlag = Boolean(session.flagged[item.id]);
            const isRevealed =
              session.submitted || (session.mode === 'practice' && Boolean(session.checked[item.id]));
            const isCurrent = idx === session.currentIndex;

            let tone =
              'border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-body)]';
            if (isRevealed) {
              const ev = evaluateQuestion(item, session.answers[item.id]);
              if (ev.status === 'correct') {
                tone = 'border-[var(--green-border)] bg-[var(--green-bg)] text-[var(--green-text)]';
              } else if (ev.status === 'partial') {
                tone = 'border-[var(--yellow-border)] bg-[var(--yellow-bg)] text-[var(--yellow-text)]';
              } else {
                tone = 'border-[var(--red-border)] bg-[var(--red-bg)] text-[var(--red-text)]';
              }
            } else if (isFlag) {
              tone = 'border-[var(--yellow-border)] bg-[var(--yellow-bg)] text-[var(--yellow-text)]';
            } else if (hasAns) {
              tone = 'border-[var(--border-strong)] bg-[var(--bg-muted)] text-[var(--text-primary)]';
            }

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onJumpToQuestion(idx);
                  onCloseDrawer?.();
                }}
                className={cn(
                  'font-mono-meta h-9 rounded-md border text-[12.5px] font-medium transition hover:border-[var(--accent-dark)]',
                  tone,
                  isCurrent && 'border-[var(--accent-dark)] font-bold ring-2 ring-[var(--accent-dark)]/45'
                )}
              >
                {idx + 1}
              </button>
            );
          })
        )}
      </div>

      {/* Legend */}
      <div className="grid grid-cols-2 gap-x-2.5 gap-y-1.5 text-[11.5px] text-[var(--text-secondary)]">
        <span className="inline-flex items-center gap-1.5">
          <i className="inline-block h-2.5 w-2.5 rounded-xs border border-[var(--border-strong)] bg-[var(--bg-muted)]" />
          Terjawab
        </span>
        <span className="inline-flex items-center gap-1.5">
          <i className="inline-block h-2.5 w-2.5 rounded-xs border border-[var(--yellow-border)] bg-[var(--yellow-bg)]" />
          Ragu
        </span>
        <span className="inline-flex items-center gap-1.5">
          <i className="inline-block h-2.5 w-2.5 rounded-xs border border-[var(--green-border)] bg-[var(--green-bg)]" />
          Benar
        </span>
        <span className="inline-flex items-center gap-1.5">
          <i className="inline-block h-2.5 w-2.5 rounded-xs border border-[var(--red-border)] bg-[var(--red-bg)]" />
          Salah
        </span>
      </div>

      <div className="my-4 hidden h-px bg-[var(--border-color)] lg:block" />

      {/* Keyboard Shortcuts (desktop only) */}
      <div className="hidden flex-col gap-1.5 lg:flex">
        <div className="font-mono-meta mb-1 text-[10.5px] font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
          Pintasan Keyboard
        </div>
        {[
          { label: 'Pindah soal', keys: ['←', '→'] },
          { label: 'Pilih PG/PGK', keys: ['A–E'] },
          { label: 'Tandai ragu', keys: ['F'] },
          { label: 'Cek jawaban', keys: ['Enter'] },
          { label: 'Hide navigasi', keys: ['H'] }
        ].map((sc) => (
          <div
            key={sc.label}
            className="flex items-center justify-between text-xs text-[var(--text-secondary)]"
          >
            <span>{sc.label}</span>
            <span className="flex items-center gap-1">
              {sc.keys.map((k) => (
                <kbd
                  key={k}
                  className="font-mono-meta rounded border border-[var(--border-color)] bg-[var(--bg-canvas)] px-1.5 py-0.5 text-[10.5px] text-[var(--text-primary)]"
                >
                  {k}
                </kbd>
              ))}
            </span>
          </div>
        ))}
      </div>

      <div className="my-4 h-px bg-[var(--border-color)]" />

      <button
        type="button"
        onClick={() => {
          onCloseDrawer?.();
          onExitToLobby();
        }}
        className="w-full rounded-lg border border-[var(--border-color)] bg-[var(--bg-subtle)] px-3 py-2 text-xs font-semibold text-[var(--text-secondary)] transition hover:bg-[var(--bg-muted)] hover:text-[var(--text-primary)]"
      >
        Kembali ke Pengaturan
      </button>
    </div>
  );
}

export function WorkspaceView({
  session,
  navHidden = false,
  focusMode,
  passageExpanded,
  sidebarFilter,
  mobileDrawerOpen,
  practiceStreak,
  onTogglePassageExpanded,
  onChangeSidebarFilter,
  onSetMobileDrawerOpen,
  onJumpToQuestion,
  onPrevQuestion,
  onNextQuestion,
  onToggleFlag,
  onSelectOption,
  onSelectMatrix,
  onCheckCurrent,
  onClearAnswer,
  onRequestFinish,
  onExitToLobby,
  onZoomMedia
}: WorkspaceViewProps) {
  const q = session.questions[session.currentIndex];
  const total = session.questions.length;
  const userAns: QuestionAnswer = session.answers[q.id];
  const trusted = isTrustedDataset(session.datasetId);
  const isRevealed = session.submitted || (session.mode === 'practice' && Boolean(session.checked[q.id]));
  const isFlagged = Boolean(session.flagged[q.id]);
  const answeredTotal = session.questions.filter((item) =>
    isQuestionAnswered(item, session.answers[item.id])
  ).length;
  const hasAnswer = isQuestionAnswered(q, userAns);
  const isComplete = isQuestionComplete(q, userAns);
  const showCheckBtn = session.mode === 'practice' && !session.submitted && !session.checked[q.id];
  const canCheck = showCheckBtn && isComplete;
  const showClearBtn = !isRevealed && hasAnswer;
  const progressPct = Math.round(((session.currentIndex + 1) / total) * 100);

  const evalResult = isRevealed ? evaluateQuestion(q, userAns) : null;
  const imageUrl = trusted && q.image?.src ? resolveAssetUrl(q.image.src) : '';

  return (
    <section className="pb-24 lg:pb-0">
      <div
        className={cn(
          'grid min-w-0 grid-cols-1 items-start gap-6',
          focusMode
            ? 'lg:grid-cols-[minmax(0,820px)] lg:justify-center'
            : 'lg:grid-cols-[minmax(0,1fr)_300px]'
        )}
      >
        {/* Main Question Column */}
        <div className="flex min-w-0 flex-col gap-4">
          {/* Progress Strip */}
          <div className="min-w-0 rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] px-4 py-3 shadow-2xs">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono-meta text-xs text-[var(--text-secondary)]">
                Soal {session.currentIndex + 1} dari {total} · Terjawab {answeredTotal}/{total}
              </span>
              <div className="flex items-center gap-2">
                {session.mode === 'practice' && practiceStreak >= 2 && (
                  <span className="font-mono-meta inline-flex items-center gap-1 rounded-full border border-[var(--yellow-border)] bg-[var(--yellow-bg)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--yellow-text)]">
                    <Flame className="h-3 w-3" />
                    {practiceStreak} beruntun
                  </span>
                )}
                <span
                  className={cn(
                    'rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide',
                    session.mode === 'exam'
                      ? 'bg-[var(--yellow-bg)] text-[var(--yellow-text)]'
                      : 'bg-[var(--green-bg)] text-[var(--green-text)]'
                  )}
                >
                  {session.mode === 'exam' ? 'Mode Ujian' : 'Mode Latihan'}
                </span>
              </div>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-muted)]">
              <motion.div
                className="h-full rounded-full bg-[var(--accent-dark)]"
                initial={false}
                animate={{ width: `${progressPct}%` }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>
          </div>

          {/* Question Card */}
          <motion.article
            key={q.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.18 }}
            className="min-w-0 rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-4 shadow-2xs sm:p-7"
          >
            {/* Card Header */}
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex min-w-0 flex-wrap items-center gap-1.5 sm:gap-2">
                <span className="font-mono-meta rounded-md bg-[var(--accent-dark)] px-2.5 py-1 text-xs font-semibold text-[var(--accent-fg)]">
                  No. {session.currentIndex + 1}
                  {q.number !== session.currentIndex + 1 ? ` (#${q.number})` : ''}
                </span>
                <span className="rounded-full bg-[var(--bg-muted)] px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-[var(--text-body)]">
                  {TYPE_LABELS[q.type]}
                </span>
                {q.genre && (
                  <span className="rounded-full bg-[var(--blue-bg)] px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-[var(--blue-text)]">
                    {q.genre}
                  </span>
                )}
                {q.topic && (
                  <span className="text-xs font-medium text-[var(--text-secondary)]">{q.topic}</span>
                )}
              </div>

              <button
                type="button"
                onClick={() => onToggleFlag(q.id)}
                title="Tandai ragu-ragu (F)"
                className={cn(
                  'inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition',
                  isFlagged
                    ? 'border-[var(--yellow-border)] bg-[var(--yellow-bg)] text-[var(--yellow-text)]'
                    : 'border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:bg-[var(--bg-muted)] hover:text-[var(--text-primary)]'
                )}
              >
                <Flag className={cn('h-3.5 w-3.5', isFlagged && 'fill-current')} />
                <span>{isFlagged ? 'Ditandai Ragu' : 'Ragu-ragu'}</span>
              </button>
            </div>

            {/* Reading Passage */}
            {q.passage && (
              <div className="mb-5 rounded-lg border border-[var(--border-color)] border-l-3 border-l-[var(--accent-dark)] bg-[var(--bg-subtle)] p-3.5 sm:p-4">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="font-mono-meta text-[11px] font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                    {q.genre === 'Puisi' ? 'Teks Puisi' : 'Teks Bacaan'}
                  </span>
                  <button
                    type="button"
                    onClick={onTogglePassageExpanded}
                    className="no-print text-xs font-medium text-[var(--text-secondary)] underline underline-offset-2 hover:text-[var(--text-primary)]"
                  >
                    {passageExpanded ? 'Ringkas Tampilan' : 'Perluas Bacaan'}
                  </button>
                </div>
                <div
                  className={cn(
                    'whitespace-pre-line break-words [overflow-wrap:anywhere] text-[var(--text-body)]',
                    q.genre === 'Puisi' ? 'q-passage-poem' : 'q-passage-text',
                    !passageExpanded && 'max-h-[290px] overflow-y-auto pr-1.5'
                  )}
                >
                  {q.passage}
                </div>
              </div>
            )}

            {/* Prompt */}
            <div className="q-body-text mb-5 min-w-0 font-medium text-[var(--text-primary)]">
              <RichMathContent text={q.prompt} html={q.promptHtml} trusted={trusted} />
            </div>

            {/* Illustration Image */}
            {imageUrl && q.image && (
              <div className="mb-5">
                <figure className="m-0 inline-flex max-w-full flex-col gap-2 rounded-xl border border-[var(--border-color)] bg-[var(--bg-subtle)] p-2.5 sm:max-w-[440px]">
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
                      className="block max-h-[300px] w-full cursor-zoom-in object-contain"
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
                      aria-label="Perbesar ilustrasi"
                      className="absolute right-2 bottom-2 inline-flex items-center gap-1 rounded-md border border-neutral-200 bg-white/92 px-2 py-1 text-[11px] font-medium text-neutral-800 shadow-xs backdrop-blur-xs transition sm:opacity-85 sm:group-hover:opacity-100"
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

            {/* Interactive Answer Area */}
            {(q.type === 'pg' || q.type === 'pgk') && q.options && (
              <div className="min-w-0">
                {q.type === 'pgk' && (
                  <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-secondary)]">
                    <span>Pilih lebih dari satu jawaban yang benar</span>
                    <span className="font-mono-meta rounded-full bg-[var(--bg-muted)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--text-primary)]">
                      Terpilih: {Array.isArray(userAns) ? userAns.length : 0}
                    </span>
                  </div>
                )}

                <div className="flex flex-col gap-2.5">
                  {q.options.map((opt) => {
                    const selectedSet = new Set(
                      q.type === 'pgk'
                        ? Array.isArray(userAns)
                          ? userAns
                          : []
                        : typeof userAns === 'string' && userAns
                          ? [userAns]
                          : []
                    );
                    const expectedSet = new Set(
                      q.type === 'pgk'
                        ? Array.isArray(q.answer)
                          ? q.answer
                          : []
                        : q.answer
                          ? [String(q.answer)]
                          : []
                    );
                    const isSelected = selectedSet.has(opt.key);
                    const isExpected = expectedSet.has(opt.key);

                    let stateTone =
                      'border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-body)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-subtle)]';
                    let keyTone =
                      'border-[var(--border-color)] bg-[var(--bg-subtle)] text-[var(--text-primary)]';
                    let statusTag: string | null = null;

                    if (isRevealed) {
                      if (isSelected && isExpected) {
                        stateTone =
                          'border-[var(--green-border)] bg-[var(--green-bg)] text-[var(--green-text)]';
                        keyTone = 'border-[var(--green-text)] bg-[var(--green-text)] text-white';
                        statusTag = 'Benar';
                      } else if (isSelected && !isExpected) {
                        stateTone =
                          'border-[var(--red-border)] bg-[var(--red-bg)] text-[var(--red-text)]';
                        keyTone = 'border-[var(--red-text)] bg-[var(--red-text)] text-white';
                        statusTag = 'Keliru';
                      } else if (!isSelected && isExpected) {
                        stateTone =
                          'border-[var(--blue-border)] bg-[var(--blue-bg)] text-[var(--blue-text)]';
                        keyTone = 'border-[var(--blue-text)] bg-[var(--blue-text)] text-white';
                        statusTag = 'Kunci';
                      }
                    } else if (isSelected) {
                      stateTone =
                        'border-[var(--accent-dark)] bg-[var(--bg-subtle)] text-[var(--text-primary)] ring-1 ring-[var(--accent-dark)]';
                      keyTone =
                        'border-[var(--accent-dark)] bg-[var(--accent-dark)] text-[var(--accent-fg)]';
                    }

                    return (
                      <button
                        key={opt.key}
                        type="button"
                        disabled={isRevealed}
                        onClick={() => onSelectOption(q, opt.key)}
                        className={cn(
                          'q-option-text flex w-full min-w-0 items-start gap-3 rounded-xl border px-3.5 py-3 text-left transition active:scale-[0.995] disabled:cursor-default sm:px-4',
                          stateTone
                        )}
                      >
                        <span
                          className={cn(
                            'font-mono-meta mt-0.5 grid h-6.5 w-6.5 shrink-0 place-items-center rounded-md border text-xs font-semibold transition',
                            keyTone
                          )}
                        >
                          {opt.key}
                        </span>
                        <span className="min-w-0 flex-1">
                          <RichMathContent text={opt.text} html={opt.html} trusted={trusted} as="span" />
                        </span>
                        {statusTag && (
                          <span
                            className={cn(
                              'font-mono-meta shrink-0 rounded border px-1.5 py-0.5 text-[10.5px] font-semibold bg-[var(--bg-surface)]/90',
                              statusTag === 'Benar'
                                ? 'border-[var(--green-border)] text-[var(--green-text)]'
                                : statusTag === 'Keliru'
                                  ? 'border-[var(--red-border)] text-[var(--red-text)]'
                                  : 'border-[var(--blue-border)] text-[var(--blue-text)]'
                            )}
                          >
                            {statusTag}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Matrix / Kategori Answer Area: Mobile Stacked Cards + Desktop Table */}
            {q.type === 'kategori' && q.rows && q.columns && (
              <div className="min-w-0">
                {/* Mobile Stacked Cards */}
                <div className="flex flex-col gap-3 sm:hidden">
                  {q.rows.map((row, rIdx) => {
                    const ansObj =
                      userAns && typeof userAns === 'object' && !Array.isArray(userAns)
                        ? (userAns as Record<string, string>)
                        : {};
                    const chosen = ansObj[row.id] || '';
                    const isRowCorrect = isRevealed && chosen === row.answer;
                    const isRowWrong = isRevealed && chosen !== row.answer;

                    return (
                      <div
                        key={row.id}
                        className={cn(
                          'rounded-xl border p-3.5',
                          isRowCorrect
                            ? 'border-[var(--green-border)] bg-[var(--green-bg)]'
                            : isRowWrong
                              ? 'border-[var(--red-border)] bg-[var(--red-bg)]'
                              : 'border-[var(--border-color)] bg-[var(--bg-subtle)]'
                        )}
                      >
                        <div className="mb-2.5 text-[13.5px] leading-relaxed text-[var(--text-primary)]">
                          <span className="font-mono-meta mr-1.5 text-xs font-semibold text-[var(--text-secondary)]">
                            {rIdx + 1}.
                          </span>
                          <RichMathContent text={row.text} html={row.html} trusted={trusted} as="span" />
                        </div>

                        <div
                          className={cn(
                            'grid gap-2',
                            q.columns!.length === 3 ? 'grid-cols-3' : 'grid-cols-2'
                          )}
                        >
                          {q.columns!.map((col) => {
                            const active = chosen === col;
                            return (
                              <button
                                key={col}
                                type="button"
                                aria-pressed={active}
                                disabled={isRevealed}
                                onClick={() => onSelectMatrix(q, row.id, col)}
                                className={cn(
                                  'min-h-[40px] rounded-lg border px-2 py-1.5 text-center text-xs font-semibold leading-tight transition',
                                  active
                                    ? 'border-[var(--accent-dark)] bg-[var(--accent-dark)] text-[var(--accent-fg)]'
                                    : 'border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-body)]'
                                )}
                              >
                                {col}
                              </button>
                            );
                          })}
                        </div>

                        {isRowWrong && (
                          <div className="font-mono-meta mt-2 text-[11px] font-semibold text-[var(--red-text)]">
                            Seharusnya: {row.answer}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Desktop / Tablet Matrix Table */}
                <div className="hidden w-full overflow-x-auto rounded-xl border border-[var(--border-color)] sm:block">
                  <table className="w-full border-collapse text-[14px]">
                    <thead>
                      <tr className="border-b border-[var(--border-color)] bg-[var(--bg-subtle)]">
                        <th className="font-mono-meta px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                          Pernyataan
                        </th>
                        {q.columns.map((col) => (
                          <th
                            key={col}
                            className="font-mono-meta min-w-[100px] px-3 py-3 text-center text-[11px] font-semibold uppercase tracking-wider text-[var(--text-secondary)]"
                          >
                            {col}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {q.rows.map((row) => {
                        const ansObj =
                          userAns && typeof userAns === 'object' && !Array.isArray(userAns)
                            ? (userAns as Record<string, string>)
                            : {};
                        const chosen = ansObj[row.id] || '';
                        const isRowCorrect = isRevealed && chosen === row.answer;
                        const isRowWrong = isRevealed && chosen !== row.answer;

                        return (
                          <tr
                            key={row.id}
                            className={cn(
                              'border-b border-[var(--border-color)] last:border-b-0',
                              isRowCorrect && 'bg-[var(--green-bg)]',
                              isRowWrong && 'bg-[var(--red-bg)]'
                            )}
                          >
                            <td className="px-4 py-3.5 align-middle text-[var(--text-body)]">
                              <RichMathContent
                                text={row.text}
                                html={row.html}
                                trusted={trusted}
                                as="span"
                              />
                              {isRowWrong && (
                                <span className="font-mono-meta mt-1 block text-[11px]">
                                  Seharusnya: <strong>{row.answer}</strong>
                                </span>
                              )}
                            </td>
                            {q.columns!.map((col) => (
                              <td key={col} className="px-3 py-3.5 text-center align-middle">
                                <input
                                  type="radio"
                                  name={`matrix-${q.id}-${row.id}`}
                                  value={col}
                                  checked={chosen === col}
                                  disabled={isRevealed}
                                  onChange={() => onSelectMatrix(q, row.id, col)}
                                  aria-label={`${row.text} - ${col}`}
                                  className="h-4.5 w-4.5 cursor-pointer accent-[var(--accent-dark)]"
                                />
                              </td>
                            ))}
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Incomplete matrix hint in Practice Mode */}
            {q.type === 'kategori' && showCheckBtn && hasAnswer && !isComplete && (
              <p className="mt-3 mb-0 text-xs text-[var(--text-secondary)]">
                Lengkapi semua baris pernyataan terlebih dahulu untuk memeriksa jawaban.
              </p>
            )}

            {/* Mobile Clear Answer link */}
            {showClearBtn && (
              <div className="mt-3 flex justify-end lg:hidden">
                <button
                  type="button"
                  onClick={onClearAnswer}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                >
                  <Eraser className="h-3.5 w-3.5" />
                  <span>Hapus pilihan</span>
                </button>
              </div>
            )}

            {/* Validation & Solution Panel */}
            <AnimatePresence>
              {isRevealed && evalResult && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className={cn(
                    'mt-5 min-w-0 rounded-xl border p-4 sm:p-5',
                    evalResult.status === 'correct'
                      ? 'border-[var(--green-border)] bg-[var(--green-bg)]'
                      : evalResult.status === 'partial'
                        ? 'border-[var(--yellow-border)] bg-[var(--yellow-bg)]'
                        : 'border-[var(--red-border)] bg-[var(--red-bg)]'
                  )}
                >
                  <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={cn(
                        'rounded-full border px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide bg-[var(--bg-surface)]/90',
                        evalResult.status === 'correct'
                          ? 'border-[var(--green-border)] text-[var(--green-text)]'
                          : evalResult.status === 'partial'
                            ? 'border-[var(--yellow-border)] text-[var(--yellow-text)]'
                            : 'border-[var(--red-border)] text-[var(--red-text)]'
                      )}
                    >
                      {evalResult.status === 'correct'
                        ? 'Jawaban Benar'
                        : evalResult.status === 'partial'
                          ? `Sebagian Benar (${Math.round(evalResult.score * 100)}%)`
                          : evalResult.status === 'unanswered'
                            ? 'Belum Dijawab'
                            : 'Kurang Tepat'}
                    </span>
                    <span className="font-mono-meta text-xs font-semibold text-[var(--text-primary)]">
                      {formatCorrectKeyText(q)}
                    </span>
                  </div>

                  {trusted && q.solution ? (
                    <MathSolutionCard solution={q.solution} onZoom={onZoomMedia} />
                  ) : (
                    <p className="m-0 text-[13.5px] leading-relaxed text-[var(--text-body)]">
                      {q.explanation || ''}
                    </p>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.article>

          {/* Desktop Navigation Footer */}
          <div className="no-print hidden flex-wrap items-center justify-between gap-3 lg:flex">
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={session.currentIndex === 0}
                onClick={onPrevQuestion}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition hover:bg-[var(--bg-muted)] disabled:opacity-45"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>Sebelumnya</span>
              </button>
              <button
                type="button"
                disabled={session.currentIndex === total - 1}
                onClick={onNextQuestion}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition hover:bg-[var(--bg-muted)] disabled:opacity-45"
              >
                <span>Selanjutnya</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <div className="flex items-center gap-2">
              {showClearBtn && (
                <button
                  type="button"
                  onClick={onClearAnswer}
                  className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2.5 text-sm font-medium text-[var(--text-secondary)] transition hover:bg-[var(--bg-muted)] hover:text-[var(--text-primary)]"
                >
                  <Eraser className="h-4 w-4" />
                  <span>Hapus Pilihan</span>
                </button>
              )}
              {showCheckBtn && (
                <button
                  type="button"
                  disabled={!canCheck}
                  onClick={onCheckCurrent}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--blue-border)] bg-[var(--blue-bg)] px-4 py-2.5 text-sm font-semibold text-[var(--blue-text)] transition hover:brightness-95 disabled:opacity-45"
                >
                  <Check className="h-4 w-4" />
                  <span>Periksa Jawaban</span>
                </button>
              )}
              <button
                type="button"
                onClick={onRequestFinish}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent-dark)] px-4 py-2.5 text-sm font-semibold text-[var(--accent-fg)] transition hover:opacity-90"
              >
                <Send className="h-3.5 w-3.5" />
                <span>{session.submitted ? 'Lihat Laporan Skor' : 'Selesai & Validasi'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Desktop Sticky Sidebar */}
        {!focusMode && (
          <aside className="no-print hidden lg:block">
            <div
              className={cn(
                'sticky rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-5 shadow-2xs transition-[top] duration-200',
                navHidden ? 'top-14' : 'top-[76px]'
              )}
            >
              <NavigatorPanelContent
                session={session}
                sidebarFilter={sidebarFilter}
                onChangeSidebarFilter={onChangeSidebarFilter}
                onJumpToQuestion={onJumpToQuestion}
                onExitToLobby={onExitToLobby}
              />
            </div>
          </aside>
        )}
      </div>

      {/* Mobile Sticky Bottom Action Bar */}
      <div className="no-print fixed inset-x-0 bottom-0 z-30 border-t border-[var(--border-color)] bg-[var(--bg-surface)]/95 px-2.5 pt-2 pb-[calc(0.55rem+env(safe-area-inset-bottom))] backdrop-blur-md lg:hidden">
        <div className="mx-auto flex max-w-xl items-center justify-between gap-1.5">
          <button
            type="button"
            disabled={session.currentIndex === 0}
            onClick={onPrevQuestion}
            aria-label="Soal sebelumnya"
            className="inline-flex h-10 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-color)] bg-[var(--bg-subtle)] text-[var(--text-primary)] disabled:opacity-35"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={() => onSetMobileDrawerOpen(true)}
            className="font-mono-meta inline-flex h-10 shrink-0 items-center gap-1 rounded-lg border border-[var(--border-color)] bg-[var(--bg-subtle)] px-2.5 text-xs font-semibold text-[var(--text-primary)]"
          >
            <LayoutGrid className="h-3.5 w-3.5 shrink-0" />
            <span>
              {session.currentIndex + 1}/{total}
            </span>
          </button>

          <div className="flex min-w-0 flex-1 items-center justify-end gap-1.5">
            {canCheck && (
              <button
                type="button"
                onClick={onCheckCurrent}
                className="inline-flex h-10 min-w-0 flex-1 items-center justify-center gap-1 rounded-lg border border-[var(--blue-border)] bg-[var(--blue-bg)] px-2.5 text-xs font-semibold text-[var(--blue-text)] sm:text-sm"
              >
                <Check className="h-4 w-4 shrink-0" />
                <span className="truncate">Periksa</span>
              </button>
            )}

            {session.currentIndex < total - 1 ? (
              <button
                type="button"
                onClick={onNextQuestion}
                className="inline-flex h-10 min-w-0 flex-1 items-center justify-center gap-1 rounded-lg bg-[var(--accent-dark)] px-2.5 text-xs font-semibold text-[var(--accent-fg)] sm:text-sm"
              >
                <span className="truncate">Lanjut</span>
                <ChevronRight className="h-4 w-4 shrink-0" />
              </button>
            ) : (
              <button
                type="button"
                onClick={onRequestFinish}
                className="inline-flex h-10 min-w-0 flex-1 items-center justify-center gap-1.5 rounded-lg bg-[var(--accent-dark)] px-3 text-xs font-semibold text-[var(--accent-fg)] sm:text-sm"
              >
                <Send className="h-3.5 w-3.5 shrink-0" />
                <span>{session.submitted ? 'Laporan' : 'Selesai'}</span>
              </button>
            )}

            {session.currentIndex < total - 1 && (
              <button
                type="button"
                onClick={onRequestFinish}
                title="Selesai & Validasi"
                aria-label={canCheck ? 'Selesai sesi' : undefined}
                className={cn(
                  'inline-flex h-10 shrink-0 items-center justify-center rounded-lg border border-[var(--border-color)] bg-[var(--bg-subtle)] text-xs font-semibold text-[var(--text-primary)]',
                  canCheck ? 'w-9' : 'px-2.5'
                )}
              >
                {canCheck ? <Send className="h-3.5 w-3.5" /> : <span>Selesai</span>}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Drawer Sheet */}
      <Dialog.Root open={mobileDrawerOpen} onOpenChange={onSetMobileDrawerOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-40 bg-black/40 backdrop-blur-xs lg:hidden" />
          <Dialog.Content className="fixed inset-y-0 right-0 z-50 w-[min(88vw,320px)] overflow-y-auto border-l border-[var(--border-color)] bg-[var(--bg-canvas)] p-4 shadow-xl focus:outline-none lg:hidden">
            <Dialog.Title className="sr-only">Navigasi Nomor Soal</Dialog.Title>
            <NavigatorPanelContent
              session={session}
              sidebarFilter={sidebarFilter}
              onChangeSidebarFilter={onChangeSidebarFilter}
              onJumpToQuestion={onJumpToQuestion}
              onExitToLobby={onExitToLobby}
              onCloseDrawer={() => onSetMobileDrawerOpen(false)}
            />
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  );
}
