import type { GradeId, HistoryEntry, QuizSession } from '../types/quiz';

const FONT_KEY = 'psas_studio_font_size_v2';
const NAV_HIDDEN_KEY = 'psas_studio_nav_hidden_v1';
const THEME_KEY = 'psas_studio_theme_v1';

export type ThemeMode = 'light' | 'dark';

function sessionKeyFor(grade: GradeId): string {
  return grade === '11' ? 'psas_studio_active_session_v2_xi_v1' : 'psas_studio_active_session_v2';
}

function historyKeyFor(grade: GradeId): string {
  return grade === '11' ? 'psas_studio_history_v2_xi_v1' : 'psas_studio_history_v2';
}

export function loadSavedSession(grade: GradeId): QuizSession | null {
  try {
    const raw = localStorage.getItem(sessionKeyFor(grade));
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<QuizSession>;
    if (!parsed || !Array.isArray(parsed.questions) || parsed.questions.length === 0) return null;
    return {
      grade: parsed.grade || grade,
      datasetId: parsed.datasetId || 'pai',
      datasetTitle: parsed.datasetTitle || 'Sesi PSAS',
      mode: parsed.mode === 'exam' ? 'exam' : 'practice',
      isStudyMode: Boolean(parsed.isStudyMode),
      questions: parsed.questions,
      currentIndex:
        typeof parsed.currentIndex === 'number' && Number.isFinite(parsed.currentIndex)
          ? Math.min(parsed.questions.length - 1, Math.max(0, Math.floor(parsed.currentIndex)))
          : 0,
      answers: parsed.answers && typeof parsed.answers === 'object' ? parsed.answers : {},
      checked: parsed.checked && typeof parsed.checked === 'object' ? parsed.checked : {},
      flagged: parsed.flagged && typeof parsed.flagged === 'object' ? parsed.flagged : {},
      submitted: Boolean(parsed.submitted),
      startedAt: typeof parsed.startedAt === 'number' ? parsed.startedAt : Date.now(),
      elapsedSeconds: typeof parsed.elapsedSeconds === 'number' ? parsed.elapsedSeconds : 0,
      durationSeconds: typeof parsed.durationSeconds === 'number' ? parsed.durationSeconds : 0,
      remainingSeconds: typeof parsed.remainingSeconds === 'number' ? parsed.remainingSeconds : 0
    };
  } catch {
    return null;
  }
}

export function saveActiveSession(grade: GradeId, session: QuizSession | null): void {
  if (!session || session.submitted) return;
  try {
    localStorage.setItem(sessionKeyFor(grade), JSON.stringify(session));
  } catch {
    // Ignore storage quota errors
  }
}

export function clearSavedSession(grade: GradeId): void {
  try {
    localStorage.removeItem(sessionKeyFor(grade));
  } catch {
    // Ignore
  }
}

export function getHistory(grade: GradeId): HistoryEntry[] {
  try {
    const raw = localStorage.getItem(historyKeyFor(grade));
    const list = raw ? JSON.parse(raw) : [];
    return Array.isArray(list) ? (list as HistoryEntry[]) : [];
  } catch {
    return [];
  }
}

export function pushHistory(grade: GradeId, entry: HistoryEntry): HistoryEntry[] {
  const next = [entry, ...getHistory(grade)].slice(0, 8);
  try {
    localStorage.setItem(historyKeyFor(grade), JSON.stringify(next));
  } catch {
    // Ignore
  }
  return next;
}

export function clearHistory(grade: GradeId): void {
  try {
    localStorage.removeItem(historyKeyFor(grade));
  } catch {
    // Ignore
  }
}

export function loadFontSize(): number {
  try {
    const saved = parseFloat(localStorage.getItem(FONT_KEY) || '');
    if (!Number.isNaN(saved)) return Math.min(20, Math.max(13, saved));
  } catch {
    // Ignore
  }
  return 15.5;
}

export function saveFontSize(size: number): number {
  const clamped = Math.min(20, Math.max(13, size));
  try {
    localStorage.setItem(FONT_KEY, String(clamped));
  } catch {
    // Ignore
  }
  return clamped;
}

export function loadNavHidden(): boolean {
  try {
    return localStorage.getItem(NAV_HIDDEN_KEY) === '1';
  } catch {
    return false;
  }
}

export function saveNavHidden(hidden: boolean): void {
  try {
    localStorage.setItem(NAV_HIDDEN_KEY, hidden ? '1' : '0');
  } catch {
    // Ignore
  }
}

export function loadTheme(): ThemeMode {
  try {
    const raw = localStorage.getItem(THEME_KEY);
    if (raw === 'dark' || raw === 'light') return raw;
  } catch {
    // Ignore
  }
  return 'light';
}

export function saveTheme(theme: ThemeMode): void {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Ignore
  }
}
