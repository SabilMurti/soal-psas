import { useMemo } from 'react';
import { cn } from '../utils/cn';
import { renderHtmlWithKatex } from '../utils/mathHtml';

type RichMathContentProps = {
  text: string;
  html?: string;
  trusted: boolean;
  className?: string;
  as?: 'div' | 'span';
};

export function RichMathContent({
  text,
  html,
  trusted,
  className,
  as = 'div'
}: RichMathContentProps) {
  const renderedHtml = useMemo(() => {
    if (!trusted || !html) return null;
    return renderHtmlWithKatex(html);
  }, [trusted, html]);

  if (renderedHtml !== null) {
    const Tag = as;
    return (
      <Tag
        className={cn('rich-math-root', className)}
        dangerouslySetInnerHTML={{ __html: renderedHtml }}
      />
    );
  }

  const Tag = as;
  return (
    <Tag className={cn('whitespace-pre-line break-words [overflow-wrap:anywhere]', className)}>
      {text}
    </Tag>
  );
}
