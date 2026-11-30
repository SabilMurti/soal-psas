import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Toaster, toast } from 'sonner';
import { LobbyView } from './components/LobbyView';
import { ConfirmSubmitModal, ImportTxtModal } from './components/Modals';
import { ResultsView } from './components/ResultsView';
import { TopNav } from './components/TopNav';
import { WorkspaceView } from './components/WorkspaceView';
import { ZoomModal, type ZoomMediaPayload } from './components/ZoomModal';
import { BUILTIN_DATASETS_BY_GRADE } from './data';
import type {
  Dataset,
  DatasetMap,
  GradeId,
  HistoryEntry,
  Question,
  QuizSession,
  SubsetFilter
} from './types/quiz';
import { getInitialGrade } from './utils/assetUrl';
import { cn } from './utils/cn';
import {
  buildSessionQuestions,
  computeResults,
  evaluateQuestion,
  isQuestionComplete,
  SUBSET_LABELS
} from './utils/quizEngine';
import {
  clearHistory,
  clearSavedSession,
  getHistory,
  loadFontSize,
  loadNavHidden,
  loadSavedSession,
  loadTheme,
  pushHistory,
  saveActiveSession,
  saveFontSize,
  saveNavHidden,
  saveTheme,
  type ThemeMode
} from './utils/storage';
import type { ParsedTxtResult } from './utils/txtParser';

function getInitialDatasetId(grade: GradeId): string {
  const builtin = BUILTIN_DATASETS_BY_GRADE[grade];
  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
    const requested =
      params.get('mapel') || (window.location.hash ? window.location.hash.slice(1) : '');
    if (requested && builtin[requested]) return requested;
  }
  return 'pai';
}

export function App({ initialGrade }: { initialGrade?: GradeId }) {
  const startGrade = initialGrade ?? getInitialGrade();
  const [grade, setGrade] = useState<GradeId>(startGrade);
  const [customDataset, setCustomDataset] = useState<Dataset | null>(null);
  const [activeDatasetId, setActiveDatasetId] = useState<string>(() =>
    getInitialDatasetId(startGrade)
  );
  const [activeSubset, setActiveSubset] = useState<SubsetFilter>('all');
  const [sessionMode, setSessionMode] = useState<'practice' | 'exam'>('practice');
  const [shuffleQuestions, setShuffleQuestions] = useState(false);
  const [shuffleOptions, setShuffleOptions] = useState(false);
  const [durationMinutes, setDurationMinutes] = useState<number>(() => {
    const dsId = getInitialDatasetId(startGrade);
    return BUILTIN_DATASETS_BY_GRADE[startGrade][dsId]?.defaultMinutes || 60;
  });

  const [view, setView] = useState<'lobby' | 'workspace' | 'results'>('lobby');
  const [session, setSession] = useState<QuizSession | null>(null);
  const [savedSession, setSavedSession] = useState<QuizSession | null>(() =>
    loadSavedSession(startGrade)
  );
  const [history, setHistory] = useState<HistoryEntry[]>(() => getHistory(startGrade));

  const [navHidden, setNavHidden] = useState<boolean>(() => loadNavHidden());
  const [focusMode, setFocusMode] = useState(false);
  const [passageExpanded, setPassageExpanded] = useState(false);
  const [sidebarFilter, setSidebarFilter] = useState<'all' | 'unanswered' | 'flagged'>('all');
  const [reviewFilter, setReviewFilter] = useState<'all' | 'wrong' | 'correct'>('all');
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [practiceStreak, setPracticeStreak] = useState(0);
  const [celebrateResults, setCelebrateResults] = useState(false);

  const [fontSize, setFontSize] = useState<number>(() => loadFontSize());
  const [theme, setTheme] = useState<ThemeMode>(() => loadTheme());

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [confirmBody, setConfirmBody] = useState('');
  const [importOpen, setImportOpen] = useState(false);
  const [zoomMedia, setZoomMedia] = useState<ZoomMediaPayload | null>(null);

  const sessionRef = useRef<QuizSession | null>(session);
  sessionRef.current = session;
  const submittingRef = useRef(false);
  const lastAutoSavedSecondRef = useRef(-1);

  const datasets: DatasetMap = useMemo(() => {
    const base = BUILTIN_DATASETS_BY_GRADE[grade];
    if (!customDataset) return base;
    return { ...base, custom: customDataset };
  }, [grade, customDataset]);

  const activeDataset: Dataset = useMemo(() => {
    return datasets[activeDatasetId] || Object.values(datasets)[0];
  }, [datasets, activeDatasetId]);

  const filteredPool = useMemo(() => {
    if (activeSubset === 'all') return activeDataset.questions;
    return activeDataset.questions.filter((q) => q.type === activeSubset);
  }, [activeDataset, activeSubset]);

  // Apply font size CSS variable
  useEffect(() => {
    document.documentElement.style.setProperty('--q-font-size', `${fontSize}px`);
  }, [fontSize]);

  // Apply dark mode class
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  // Keep document title synchronized with active grade & subject
  useEffect(() => {
    document.title = `${activeDataset.title} — PSAS Studio`;
  }, [activeDataset.title]);

  // Save active session on pagehide
  useEffect(() => {
    const handlePageHide = () => {
      const current = sessionRef.current;
      if (current && !current.submitted) {
        saveActiveSession(current.grade, current);
      }
    };
    window.addEventListener('pagehide', handlePageHide);
    return () => window.removeEventListener('pagehide', handlePageHide);
  }, []);

  const submitSession = useCallback((targetSession?: QuizSession) => {
    if (submittingRef.current || sessionRef.current?.submitted) return;
    const s = targetSession || sessionRef.current;
    if (!s || s.submitted) return;
    submittingRef.current = true;

    const finished: QuizSession = { ...s, submitted: true };
    clearSavedSession(finished.grade);
    setSavedSession(null);

    const stats = computeResults(finished);
    const now = new Date();
    const dateLabel = now.toLocaleDateString('id-ID', {
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit'
    });

    const nextHistory = pushHistory(finished.grade, {
      datasetId: finished.datasetId,
      score: stats.score100,
      totalQuestions: finished.questions.length,
      modeLabel: finished.mode === 'exam' ? 'Ujian' : 'Latihan',
      dateLabel
    });

    setHistory(nextHistory);
    setSession(finished);
    setReviewFilter('all');
    setCelebrateResults(true);
    setConfirmOpen(false);
    setImportOpen(false);
    setZoomMedia(null);
    setMobileDrawerOpen(false);
    setView('results');
  }, []);

  // Timer interval while in active workspace (pure state update)
  useEffect(() => {
    if (view !== 'workspace' || !session || session.submitted) return;

    const isCountdown = session.mode === 'exam' && session.durationSeconds > 0;
    const id = window.setInterval(() => {
      setSession((prev) => {
        if (!prev || prev.submitted) return prev;
        return {
          ...prev,
          elapsedSeconds: prev.elapsedSeconds + 1,
          remainingSeconds: isCountdown
            ? Math.max(0, prev.remainingSeconds - 1)
            : prev.remainingSeconds
        };
      });
    }, 1000);

    return () => window.clearInterval(id);
  }, [view, session?.submitted, session?.mode, session?.durationSeconds]);

  // Auto-save every 5s and auto-submit when countdown hits 0
  useEffect(() => {
    if (view !== 'workspace' || !session || session.submitted) return;

    if (
      session.elapsedSeconds > 0 &&
      session.elapsedSeconds % 5 === 0 &&
      lastAutoSavedSecondRef.current !== session.elapsedSeconds
    ) {
      lastAutoSavedSecondRef.current = session.elapsedSeconds;
      saveActiveSession(session.grade, session);
    }

    if (
      session.mode === 'exam' &&
      session.durationSeconds > 0 &&
      session.remainingSeconds <= 0 &&
      !submittingRef.current
    ) {
      toast.info('Waktu ujian habis! Jawaban divalidasi otomatis.');
      submitSession(session);
    }
  }, [
    view,
    session,
    session?.elapsedSeconds,
    session?.remainingSeconds,
    session?.submitted,
    submitSession
  ]);

  const handleToggleNavHidden = useCallback(() => {
    setNavHidden((prev) => {
      const next = !prev;
      saveNavHidden(next);
      return next;
    });
  }, []);

  const handleDecreaseFont = useCallback(() => {
    setFontSize((prev) => saveFontSize(prev - 1));
  }, []);

  const handleIncreaseFont = useCallback(() => {
    setFontSize((prev) => saveFontSize(prev + 1));
  }, []);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next: ThemeMode = prev === 'light' ? 'dark' : 'light';
      saveTheme(next);
      return next;
    });
  }, []);

  const syncUrlParams = useCallback((nextGrade: GradeId, nextMapel: string) => {
    if (typeof window === 'undefined') return;
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('kelas', nextGrade);
      if (nextMapel !== 'custom') url.searchParams.set('mapel', nextMapel);
      else url.searchParams.delete('mapel');
      window.history.replaceState(null, '', `${url.pathname}${url.search}`);
    } catch {
      // Ignore in non-browser/test environments
    }
  }, []);

  const handleGoHome = useCallback(() => {
    if (view === 'workspace' && session && !session.submitted) {
      saveActiveSession(session.grade, session);
      setSavedSession(session);
    }
    setMobileDrawerOpen(false);
    setView('lobby');
  }, [view, session]);

  const handleSwitchGrade = useCallback(
    (nextGrade: GradeId) => {
      if (nextGrade === grade) {
        handleGoHome();
        return;
      }
      if (view === 'workspace' && session && !session.submitted) {
        saveActiveSession(session.grade, session);
      }
      const nextDatasets = BUILTIN_DATASETS_BY_GRADE[nextGrade];
      const nextDsId = nextDatasets[activeDatasetId] ? activeDatasetId : 'pai';
      setGrade(nextGrade);
      setCustomDataset(null);
      setActiveDatasetId(nextDsId);
      setActiveSubset('all');
      setDurationMinutes(nextDatasets[nextDsId]?.defaultMinutes || 60);
      setSavedSession(loadSavedSession(nextGrade));
      setHistory(getHistory(nextGrade));
      setSession(null);
      setMobileDrawerOpen(false);
      setView('lobby');
      syncUrlParams(nextGrade, nextDsId);
    },
    [grade, view, session, activeDatasetId, handleGoHome, syncUrlParams]
  );

  const handleSelectDataset = useCallback(
    (dsId: string) => {
      if (view === 'workspace' && session && !session.submitted) {
        saveActiveSession(session.grade, session);
        setSavedSession(session);
      }
      const targetDs = datasets[dsId];
      setActiveDatasetId(dsId);
      setActiveSubset('all');
      if (targetDs?.defaultMinutes) {
        setDurationMinutes(targetDs.defaultMinutes);
      }
      setSession(null);
      setMobileDrawerOpen(false);
      setView('lobby');
      syncUrlParams(grade, dsId);
    },
    [view, session, datasets, grade, syncUrlParams]
  );

  const startNewSession = useCallback(
    (opts?: {
      customQuestions?: Question[];
      modeOverride?: 'practice' | 'exam';
      labelSuffix?: string;
      datasetOverride?: Dataset;
    }) => {
      const ds = opts?.datasetOverride || activeDataset;
      const pool = opts?.customQuestions || filteredPool;
      if (!pool.length) return;

      const mode = opts?.modeOverride || sessionMode;
      const useShuffleQ = opts?.customQuestions ? false : shuffleQuestions;
      const useShuffleOpts = opts?.customQuestions ? false : shuffleOptions;
      const durMin = mode === 'exam' ? durationMinutes : 0;

      const questions = buildSessionQuestions(pool, useShuffleQ, useShuffleOpts);
      const subsetSuffix =
        !opts?.customQuestions && activeSubset !== 'all'
          ? ` · ${SUBSET_LABELS[activeSubset]}`
          : '';

      const newSession: QuizSession = {
        grade,
        datasetId: ds.id,
        datasetTitle: ds.title + subsetSuffix + (opts?.labelSuffix || ''),
        mode,
        questions,
        currentIndex: 0,
        answers: {},
        checked: {},
        flagged: {},
        submitted: false,
        startedAt: Date.now(),
        elapsedSeconds: 0,
        durationSeconds: durMin * 60,
        remainingSeconds: durMin * 60
      };

      submittingRef.current = false;
      lastAutoSavedSecondRef.current = -1;
      setSidebarFilter('all');
      setPassageExpanded(false);
      setPracticeStreak(0);
      setCelebrateResults(false);
      setSession(newSession);
      setSavedSession(newSession);
      saveActiveSession(grade, newSession);
      setView('workspace');
    },
    [
      activeDataset,
      filteredPool,
      sessionMode,
      shuffleQuestions,
      shuffleOptions,
      durationMinutes,
      activeSubset,
      grade
    ]
  );

  const handleOpenStudyReview = useCallback(() => {
    if (!filteredPool.length) return;
    const subsetSuffix = activeSubset !== 'all' ? ` · ${SUBSET_LABELS[activeSubset]}` : '';
    const studySession: QuizSession = {
      grade,
      datasetId: activeDataset.id,
      datasetTitle: activeDataset.title + subsetSuffix,
      mode: 'study',
      isStudyMode: true,
      questions: buildSessionQuestions(filteredPool, false, false),
      currentIndex: 0,
      answers: {},
      checked: {},
      flagged: {},
      submitted: true,
      startedAt: Date.now(),
      elapsedSeconds: 0,
      durationSeconds: 0,
      remainingSeconds: 0
    };
    setReviewFilter('all');
    setCelebrateResults(false);
    setSession(studySession);
    setView('results');
  }, [filteredPool, activeSubset, grade, activeDataset]);

  const handleResumeSession = useCallback(() => {
    const saved = loadSavedSession(grade);
    if (!saved) return;
    if (saved.datasetId && datasets[saved.datasetId]) {
      setActiveDatasetId(saved.datasetId);
    }
    submittingRef.current = false;
    lastAutoSavedSecondRef.current = -1;
    setPracticeStreak(0);
    setCelebrateResults(false);
    setSession(saved);
    setView('workspace');
  }, [grade, datasets]);

  const handleDiscardSession = useCallback(() => {
    clearSavedSession(grade);
    setSavedSession(null);
    toast.success('Sesi tersimpan dihapus.');
  }, [grade]);

  const handleClearHistory = useCallback(() => {
    clearHistory(grade);
    setHistory([]);
    toast.success('Riwayat skor dibersihkan.');
  }, [grade]);

  const updateSessionState = useCallback((updater: (prev: QuizSession) => QuizSession) => {
    setSession((prev) => {
      if (!prev) return prev;
      const next = updater(prev);
      if (!next.submitted) {
        saveActiveSession(next.grade, next);
        setSavedSession(next);
      }
      return next;
    });
  }, []);

  const handleSelectOption = useCallback(
    (q: Question, key: string) => {
      updateSessionState((prev) => {
        if (prev.submitted || (prev.mode === 'practice' && prev.checked[q.id])) return prev;
        let nextAns = prev.answers[q.id];
        if (q.type === 'pg') {
          nextAns = key;
        } else if (q.type === 'pgk') {
          const currentSet = new Set(Array.isArray(nextAns) ? nextAns : []);
          if (currentSet.has(key)) currentSet.delete(key);
          else currentSet.add(key);
          nextAns = Array.from(currentSet).sort();
        }
        return { ...prev, answers: { ...prev.answers, [q.id]: nextAns } };
      });
    },
    [updateSessionState]
  );

  const handleSelectMatrix = useCallback(
    (q: Question, rowId: string, colValue: string) => {
      updateSessionState((prev) => {
        if (prev.submitted || (prev.mode === 'practice' && prev.checked[q.id])) return prev;
        const prevObj =
          prev.answers[q.id] && typeof prev.answers[q.id] === 'object' && !Array.isArray(prev.answers[q.id])
            ? (prev.answers[q.id] as Record<string, string>)
            : {};
        return {
          ...prev,
          answers: { ...prev.answers, [q.id]: { ...prevObj, [rowId]: colValue } }
        };
      });
    },
    [updateSessionState]
  );

  const handleCheckCurrent = useCallback(() => {
    const s = sessionRef.current;
    if (!s || s.submitted || s.mode !== 'practice') return;
    const q = s.questions[s.currentIndex];
    if (!isQuestionComplete(q, s.answers[q.id])) return;

    const ev = evaluateQuestion(q, s.answers[q.id]);
    if (ev.status === 'correct') {
      const nextStreak = practiceStreak + 1;
      setPracticeStreak(nextStreak);
      if (nextStreak === 3 || nextStreak === 5 || nextStreak === 10) {
        toast.success(`Mantap! ${nextStreak} jawaban benar beruntun.`);
      }
    } else {
      setPracticeStreak(0);
    }

    updateSessionState((prev) => ({
      ...prev,
      checked: { ...prev.checked, [q.id]: true }
    }));
  }, [practiceStreak, updateSessionState]);

  const handleClearAnswer = useCallback(() => {
    const s = sessionRef.current;
    if (!s) return;
    const q = s.questions[s.currentIndex];
    updateSessionState((prev) => {
      const nextAnswers = { ...prev.answers };
      delete nextAnswers[q.id];
      return { ...prev, answers: nextAnswers };
    });
  }, [updateSessionState]);

  const handleToggleFlag = useCallback(
    (questionId: string) => {
      updateSessionState((prev) => ({
        ...prev,
        flagged: { ...prev.flagged, [questionId]: !prev.flagged[questionId] }
      }));
    },
    [updateSessionState]
  );

  const handleJumpToQuestion = useCallback(
    (idx: number) => {
      updateSessionState((prev) => ({
        ...prev,
        currentIndex: Math.min(prev.questions.length - 1, Math.max(0, idx))
      }));
    },
    [updateSessionState]
  );

  const handlePrevQuestion = useCallback(() => {
    updateSessionState((prev) =>
      prev.currentIndex > 0 ? { ...prev, currentIndex: prev.currentIndex - 1 } : prev
    );
  }, [updateSessionState]);

  const handleNextQuestion = useCallback(() => {
    updateSessionState((prev) =>
      prev.currentIndex < prev.questions.length - 1
        ? { ...prev, currentIndex: prev.currentIndex + 1 }
        : prev
    );
  }, [updateSessionState]);

  const handleRequestFinish = useCallback(() => {
    const s = sessionRef.current;
    if (!s) return;
    if (s.submitted) {
      setCelebrateResults(false);
      setView('results');
      return;
    }

    const unansweredCount = s.questions.filter(
      (q) => !isQuestionComplete(q, s.answers[q.id])
    ).length;
    const flaggedCount = s.questions.filter((q) => Boolean(s.flagged[q.id])).length;

    const parts: string[] = [];
    if (unansweredCount > 0) parts.push(`${unansweredCount} soal belum terjawab lengkap`);
    if (flaggedCount > 0) parts.push(`${flaggedCount} soal masih ditandai ragu-ragu`);

    setConfirmBody(
      parts.length > 0
        ? `Perhatian: masih ada ${parts.join(' dan ')}. Apakah kamu yakin ingin mengakhiri sesi dan melihat validasi seluruh jawaban?`
        : 'Seluruh soal sudah terjawab. Kumpulkan jawaban sekarang untuk melihat skor akhir dan pembahasan lengkap?'
    );
    setConfirmOpen(true);
  }, []);

  const handleImportParsed = useCallback(
    (parsed: ParsedTxtResult) => {
      const customDs: Dataset = {
        id: 'custom',
        grade,
        title: parsed.title,
        subtitle: 'Paket Impor TXT',
        sourceLabel: 'Sumber: Impor berkas TXT pengguna',
        keyNote: 'Kunci jawaban dideteksi otomatis dari penanda [✓] dan [BENAR]/[SALAH].',
        defaultMinutes: 45,
        instructions: [
          'Soal dan kunci diimpor langsung dari teks yang kamu masukkan.',
          'Semua tipe soal ([PG], [PGK], [BS]) divalidasi otomatis.'
        ],
        questions: parsed.questions
      };
      setCustomDataset(customDs);
      setActiveDatasetId('custom');
      setActiveSubset('all');
      setImportOpen(false);
      toast.success(`Berhasil memuat ${parsed.questions.length} soal dari TXT.`);
      startNewSession({
        customQuestions: parsed.questions,
        modeOverride: 'practice',
        datasetOverride: customDs
      });
    },
    [grade, startNewSession]
  );

  // Global Keyboard Shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (confirmOpen || importOpen || zoomMedia || mobileDrawerOpen) return;
      const activeEl = document.activeElement;
      const tag = activeEl?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (e.key === 'h' || e.key === 'H') {
        e.preventDefault();
        handleToggleNavHidden();
        return;
      }

      if (view !== 'workspace' || !session) return;
      const q = session.questions[session.currentIndex];
      if (!q) return;

      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrevQuestion();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleNextQuestion();
      } else if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        handleToggleFlag(q.id);
      } else if (
        e.key === 'Enter' &&
        session.mode === 'practice' &&
        !session.submitted &&
        !session.checked[q.id]
      ) {
        if (isQuestionComplete(q, session.answers[q.id])) {
          e.preventDefault();
          handleCheckCurrent();
        }
      } else if ((q.type === 'pg' || q.type === 'pgk') && /^[a-eA-E]$/.test(e.key)) {
        const upper = e.key.toUpperCase();
        if (q.options?.some((o) => o.key === upper)) {
          e.preventDefault();
          handleSelectOption(q, upper);
        }
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [
    confirmOpen,
    importOpen,
    zoomMedia,
    mobileDrawerOpen,
    view,
    session,
    handleToggleNavHidden,
    handlePrevQuestion,
    handleNextQuestion,
    handleToggleFlag,
    handleCheckCurrent,
    handleSelectOption
  ]);

  return (
    <div className="min-h-dvh w-full max-w-full overflow-x-clip bg-[var(--bg-canvas)] text-[var(--text-body)]">
      <Toaster
        position="top-center"
        richColors
        toastOptions={{
          className: 'font-sans text-xs sm:text-sm'
        }}
      />

      <TopNav
        grade={grade}
        datasets={datasets}
        activeDatasetId={activeDataset.id}
        view={view}
        session={session}
        navHidden={navHidden}
        focusMode={focusMode}
        theme={theme}
        onToggleNavHidden={handleToggleNavHidden}
        onGoHome={handleGoHome}
        onSwitchGrade={handleSwitchGrade}
        onSelectDataset={handleSelectDataset}
        onOpenImport={() => setImportOpen(true)}
        onDecreaseFont={handleDecreaseFont}
        onIncreaseFont={handleIncreaseFont}
        onToggleTheme={handleToggleTheme}
        onToggleFocusMode={() => setFocusMode((f) => !f)}
        onOpenMobileDrawer={() => setMobileDrawerOpen(true)}
      />

      <main
        className={cn(
          'mx-auto w-full max-w-[1160px] px-3 pb-5 sm:px-6 sm:pb-8',
          navHidden ? 'pt-14 sm:pt-16' : 'pt-5 sm:pt-8'
        )}
      >
        {view === 'lobby' && (
          <LobbyView
            dataset={activeDataset}
            filteredCount={filteredPool.length}
            activeSubset={activeSubset}
            sessionMode={sessionMode}
            shuffleQuestions={shuffleQuestions}
            shuffleOptions={shuffleOptions}
            durationMinutes={durationMinutes}
            savedSession={savedSession}
            history={history}
            onChangeSubset={setActiveSubset}
            onChangeMode={setSessionMode}
            onToggleShuffleQuestions={setShuffleQuestions}
            onToggleShuffleOptions={setShuffleOptions}
            onChangeDuration={setDurationMinutes}
            onStartSession={() => startNewSession()}
            onOpenStudyReview={handleOpenStudyReview}
            onResumeSession={handleResumeSession}
            onDiscardSession={handleDiscardSession}
            onClearHistory={handleClearHistory}
          />
        )}

        {view === 'workspace' && session && (
          <WorkspaceView
            session={session}
            navHidden={navHidden}
            focusMode={focusMode}
            passageExpanded={passageExpanded}
            sidebarFilter={sidebarFilter}
            mobileDrawerOpen={mobileDrawerOpen}
            practiceStreak={practiceStreak}
            onTogglePassageExpanded={() => setPassageExpanded((p) => !p)}
            onChangeSidebarFilter={setSidebarFilter}
            onSetMobileDrawerOpen={setMobileDrawerOpen}
            onJumpToQuestion={handleJumpToQuestion}
            onPrevQuestion={handlePrevQuestion}
            onNextQuestion={handleNextQuestion}
            onToggleFlag={handleToggleFlag}
            onSelectOption={handleSelectOption}
            onSelectMatrix={handleSelectMatrix}
            onCheckCurrent={handleCheckCurrent}
            onClearAnswer={handleClearAnswer}
            onRequestFinish={handleRequestFinish}
            onExitToLobby={handleGoHome}
            onZoomMedia={setZoomMedia}
          />
        )}

        {view === 'results' && session && (
          <ResultsView
            session={session}
            reviewFilter={reviewFilter}
            celebrateOnMount={celebrateResults}
            onChangeReviewFilter={setReviewFilter}
            onRetryWrong={(wrongQs) =>
              startNewSession({
                customQuestions: wrongQs,
                modeOverride: 'practice',
                labelSuffix: ' (Remedial Soal Salah)'
              })
            }
            onBackToLobby={() => setView('lobby')}
            onZoomMedia={setZoomMedia}
          />
        )}
      </main>

      <ConfirmSubmitModal
        open={confirmOpen}
        bodyText={confirmBody}
        onClose={() => setConfirmOpen(false)}
        onConfirm={() => {
          setConfirmOpen(false);
          submitSession();
        }}
      />

      <ImportTxtModal
        open={importOpen}
        onClose={() => setImportOpen(false)}
        onImportParsed={handleImportParsed}
      />

      <ZoomModal media={zoomMedia} onClose={() => setZoomMedia(null)} />
    </div>
  );
}

export default App;
