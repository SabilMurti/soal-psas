import type { Question, QuestionType } from '../types/quiz';

export type ParsedTxtResult = {
  title: string;
  questions: Question[];
};

export function parseCustomTxt(raw: string): ParsedTxtResult {
  const lines = raw.replace(/\r\n/g, '\n').split('\n');
  let headerTitle = 'Paket Soal Impor TXT';
  const questions: Question[] = [];
  let current: Question | null = null;
  let readingPrompt = false;

  const flushCurrent = () => {
    if (!current) return;
    if (current.type === 'pg' && current.options && current.options.length > 0 && current.answer) {
      questions.push(current);
    } else if (
      current.type === 'pgk' &&
      current.options &&
      current.options.length > 0 &&
      Array.isArray(current.answer) &&
      current.answer.length > 0
    ) {
      questions.push(current);
    } else if (current.type === 'kategori' && current.rows && current.rows.length > 0) {
      questions.push(current);
    }
    current = null;
  };

  lines.forEach((rawLine) => {
    const line = rawLine.trim();
    if (!line) return;

    if (line.startsWith('HEADER:')) {
      headerTitle = line.replace('HEADER:', '').trim() || headerTitle;
      return;
    }
    if (line.startsWith('KEYWORDS:')) return;

    const qStart = line.match(/^(\d+)\.\s*\[(PG|PGK|BS)\]\s*(.*)$/i);
    if (qStart) {
      flushCurrent();
      const typeRaw = qStart[2].toUpperCase();
      const type: QuestionType = typeRaw === 'BS' ? 'kategori' : (typeRaw.toLowerCase() as QuestionType);
      current = {
        id: `custom-${questions.length + 1}`,
        number: Number(qStart[1]),
        type,
        topic: typeRaw,
        prompt: qStart[3] || '',
        options: [],
        columns: type === 'kategori' ? ['Benar', 'Salah'] : undefined,
        rows: type === 'kategori' ? [] : undefined,
        answer: type === 'pgk' ? [] : '',
        explanation: 'Kunci diambil langsung dari berkas TXT yang diimpor.'
      };
      readingPrompt = true;
      return;
    }

    if (!current) return;

    const optMatch = line.match(/^(\[[✓✔xX]\]\s*)?([A-E])\.\s*(.+)$/);
    if (optMatch && (current.type === 'pg' || current.type === 'pgk')) {
      readingPrompt = false;
      const isCorrect = Boolean(optMatch[1]);
      const key = optMatch[2];
      const text = optMatch[3].trim();
      current.options = current.options || [];
      current.options.push({ key, text });
      if (isCorrect) {
        if (current.type === 'pg') {
          current.answer = key;
        } else {
          const arr = Array.isArray(current.answer) ? current.answer : [];
          arr.push(key);
          current.answer = arr;
        }
      }
      return;
    }

    const bsMatch = line.match(/^-\s*\[(BENAR|SALAH|TEPAT|TIDAK TEPAT|SESUAI|TIDAK SESUAI)\]\s*(.+)$/i);
    if (bsMatch && current.type === 'kategori') {
      readingPrompt = false;
      const verdictRaw = bsMatch[1].toUpperCase();
      const isTrue = ['BENAR', 'TEPAT', 'SESUAI'].includes(verdictRaw);
      current.rows = current.rows || [];
      current.rows.push({
        id: `r${current.rows.length + 1}`,
        text: bsMatch[2].trim(),
        answer: isTrue ? 'Benar' : 'Salah'
      });
      return;
    }

    if (readingPrompt) {
      current.prompt = current.prompt ? `${current.prompt}\n${line}` : line;
    }
  });

  flushCurrent();
  return { title: headerTitle, questions };
}
