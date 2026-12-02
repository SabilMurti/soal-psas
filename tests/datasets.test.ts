import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { BUILTIN_DATASETS_BY_GRADE } from '../client/src/data';
import { renderHtmlWithKatex } from '../client/src/utils/mathHtml';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

describe('PSAS datasets integrity', () => {
  it('contains exact question counts for Grade XII and Grade XI', () => {
    expect(BUILTIN_DATASETS_BY_GRADE['12'].pai.questions).toHaveLength(30);
    expect(BUILTIN_DATASETS_BY_GRADE['12'].bindo.questions).toHaveLength(20);
    expect(BUILTIN_DATASETS_BY_GRADE['12'].mtk.questions).toHaveLength(15);
    expect(BUILTIN_DATASETS_BY_GRADE['11'].pai.questions).toHaveLength(30);
    expect(BUILTIN_DATASETS_BY_GRADE['11'].bindo.questions).toHaveLength(20);
    expect(BUILTIN_DATASETS_BY_GRADE['11'].mtk.questions).toHaveLength(15);
    expect(BUILTIN_DATASETS_BY_GRADE['11'].inggris.questions).toHaveLength(20);
    expect(BUILTIN_DATASETS_BY_GRADE['11'].pkn.questions).toHaveLength(30);
    expect(BUILTIN_DATASETS_BY_GRADE['11'].bjawa.questions).toHaveLength(20);
    expect(BUILTIN_DATASETS_BY_GRADE['11'].kik.questions).toHaveLength(30);
  });

  it('ensures every question has valid answer keys, explanations, and images on disk', () => {
    for (const gradeMap of Object.values(BUILTIN_DATASETS_BY_GRADE)) {
      for (const dataset of Object.values(gradeMap)) {
        for (const q of dataset.questions) {
          if (q.image) {
            const imgPath = path.join(repoRoot, q.image.src);
            expect(fs.existsSync(imgPath), `Missing image ${imgPath}`).toBe(true);
          }
          expect(q.id).toBeTruthy();
          expect(q.prompt).toBeTruthy();
          expect(q.explanation).toBeTruthy();
          if (q.type === 'pg') {
            expect(typeof q.answer).toBe('string');
            expect(q.options?.some((o) => o.key === q.answer)).toBe(true);
          } else if (q.type === 'pgk') {
            expect(Array.isArray(q.answer)).toBe(true);
            expect((q.answer as string[]).length).toBeGreaterThan(0);
          } else if (q.type === 'kategori') {
            expect(q.columns?.length).toBeGreaterThan(1);
            expect(q.rows?.length).toBeGreaterThan(0);
            for (const row of q.rows || []) {
              expect(q.columns).toContain(row.answer);
            }
          }
        }
      }
    }
  });

  it('verifies all Matematika XI and XII images exist on disk and KaTeX renders with zero errors', () => {
    for (const grade of ['11', '12'] as const) {
      const mtk = BUILTIN_DATASETS_BY_GRADE[grade].mtk;
      for (const q of mtk.questions) {
        if (q.image) {
          const imgPath = path.join(repoRoot, q.image.src);
          expect(fs.existsSync(imgPath), `Missing image ${imgPath}`).toBe(true);
        }

        expect(q.solution).toBeDefined();
        const fields = [
          q.promptHtml,
          ...(q.options || []).map((o) => o.html),
          ...(q.rows || []).map((r) => r.html),
          q.solution?.summary,
          q.solution?.concept,
          ...(q.solution?.known || []),
          q.solution?.formula,
          ...(q.solution?.legend || []),
          ...(q.solution?.steps || []),
          q.solution?.tableHtml,
          q.solution?.note
        ].filter((v): v is string => Boolean(v));

        for (const raw of fields) {
          const rendered = renderHtmlWithKatex(raw);
          expect(rendered).not.toContain('katex-error');
        }
      }
    }
  });
});
