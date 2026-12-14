// Renderiza Markdown + LaTeX ($...$ inline, $$...$$ em bloco).
import React, { useMemo } from 'react';
import { marked } from 'marked';
import katex from 'katex';

marked.setOptions({ gfm: true, breaks: false });

const CALLOUTS = {
  ACERTO: { icon: '✓', label: 'Acertos' },
  MELHORAR: { icon: '↗', label: 'Pontos a melhorar' },
  ERRO: { icon: '✗', label: 'Erro' },
  NOTA: { icon: '', label: 'Nota' },
  DICA: { icon: '→', label: 'Dica' },
  RESOLUCAO: { icon: '§', label: 'Resolução sugerida' },
  ATENCAO: { icon: '!', label: 'Atenção' },
};

function renderMath(src) {
  const store = [];
  const put = (html) => { store.push(html); return `\u0000M${store.length - 1}\u0000`; };
  const tex = (s, display) => {
    try { return katex.renderToString(s, { displayMode: display, throwOnError: false, strict: 'ignore' }); }
    catch { return s; }
  };
  let s = String(src ?? '');
  s = s.replace(/\$\$([\s\S]+?)\$\$/g, (_, m) => put(tex(m.trim(), true)));
  s = s.replace(/\\\[([\s\S]+?)\\\]/g, (_, m) => put(tex(m.trim(), true)));
  s = s.replace(/\\\(([\s\S]+?)\\\)/g, (_, m) => put(tex(m.trim(), false)));
  s = s.replace(/(^|[^\\$])\$([^$\n]+?)\$/g, (_, pre, m) => pre + put(tex(m, false)));
  return { s, store };
}

export function mdToHtml(src, { inline = false } = {}) {
  const { s, store } = renderMath(src);
  // Callouts estilo > [!ACERTO] Título
  let html = inline ? marked.parseInline(s) : marked.parse(s);
  html = html.replace(/<blockquote>\s*<p>\[!(\w+)\]\s*([^<\n]*)([\s\S]*?)<\/blockquote>/g, (all, kind, title, rest) => {
    const k = kind.toUpperCase(); const c = CALLOUTS[k];
    if (!c) return all;
    return `<div class="callout callout-${k.toLowerCase()}"><div class="callout-title"><span class="callout-icon">${c.icon}</span>${title.trim() || c.label}</div><div class="callout-body"><p>${rest}</div></div>`;
  });
  html = html.replace(/\u0000M(\d+)\u0000/g, (_, i) => store[+i]);
  return html;
}

export function Md({ children, inline, className }) {
  const html = useMemo(() => mdToHtml(children, { inline }), [children, inline]);
  const Tag = inline ? 'span' : 'div';
  return <Tag className={'md ' + (className || '')} dangerouslySetInnerHTML={{ __html: html }} />;
}

export function Tex({ children, display }) {
  const html = useMemo(() => {
    try { return katex.renderToString(String(children), { displayMode: !!display, throwOnError: false }); }
    catch { return String(children); }
  }, [children, display]);
  return <span dangerouslySetInnerHTML={{ __html: html }} />;
}
