import { BookOpen, ClipboardList, Lightbulb, Maximize2, Sparkles } from 'lucide-react';
import type { MathSolution } from '../types/quiz';
import { RichMathContent } from './RichMathContent';
import type { ZoomMediaPayload } from './ZoomModal';

type MathSolutionCardProps = {
  solution: MathSolution;
  onZoom?: (payload: ZoomMediaPayload) => void;
};

export function MathSolutionCard({ solution, onZoom }: MathSolutionCardProps) {
  return (
    <div className="mt-2 flex min-w-0 flex-col gap-3">
      {solution.summary && (
        <RichMathContent
          text=""
          html={solution.summary}
          trusted
          className="text-sm font-medium text-[var(--text-primary)]"
        />
      )}

      {solution.concept && (
        <div className="min-w-0 rounded-lg border border-[var(--blue-border)] bg-[var(--blue-bg)]/60 p-3 sm:p-3.5">
          <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--blue-text)] font-mono-meta">
            <Lightbulb className="h-3.5 w-3.5 shrink-0" />
            <span>Konsep Mudah Dipahami</span>
          </div>
          <RichMathContent
            text=""
            html={solution.concept}
            trusted
            className="text-[13.5px] leading-relaxed text-[var(--text-body)]"
          />
        </div>
      )}

      {solution.known && solution.known.length > 0 && (
        <div className="min-w-0 rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface)]/90 p-3 sm:p-3.5">
          <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-secondary)] font-mono-meta">
            <ClipboardList className="h-3.5 w-3.5 shrink-0" />
            <span>Diketahui &amp; Ditanya</span>
          </div>
          <ul className="m-0 list-disc space-y-1 pl-5 text-[13.5px] leading-relaxed text-[var(--text-body)]">
            {solution.known.map((item, i) => (
              <li key={i} className="min-w-0">
                <RichMathContent text="" html={item} trusted as="span" />
              </li>
            ))}
          </ul>
        </div>
      )}

      {(solution.formula || (solution.legend && solution.legend.length > 0)) && (
        <div className="min-w-0 rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface)] p-3 sm:p-3.5">
          <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-secondary)] font-mono-meta">
            <BookOpen className="h-3.5 w-3.5 shrink-0" />
            <span>{solution.formulaTitle || 'Rumus Buku Matematika'}</span>
          </div>

          {solution.formula && (
            <RichMathContent
              text=""
              html={solution.formula}
              trusted
              className="text-[14.5px] leading-relaxed text-[var(--text-primary)]"
            />
          )}

          {solution.legend && solution.legend.length > 0 && (
            <div className="mt-2.5">
              <div className="mb-1.5 font-mono-meta text-[10.5px] font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                Keterangan Simbol
              </div>
              <ul className="m-0 grid list-none grid-cols-1 gap-1.5 rounded-md border border-dashed border-[var(--border-strong)] bg-[var(--bg-subtle)] p-2.5 text-[12.5px] leading-snug text-[var(--text-body)] sm:grid-cols-2">
                {solution.legend.map((entry, idx) => (
                  <li key={idx} className="min-w-0">
                    <RichMathContent text="" html={entry} trusted as="span" />
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {solution.steps && solution.steps.length > 0 && (
        <ol className="m-0 flex list-none flex-col gap-2 p-0">
          {solution.steps.map((step, idx) => (
            <li
              key={idx}
              className="flex min-w-0 items-start gap-2.5 rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface)]/90 p-3"
            >
              <span className="font-mono-meta mt-0.5 grid h-5.5 w-5.5 shrink-0 place-items-center rounded-full bg-[var(--accent-dark)] text-[11px] font-semibold text-[var(--accent-fg)]">
                {idx + 1}
              </span>
              <div className="min-w-0 flex-1 text-[13.5px] leading-relaxed text-[var(--text-body)] [&_strong]:text-[var(--text-primary)]">
                <RichMathContent text="" html={step} trusted />
              </div>
            </li>
          ))}
        </ol>
      )}

      {solution.tableHtml && (
        <div className="w-full max-w-full overflow-x-auto rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface)]">
          <RichMathContent text="" html={solution.tableHtml} trusted />
        </div>
      )}

      {solution.diagramSvg && (
        <div className="min-w-0 rounded-lg border border-[var(--border-color)] bg-white p-3">
          <div className="mb-2 flex items-center justify-between gap-2">
            <span className="font-mono-meta text-[10.5px] font-semibold uppercase tracking-wider text-neutral-500">
              Diagram Penyelesaian
            </span>
            {onZoom && (
              <button
                type="button"
                onClick={() =>
                  onZoom({
                    kind: 'svg',
                    svg: solution.diagramSvg || '',
                    title: 'Diagram Penyelesaian'
                  })
                }
                className="inline-flex items-center gap-1 rounded-md border border-neutral-200 bg-neutral-50 px-2 py-1 text-[11px] font-medium text-neutral-700 transition hover:bg-neutral-100"
              >
                <Maximize2 className="h-3 w-3" />
                <span>Perbesar</span>
              </button>
            )}
          </div>
          <div
            onClick={() =>
              onZoom?.({
                kind: 'svg',
                svg: solution.diagramSvg || '',
                title: 'Diagram Penyelesaian'
              })
            }
            className="w-full max-w-full overflow-x-auto cursor-zoom-in [&>svg]:mx-auto [&>svg]:block [&>svg]:h-auto [&>svg]:min-w-[440px] [&>svg]:w-full [&>svg]:max-w-[620px] sm:[&>svg]:min-w-0"
            dangerouslySetInnerHTML={{ __html: solution.diagramSvg }}
          />
        </div>
      )}

      {solution.note && (
        <div className="flex min-w-0 items-start gap-2 rounded-md border-l-3 border-l-[var(--blue-text)] bg-[var(--blue-bg)]/55 px-3 py-2 text-[12.5px] leading-relaxed text-[var(--text-body)]">
          <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--blue-text)]" />
          <div className="min-w-0 flex-1">
            <RichMathContent text="" html={solution.note} trusted />
          </div>
        </div>
      )}
    </div>
  );
}
