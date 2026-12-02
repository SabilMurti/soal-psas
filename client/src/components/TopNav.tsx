import { AnimatePresence, motion } from 'framer-motion';
import {
  BookOpen,
  Clock,
  LayoutGrid,
  Moon,
  PanelRightClose,
  PanelRightOpen,
  PanelTopClose,
  PanelTopOpen,
  Sun,
  Upload
} from 'lucide-react';
import type { Dataset, DatasetMap, GradeId, QuizSession } from '../types/quiz';
import { cn } from '../utils/cn';
import { formatDuration } from '../utils/quizEngine';
import type { ThemeMode } from '../utils/storage';

const SUBJECT_TAB_LABELS: Record<string, { full: string; compact: string }> = {
  pai: { full: 'PAI & Budi Pekerti', compact: 'PAI' },
  bindo: { full: 'Bahasa Indonesia', compact: 'B. Indonesia' },
  mtk: { full: 'Matematika', compact: 'Matematika' },
  inggris: { full: 'Bahasa Inggris', compact: 'B. Inggris' },
  pkn: { full: 'PKn', compact: 'PKn' },
  bjawa: { full: 'Bahasa Jawa', compact: 'B. Jawa' },
  kik: { full: 'KIK', compact: 'KIK' }
};

function getSubjectTabLabel(ds: Dataset, compact: boolean): string {
  const entry = SUBJECT_TAB_LABELS[ds.id];
  if (entry) return compact ? entry.compact : entry.full;
  return ds.title;
}

type TopNavProps = {
  grade: GradeId;
  datasets: DatasetMap;
  activeDatasetId: string;
  view: 'lobby' | 'workspace' | 'results';
  session: QuizSession | null;
  navHidden: boolean;
  focusMode: boolean;
  theme: ThemeMode;
  onToggleNavHidden: () => void;
  onGoHome: () => void;
  onSwitchGrade: (grade: GradeId) => void;
  onSelectDataset: (datasetId: string) => void;
  onOpenImport: () => void;
  onDecreaseFont: () => void;
  onIncreaseFont: () => void;
  onToggleTheme: () => void;
  onToggleFocusMode: () => void;
  onOpenMobileDrawer: () => void;
};

export function TopNav({
  grade,
  datasets,
  activeDatasetId,
  view,
  session,
  navHidden,
  focusMode,
  theme,
  onToggleNavHidden,
  onGoHome,
  onSwitchGrade,
  onSelectDataset,
  onOpenImport,
  onDecreaseFont,
  onIncreaseFont,
  onToggleTheme,
  onToggleFocusMode,
  onOpenMobileDrawer
}: TopNavProps) {
  const inWorkspace = view === 'workspace';
  const showTimer = inWorkspace && Boolean(session && !session.submitted);
  const showCountdown = Boolean(session && session.mode === 'exam' && session.durationSeconds > 0);
  const timerSeconds = session
    ? showCountdown
      ? session.remainingSeconds
      : session.elapsedSeconds
    : 0;
  const timerStateClass =
    showCountdown && session
      ? session.remainingSeconds <= 120
        ? 'border-[var(--red-border)] bg-[var(--red-bg)] text-[var(--red-text)]'
        : session.remainingSeconds <= 300
          ? 'border-[var(--yellow-border)] bg-[var(--yellow-bg)] text-[var(--yellow-text)]'
          : 'border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-primary)]'
      : 'border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-primary)]';

  const datasetList: Dataset[] = Object.values(datasets);

  return (
    <>
      <AnimatePresence initial={false}>
        {!navHidden && (
          <motion.header
            key="main-topbar"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="no-print sticky top-0 z-30 w-full overflow-hidden border-b border-[var(--border-color)] bg-[var(--bg-subtle)]/92 backdrop-blur-md"
          >
            <div className="mx-auto flex w-full max-w-[1160px] flex-col gap-2 px-3 py-2.5 sm:px-6 lg:py-3">
              {/* Primary Row */}
              <div className="flex w-full min-w-0 items-center justify-between gap-2">
                {/* Brand + Grade Pill */}
                <div className="flex min-w-0 items-center gap-2 sm:gap-3">
                  <button
                    type="button"
                    onClick={onGoHome}
                    className="flex min-w-0 items-center gap-2 rounded-lg text-left transition hover:opacity-85 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-dark)]"
                    title="Kembali ke halaman awal"
                  >
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-md border border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-2xs">
                      <BookOpen className="h-4 w-4" />
                    </span>
                    <span
                      className={cn(
                        'min-w-0 flex-col leading-tight',
                        inWorkspace ? 'hidden min-[460px]:flex' : 'flex'
                      )}
                    >
                      <span className="truncate text-[14px] font-semibold tracking-tight text-[var(--text-primary)]">
                        PSAS Studio
                      </span>
                      <span className="hidden truncate text-[11px] text-[var(--text-secondary)] sm:block">
                        Gasal 2026/2027 · Kelas {grade === '11' ? 'XI' : 'XII'}
                      </span>
                    </span>
                  </button>

                  <nav
                    aria-label="Pilih jenjang kelas"
                    className="inline-flex shrink-0 items-center gap-0.5 rounded-lg border border-[var(--border-color)] bg-[var(--bg-muted)] p-0.5"
                  >
                    {(['12', '11'] as GradeId[]).map((g) => {
                      const active = grade === g;
                      return (
                        <button
                          key={g}
                          type="button"
                          onClick={() => onSwitchGrade(g)}
                          aria-current={active ? 'page' : undefined}
                          className={cn(
                            'font-mono-meta rounded-md px-2 py-1 text-[11.5px] font-semibold transition sm:px-2.5',
                            active
                              ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-2xs'
                              : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                          )}
                        >
                          {g === '12' ? 'XII' : 'XI'}
                        </button>
                      );
                    })}
                  </nav>
                </div>

                {/* Desktop Subject Tabs */}
                <nav
                  aria-label="Pilih mata pelajaran"
                  className="no-scrollbar hidden min-w-0 max-w-full items-center gap-1 overflow-x-auto rounded-lg border border-[var(--border-color)] bg-[var(--bg-muted)] p-1 lg:flex"
                >
                  {datasetList.map((ds) => {
                    const active = ds.id === activeDatasetId;
                    const shortLabel = getSubjectTabLabel(ds, false);
                    return (
                      <button
                        key={ds.id}
                        type="button"
                        onClick={() => onSelectDataset(ds.id)}
                        className={cn(
                          'inline-flex shrink-0 items-center gap-1.5 rounded-md px-2.5 py-1.5 text-[12.5px] font-medium whitespace-nowrap transition',
                          active
                            ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-2xs'
                            : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                        )}
                      >
                        <span>{shortLabel}</span>
                        <span
                          className={cn(
                            'font-mono-meta rounded-full px-1.5 py-0.2 text-[10.5px]',
                            active
                              ? 'bg-[var(--accent-dark)] text-[var(--accent-fg)]'
                              : 'bg-[var(--bg-subtle)] text-[var(--text-secondary)]'
                          )}
                        >
                          {ds.questions.length}
                        </span>
                      </button>
                    );
                  })}
                  <button
                    type="button"
                    onClick={onOpenImport}
                    title="Impor soal format TXT"
                    className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-[12.5px] font-medium whitespace-nowrap text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]"
                  >
                    <Upload className="h-3.5 w-3.5" />
                    <span>Impor TXT</span>
                  </button>
                </nav>

                {/* Right Utility Actions */}
                <div className="flex shrink-0 items-center gap-1.5">
                  {showTimer && (
                    <div
                      aria-live="polite"
                      className={cn(
                        'font-mono-meta inline-flex items-center gap-1.5 rounded-md border px-2 py-1 text-[12px] font-medium',
                        timerStateClass
                      )}
                    >
                      <Clock className="h-3.5 w-3.5 shrink-0" />
                      <span>{formatDuration(timerSeconds)}</span>
                    </div>
                  )}

                  <div
                    role="group"
                    aria-label="Ukuran teks"
                    className="hidden overflow-hidden rounded-md border border-[var(--border-color)] bg-[var(--bg-surface)] sm:inline-flex"
                  >
                    <button
                      type="button"
                      onClick={onDecreaseFont}
                      title="Perkecil ukuran teks"
                      className="font-mono-meta h-8 px-2 text-xs font-medium text-[var(--text-body)] transition hover:bg-[var(--bg-muted)]"
                    >
                      A-
                    </button>
                    <button
                      type="button"
                      onClick={onIncreaseFont}
                      title="Perbesar ukuran teks"
                      className="font-mono-meta h-8 border-l border-[var(--border-color)] px-2 text-xs font-medium text-[var(--text-body)] transition hover:bg-[var(--bg-muted)]"
                    >
                      A+
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={onToggleTheme}
                    title={theme === 'dark' ? 'Mode Terang' : 'Mode Gelap Nyaman'}
                    aria-label={theme === 'dark' ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-body)] transition hover:bg-[var(--bg-muted)]"
                  >
                    {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                  </button>

                  {inWorkspace && (
                    <button
                      type="button"
                      onClick={onToggleFocusMode}
                      title={focusMode ? 'Tampilkan Sidebar Soal' : 'Mode Fokus (Sembunyikan Sidebar)'}
                      aria-label={focusMode ? 'Tampilkan Sidebar Soal' : 'Sembunyikan Sidebar Soal'}
                      className={cn(
                        'hidden h-8 w-8 items-center justify-center rounded-md border transition lg:inline-flex',
                        focusMode
                          ? 'border-[var(--accent-dark)] bg-[var(--accent-dark)] text-[var(--accent-fg)]'
                          : 'border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-body)] hover:bg-[var(--bg-muted)]'
                      )}
                    >
                      {focusMode ? (
                        <PanelRightOpen className="h-4 w-4" />
                      ) : (
                        <PanelRightClose className="h-4 w-4" />
                      )}
                    </button>
                  )}

                  {inWorkspace && (
                    <button
                      type="button"
                      onClick={onOpenMobileDrawer}
                      title="Daftar Soal"
                      aria-label="Buka daftar nomor soal"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-body)] transition hover:bg-[var(--bg-muted)] lg:hidden"
                    >
                      <LayoutGrid className="h-4 w-4" />
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={onToggleNavHidden}
                    title="Sembunyikan navigasi atas (Pintasan: H)"
                    aria-label="Sembunyikan navigasi atas"
                    className="inline-flex h-8 items-center gap-1 rounded-md border border-[var(--border-color)] bg-[var(--bg-surface)] px-2 text-[11.5px] font-medium text-[var(--text-body)] transition hover:bg-[var(--bg-muted)] sm:text-xs"
                  >
                    <PanelTopClose className="h-3.5 w-3.5 shrink-0" />
                    <span className="md:hidden">Hide</span>
                    <span className="hidden md:inline">Sembunyikan</span>
                  </button>
                </div>
              </div>

              {/* Mobile / Tablet Scrollable Subject Strip */}
              <div className="flex w-full min-w-0 items-center justify-between gap-2 lg:hidden">
                <nav
                  aria-label="Pilih mata pelajaran"
                  className="no-scrollbar flex min-w-0 flex-1 items-center gap-1.5 overflow-x-auto rounded-lg border border-[var(--border-color)] bg-[var(--bg-muted)] p-1"
                >
                  {datasetList.map((ds) => {
                    const active = ds.id === activeDatasetId;
                    const shortLabel = getSubjectTabLabel(ds, true);
                    return (
                      <button
                        key={ds.id}
                        type="button"
                        onClick={() => onSelectDataset(ds.id)}
                        className={cn(
                          'inline-flex shrink-0 items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap transition',
                          active
                            ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-2xs'
                            : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                        )}
                      >
                        <span>{shortLabel}</span>
                        <span
                          className={cn(
                            'font-mono-meta rounded-full px-1.5 text-[10px]',
                            active
                              ? 'bg-[var(--accent-dark)] text-[var(--accent-fg)]'
                              : 'bg-[var(--bg-subtle)] text-[var(--text-secondary)]'
                          )}
                        >
                          {ds.questions.length}
                        </span>
                      </button>
                    );
                  })}
                  <button
                    type="button"
                    onClick={onOpenImport}
                    className="inline-flex shrink-0 items-center gap-1 rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]"
                  >
                    <Upload className="h-3 w-3" />
                    <span>Impor TXT</span>
                  </button>
                </nav>

                <div
                  role="group"
                  aria-label="Ukuran teks"
                  className="inline-flex shrink-0 overflow-hidden rounded-md border border-[var(--border-color)] bg-[var(--bg-surface)] sm:hidden"
                >
                  <button
                    type="button"
                    onClick={onDecreaseFont}
                    aria-label="Perkecil ukuran teks"
                    className="font-mono-meta h-7 px-2 text-[11px] font-medium text-[var(--text-body)] active:bg-[var(--bg-muted)]"
                  >
                    A-
                  </button>
                  <button
                    type="button"
                    onClick={onIncreaseFont}
                    aria-label="Perbesar ukuran teks"
                    className="font-mono-meta h-7 border-l border-[var(--border-color)] px-2 text-[11px] font-medium text-[var(--text-body)] active:bg-[var(--bg-muted)]"
                  >
                    A+
                  </button>
                </div>
              </div>
            </div>
          </motion.header>
        )}
      </AnimatePresence>

      {/* Floating Restore Pill when Top Navigation is Hidden */}
      <AnimatePresence>
        {navHidden && (
          <motion.div
            key="nav-restore-pill"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="no-print fixed right-3 top-2.5 z-40 flex items-center gap-1.5 rounded-full border border-[var(--border-color)] bg-[var(--bg-surface)]/95 p-1 shadow-md backdrop-blur-md"
          >
            {showTimer && (
              <span
                className={cn(
                  'font-mono-meta inline-flex items-center gap-1 rounded-full border px-2 py-1 text-[11px] font-medium',
                  timerStateClass
                )}
              >
                <Clock className="h-3 w-3" />
                {formatDuration(timerSeconds)}
              </span>
            )}
            {inWorkspace && session && (
              <button
                type="button"
                onClick={onOpenMobileDrawer}
                title="Daftar Soal"
                aria-label="Buka daftar nomor soal"
                className="font-mono-meta inline-flex items-center gap-1 rounded-full border border-[var(--border-color)] bg-[var(--bg-subtle)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-primary)] lg:hidden"
              >
                <LayoutGrid className="h-3 w-3" />
                <span>
                  {session.currentIndex + 1}/{session.questions.length}
                </span>
              </button>
            )}
            <button
              type="button"
              onClick={onToggleNavHidden}
              title="Tampilkan navigasi atas (Pintasan: H)"
              aria-label="Tampilkan navigasi atas"
              className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-dark)] px-3 py-1 text-xs font-medium text-[var(--accent-fg)] transition hover:opacity-90"
            >
              <PanelTopOpen className="h-3.5 w-3.5" />
              <span>Navigasi</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
