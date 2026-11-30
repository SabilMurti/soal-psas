import type { GradeId } from '../types/quiz';

export function getMetaContent(name: string): string | null {
  if (typeof document === 'undefined') return null;
  const el = document.querySelector(`meta[name="${name}"]`);
  return el ? el.getAttribute('content') : null;
}

export function getInitialGrade(): GradeId {
  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
    const paramGrade = params.get('kelas');
    if (paramGrade === '11' || paramGrade === '12') return paramGrade;
  }
  const metaGrade = getMetaContent('psas-grade');
  if (metaGrade === '11') return '11';
  if (typeof window !== 'undefined' && /\/11(\/|$)/.test(window.location.pathname)) {
    return '11';
  }
  return '12';
}

export function getRootPrefix(): string {
  const metaRoot = getMetaContent('psas-root');
  if (metaRoot === '../' || metaRoot === './') return metaRoot;
  if (typeof window !== 'undefined' && /\/11(\/|$)/.test(window.location.pathname)) {
    return '../';
  }
  return './';
}

export function resolveAssetUrl(relativePath: string): string {
  if (!relativePath || /^(?:https?:)?\/\/|^javascript:|^data:/i.test(relativePath)) {
    return '';
  }
  const normalized = relativePath.replace(/^\.?\//, '');
  const prefix = getRootPrefix();
  return `${prefix}${normalized}`;
}
