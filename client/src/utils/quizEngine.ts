import type {
  Question,
  QuestionAnswer,
  QuestionEvaluation,
  QuestionType,
  QuizSession
} from '../types/quiz';

export const TYPE_LABELS: Record<QuestionType, string> = {
  pg: 'Pilihan Ganda',
  pgk: 'PG Kompleks (MCMA)',
  kategori: 'Matriks / Kategori'
};

export const SUBSET_LABELS: Record<'all' | QuestionType, string> = {
  all: 'Semua',
  pg: 'Pilihan Ganda',
  pgk: 'PG Kompleks',
  kategori: 'Matriks / Kategori'
};

export function isTrustedDataset(datasetId?: string | null): boolean {
  return Boolean(datasetId && datasetId !== 'custom');
}

export function shuffleArray<T>(arr: readonly T[]): T[] {
  const copy = arr.slice();
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function formatDuration(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const hrs = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  const mm = String(mins).padStart(2, '0');
  const ss = String(secs).padStart(2, '0');
  return hrs > 0 ? `${hrs}:${mm}:${ss}` : `${mm}:${ss}`;
}

export function isQuestionAnswered(q: Question, ans: QuestionAnswer): boolean {
  if (q.type === 'pg') return typeof ans === 'string' && ans.length > 0;
  if (q.type === 'pgk') return Array.isArray(ans) && ans.length > 0;
  if (q.type === 'kategori') {
    return Boolean(ans && typeof ans === 'object' && !Array.isArray(ans) && Object.keys(ans).length > 0);
  }
  return false;
}

export function isQuestionComplete(q: Question, ans: QuestionAnswer): boolean {
  if (q.type === 'kategori') {
    if (!ans || typeof ans !== 'object' || Array.isArray(ans) || !q.rows) return false;
    const record = ans as Record<string, string>;
    return q.rows.every((r) => Boolean(record[r.id]));
  }
  return isQuestionAnswered(q, ans);
}

export function evaluateQuestion(q: Question, ans: QuestionAnswer): QuestionEvaluation {
  if (!isQuestionAnswered(q, ans)) {
    return { status: 'unanswered', score: 0, maxScore: 1 };
  }

  if (q.type === 'pg') {
    const correct = ans === q.answer;
    return { status: correct ? 'correct' : 'wrong', score: correct ? 1 : 0, maxScore: 1 };
  }

  if (q.type === 'pgk') {
    const selected = new Set(Array.isArray(ans) ? ans : []);
    const expected = new Set(Array.isArray(q.answer) ? q.answer : []);
    let hits = 0;
    let falsePos = 0;
    selected.forEach((k) => {
      if (expected.has(k)) hits += 1;
      else falsePos += 1;
    });
    const exact = hits === expected.size && falsePos === 0;
    const rawScore = expected.size > 0 ? Math.max(0, (hits - falsePos) / expected.size) : 0;
    const status = exact ? 'correct' : rawScore > 0 ? 'partial' : 'wrong';
    return { status, score: exact ? 1 : Number(rawScore.toFixed(2)), maxScore: 1 };
  }

  if (q.type === 'kategori' && q.rows) {
    const record = (ans && typeof ans === 'object' && !Array.isArray(ans) ? ans : {}) as Record<
      string,
      string
    >;
    let correctRows = 0;
    const totalRows = q.rows.length;
    q.rows.forEach((r) => {
      if (record[r.id] === r.answer) correctRows += 1;
    });
    const ratio = totalRows > 0 ? correctRows / totalRows : 0;
    const status = correctRows === totalRows ? 'correct' : correctRows > 0 ? 'partial' : 'wrong';
    return { status, score: Number(ratio.toFixed(2)), maxScore: 1 };
  }

  return { status: 'unanswered', score: 0, maxScore: 1 };
}

export function formatCorrectKeyText(q: Question): string {
  if (q.type === 'pg') return `Kunci: ${String(q.answer || '')}`;
  if (q.type === 'pgk') {
    const list = Array.isArray(q.answer) ? q.answer : [];
    return `Kunci: ${list.join(', ')}`;
  }
  if (q.type === 'kategori' && q.rows) {
    return `Kunci: ${q.rows.map((r, i) => `${i + 1}. ${r.answer}`).join(' · ')}`;
  }
  return '';
}

export function formatUserAnswerText(q: Question, ans: QuestionAnswer): string {
  if (!isQuestionAnswered(q, ans)) return 'Tidak dijawab';
  if (q.type === 'pg' && typeof ans === 'string') {
    const opt = q.options?.find((o) => o.key === ans);
    return opt ? `${ans}. ${opt.text}` : ans;
  }
  if (q.type === 'pgk' && Array.isArray(ans)) {
    return ans.slice().sort().join(', ');
  }
  if (q.type === 'kategori' && q.rows && ans && typeof ans === 'object' && !Array.isArray(ans)) {
    const record = ans as Record<string, string>;
    return q.rows.map((r, i) => `${i + 1}. ${record[r.id] || '—'}`).join(' · ');
  }
  return '';
}

export function buildSessionQuestions(
  sourceQuestions: readonly Question[],
  shuffleQ: boolean,
  shuffleOpts: boolean
): Question[] {
  const base = shuffleQ ? shuffleArray(sourceQuestions) : sourceQuestions.slice();
  return base.map((q) => {
    const cloned: Question = structuredClone(q);
    if (shuffleOpts && (cloned.type === 'pg' || cloned.type === 'pgk') && cloned.options) {
      const letters = ['A', 'B', 'C', 'D', 'E', 'F'];
      const oldAnswerSet = new Set(
        cloned.type === 'pg'
          ? [String(cloned.answer || '')]
          : Array.isArray(cloned.answer)
            ? cloned.answer
            : []
      );
      const shuffled = shuffleArray(cloned.options);
      const newCorrect: string[] = [];
      cloned.options = shuffled.map((opt, idx) => {
        const newKey = letters[idx] || opt.key;
        if (oldAnswerSet.has(opt.key)) newCorrect.push(newKey);
        return opt.html ? { key: newKey, text: opt.text, html: opt.html } : { key: newKey, text: opt.text };
      });
      cloned.answer = cloned.type === 'pg' ? newCorrect[0] : newCorrect.sort();
    }
    return cloned;
  });
}

export type EvaluatedItem = {
  q: Question;
  idx: number;
  ev: QuestionEvaluation;
};

export type ComputedResults = {
  totalPoints: number;
  maxPoints: number;
  score100: number;
  correctCount: number;
  partialCount: number;
  wrongCount: number;
  emptyCount: number;
  byType: Record<string, { earned: number; max: number }>;
  byTopic: Record<string, { earned: number; max: number }>;
  evaluated: EvaluatedItem[];
};

export function computeResults(session: QuizSession): ComputedResults {
  let totalPoints = 0;
  let correctCount = 0;
  let partialCount = 0;
  let wrongCount = 0;
  let emptyCount = 0;

  const byType: Record<string, { earned: number; max: number }> = {
    pg: { earned: 0, max: 0 },
    pgk: { earned: 0, max: 0 },
    kategori: { earned: 0, max: 0 }
  };
  const byTopic: Record<string, { earned: number; max: number }> = {};

  const evaluated: EvaluatedItem[] = session.questions.map((q, idx) => {
    const ev = evaluateQuestion(q, session.answers[q.id]);
    totalPoints += ev.score;
    if (ev.status === 'correct') correctCount += 1;
    else if (ev.status === 'partial') partialCount += 1;
    else if (ev.status === 'unanswered') emptyCount += 1;
    else wrongCount += 1;

    if (!byType[q.type]) byType[q.type] = { earned: 0, max: 0 };
    byType[q.type].earned += ev.score;
    byType[q.type].max += 1;

    const topicKey = q.topic || 'Umum';
    if (!byTopic[topicKey]) byTopic[topicKey] = { earned: 0, max: 0 };
    byTopic[topicKey].earned += ev.score;
    byTopic[topicKey].max += 1;

    return { q, idx, ev };
  });

  const maxPoints = session.questions.length;
  const score100 = maxPoints > 0 ? Math.round((totalPoints / maxPoints) * 100) : 0;

  return {
    totalPoints: Number(totalPoints.toFixed(2)),
    maxPoints,
    score100,
    correctCount,
    partialCount,
    wrongCount,
    emptyCount,
    byType,
    byTopic,
    evaluated
  };
}

export function buildExportSummaryText(session: QuizSession): string {
  const stats = computeResults(session);
  const lines = [
    `HASIL VALIDASI PSAS — ${session.datasetTitle}`,
    `Skor Akhir: ${stats.score100} (${stats.totalPoints}/${stats.maxPoints})`,
    `Waktu: ${formatDuration(session.elapsedSeconds)}`,
    `Benar: ${stats.correctCount} | Sebagian: ${stats.partialCount} | Salah: ${stats.wrongCount} | Kosong: ${stats.emptyCount}`,
    '',
    '--- RINCIAN JAWABAN ---'
  ];

  stats.evaluated.forEach(({ q, idx, ev }) => {
    lines.push(
      `${idx + 1}. [${ev.status.toUpperCase()}] ${q.topic || ''}`,
      `   Jawaban: ${formatUserAnswerText(q, session.answers[q.id])}`,
      `   ${formatCorrectKeyText(q)}`,
      q.explanation ? `   Pembahasan: ${q.explanation}` : '',
      ''
    );
  });

  return lines.join('\n');
}
