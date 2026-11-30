import katex from 'katex';

function renderTex(tex: string, displayMode: boolean): string {
  try {
    const html = katex.renderToString(tex.trim(), {
      displayMode,
      throwOnError: false,
      strict: 'ignore'
    });
    return displayMode ? `<span class="katex-display-wrap">${html}</span>` : html;
  } catch {
    return tex;
  }
}

function replaceMathTokens(segment: string): string {
  let out = '';
  let i = 0;
  const n = segment.length;

  while (i < n) {
    // Skip escaped dollar \$
    if (segment[i] === '\\' && segment[i + 1] === '$') {
      out += '$';
      i += 2;
      continue;
    }

    // Display math: $$ ... $$
    if (segment[i] === '$' && segment[i + 1] === '$') {
      const end = segment.indexOf('$$', i + 2);
      if (end !== -1) {
        const tex = segment.slice(i + 2, end);
        out += renderTex(tex, true);
        i = end + 2;
        continue;
      }
    }

    // Display math: \[ ... \]
    if (segment[i] === '\\' && segment[i + 1] === '[') {
      const end = segment.indexOf('\\]', i + 2);
      if (end !== -1) {
        const tex = segment.slice(i + 2, end);
        out += renderTex(tex, true);
        i = end + 2;
        continue;
      }
    }

    // Inline math: \( ... \)
    if (segment[i] === '\\' && segment[i + 1] === '(') {
      const end = segment.indexOf('\\)', i + 2);
      if (end !== -1) {
        const tex = segment.slice(i + 2, end);
        out += renderTex(tex, false);
        i = end + 2;
        continue;
      }
    }

    // Inline math: $ ... $
    if (segment[i] === '$') {
      let end = i + 1;
      let found = -1;
      while (end < n) {
        if (segment[end] === '\\') {
          end += 2;
          continue;
        }
        if (segment[end] === '\n') break;
        if (segment[end] === '$') {
          found = end;
          break;
        }
        end += 1;
      }
      if (found !== -1 && found > i + 1) {
        const tex = segment.slice(i + 1, found);
        out += renderTex(tex, false);
        i = found + 1;
        continue;
      }
    }

    out += segment[i];
    i += 1;
  }

  return out;
}

export function renderHtmlWithKatex(rawHtml: string): string {
  if (!rawHtml) return '';
  // Preserve <svg>...</svg> blocks untouched
  const parts = rawHtml.split(/(<svg[\s\S]*?<\/svg>)/gi);
  return parts
    .map((part) => (part.toLowerCase().startsWith('<svg') ? part : replaceMathTokens(part)))
    .join('');
}
