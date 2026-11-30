import { describe, expect, it } from 'vitest';
import type { Question, QuizSession } from '../client/src/types/quiz';
import { getInitialGrade, resolveAssetUrl } from '../client/src/utils/assetUrl';
import {
  buildExportSummaryText,
  buildSessionQuestions,
  computeResults,
  evaluateQuestion,
  isQuestionAnswered,
  isQuestionComplete
} from '../client/src/utils/quizEngine';
import { loadSavedSession } from '../client/src/utils/storage';
import { parseCustomTxt } from '../client/src/utils/txtParser';

const pgQ: Question = {
  id: 'q1',
  number: 1,
  type: 'pg',
  topic: 'Aljabar',
  prompt: '2 + 2 = ?',
  options: [
    { key: 'A', text: '3' },
    { key: 'B', text: '4' },
    { key: 'C', text: '5' }
  ],
  answer: 'B'
};

const pgkQ: Question = {
  id: 'q2',
  number: 2,
  type: 'pgk',
  topic: 'Prima',
  prompt: 'Pilih bilangan prima',
  options: [
    { key: 'A', text: '2' },
    { key: 'B', text: '3' },
    { key: 'C', text: '4' },
    { key: 'D', text: '5' }
  ],
  answer: ['A', 'B', 'D']
};

const katQ: Question = {
  id: 'q3',
  number: 3,
  type: 'kategori',
  topic: 'Logika',
  prompt: 'Benar atau Salah',
  columns: ['Benar', 'Salah'],
  rows: [
    { id: 'r1', text: '1 + 1 = 2', answer: 'Benar' },
    { id: 'r2', text: '1 + 1 = 3', answer: 'Salah' }
  ]
};

describe('quizEngine', () => {
  it('evaluates PG questions accurately', () => {
    expect(evaluateQuestion(pgQ, undefined)).toEqual({
      status: 'unanswered',
      score: 0,
      maxScore: 1
    });
    expect(evaluateQuestion(pgQ, 'B')).toEqual({ status: 'correct', score: 1, maxScore: 1 });
    expect(evaluateQuestion(pgQ, 'A')).toEqual({ status: 'wrong', score: 0, maxScore: 1 });
  });

  it('evaluates PGK questions with partial scoring and false-positive penalty', () => {
    expect(evaluateQuestion(pgkQ, ['A', 'B', 'D'])).toEqual({
      status: 'correct',
      score: 1,
      maxScore: 1
    });
    expect(evaluateQuestion(pgkQ, ['A', 'B'])).toEqual({
      status: 'partial',
      score: 0.67,
      maxScore: 1
    });
    expect(evaluateQuestion(pgkQ, ['A', 'C'])).toEqual({
      status: 'wrong',
      score: 0,
      maxScore: 1
    });
  });

  it('evaluates kategori matrix questions and completion flags', () => {
    expect(isQuestionAnswered(katQ, { r1: 'Benar' })).toBe(true);
    expect(isQuestionComplete(katQ, { r1: 'Benar' })).toBe(false);
    expect(isQuestionComplete(katQ, { r1: 'Benar', r2: 'Salah' })).toBe(true);

    expect(evaluateQuestion(katQ, { r1: 'Benar' })).toEqual({
      status: 'partial',
      score: 0.5,
      maxScore: 1
    });
    expect(evaluateQuestion(katQ, { r1: 'Benar', r2: 'Salah' })).toEqual({
      status: 'correct',
      score: 1,
      maxScore: 1
    });
  });

  it('remaps option answers correctly when shuffling options', () => {
    const built = buildSessionQuestions([pgQ, pgkQ], false, true);
    const shuffledPg = built[0];
    const correctPgOpt = shuffledPg.options?.find((o) => o.key === shuffledPg.answer);
    expect(correctPgOpt?.text).toBe('4');

    const shuffledPgk = built[1];
    const expectedTexts = shuffledPgk.options
      ?.filter((o) => (shuffledPgk.answer as string[]).includes(o.key))
      .map((o) => o.text)
      .sort();
    expect(expectedTexts).toEqual(['2', '3', '5']);
  });

  it('computes aggregated results and export summary', () => {
    const session: QuizSession = {
      grade: '11',
      datasetId: 'mtk',
      datasetTitle: 'Matematika — Kelas XI',
      mode: 'exam',
      questions: [pgQ, pgkQ, katQ],
      currentIndex: 0,
      answers: {
        q1: 'B',
        q2: ['A', 'B'],
        q3: { r1: 'Benar', r2: 'Benar' }
      },
      checked: {},
      flagged: {},
      submitted: true,
      startedAt: 0,
      elapsedSeconds: 125,
      durationSeconds: 3600,
      remainingSeconds: 3475
    };

    const res = computeResults(session);
    expect(res.totalPoints).toBe(2.17);
    expect(res.score100).toBe(72);
    expect(res.correctCount).toBe(1);
    expect(res.partialCount).toBe(2);

    const exported = buildExportSummaryText(session);
    expect(exported).toContain('Skor Akhir: 72');
    expect(exported).toContain('Waktu: 02:05');
  });
});

describe('parseCustomTxt', () => {
  it('parses PG, PGK, and BS blocks cleanly', () => {
    const raw = `
HEADER: Uji Coba Soal
KEYWORDS: latihan

1. [PG] Berapa 3 x 3?
Baris lanjutan soal
A. 6
[✓] B. 9
C. 12

2. [PGK] Pilih huruf vokal!
[✓] A. a
B. b
[x] C. i

3. [BS] Cek pernyataan!
- [BENAR] Bumi bulat.
- [TIDAK SESUAI] Es mendidih pada 0C.
`;
    const parsed = parseCustomTxt(raw);
    expect(parsed.title).toBe('Uji Coba Soal');
    expect(parsed.questions).toHaveLength(3);
    expect(parsed.questions[0].prompt).toContain('Baris lanjutan soal');
    expect(parsed.questions[0].answer).toBe('B');
    expect(parsed.questions[1].answer).toEqual(['A', 'C']);
    expect(parsed.questions[2].rows?.map((r) => r.answer)).toEqual(['Benar', 'Salah']);
  });

  it('returns empty questions for invalid input', () => {
    expect(parseCustomTxt('random text without format').questions).toEqual([]);
  });
});

describe('assetUrl helpers', () => {
  it('resolves asset paths relative to psas-root meta tag', () => {
    document.head.innerHTML =
      '<meta name="psas-grade" content="12"><meta name="psas-root" content="./">';
    expect(getInitialGrade()).toBe('12');
    expect(resolveAssetUrl('11/assets/mtk/q1-koperasi-sejahtera.png')).toBe(
      './11/assets/mtk/q1-koperasi-sejahtera.png'
    );

    document.head.innerHTML =
      '<meta name="psas-grade" content="11"><meta name="psas-root" content="../">';
    expect(getInitialGrade()).toBe('11');
    expect(resolveAssetUrl('11/assets/mtk/q1-koperasi-sejahtera.png')).toBe(
      '../11/assets/mtk/q1-koperasi-sejahtera.png'
    );
    expect(resolveAssetUrl('javascript:alert(1)')).toBe('');
    expect(resolveAssetUrl('https://evil.example/a.png')).toBe('');
    document.head.innerHTML = '';
  });

  it('falls back to /11 pathname when psas-grade meta is absent and clamps out-of-range saved currentIndex', () => {
    document.head.innerHTML = '';
    const origUrl = window.location.href;
    window.history.replaceState(null, '', '/11');
    expect(getInitialGrade()).toBe('11');
    window.history.replaceState(null, '', origUrl);

    localStorage.setItem(
      'psas_studio_active_session_v2_xi_v1',
      JSON.stringify({
        grade: '11',
        datasetId: 'mtk',
        questions: [pgQ, pgkQ],
        currentIndex: 99,
        answers: {}
      })
    );
    const loaded = loadSavedSession('11');
    expect(loaded?.currentIndex).toBe(1);
    localStorage.clear();
  });
});
