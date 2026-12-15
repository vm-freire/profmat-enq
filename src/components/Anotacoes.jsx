// Ferramentas de estudo da leitura: marca-texto, notas presas ao trecho e caderno que acompanha a leitura.
// Tudo fica salvo na conta do aluno (store -> Firestore).
import React, { createContext, useContext, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useStore, getNotas, setNotas } from '../lib/store.js';

export const CORES = [
  { id: 'amarelo', nome: 'Amarelo' },
  { id: 'verde', nome: 'Verde' },
  { id: 'rosa', nome: 'Rosa' },
  { id: 'azul', nome: 'Azul' },
];
const Ctx = createContext(null);
const novoId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

// ---------- texto da seção (só o conteúdo renderizado pelo Markdown, sem o MathML escondido do KaTeX) ----------
function textNodes(root) {
  const out = [];
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode: (n) => {
      const p = n.parentElement;
      if (!p || !n.nodeValue) return NodeFilter.FILTER_REJECT;
      if (p.closest('.katex-mathml, .nota-card, .no-grifo, button')) return NodeFilter.FILTER_REJECT;
      if (!p.closest('.md')) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    },
  });
  for (let n = w.nextNode(); n; n = w.nextNode()) out.push(n);
  return out;
}
function pointToOffset(root, container, off) {
  let total = 0;
  for (const t of textNodes(root)) {
    if (t === container) return total + Math.min(off, t.length);
    const r = document.createRange(); r.selectNodeContents(t);
    const c = r.comparePoint(container, off);
    if (c < 0) return total;
    total += t.length;
  }
  return total;
}
// Se a seleção cortar uma fórmula pela metade, pega a fórmula inteira.
function snapKatex(range) {
  const r = range.cloneRange();
  const ks = (n) => (n.nodeType === 1 ? n : n.parentElement)?.closest('.katex');
  const a = ks(r.startContainer); if (a) r.setStartBefore(a);
  const b = ks(r.endContainer); if (b) r.setEndAfter(b);
  return r;
}
function unwrap(root) {
  root.querySelectorAll('mark.ug').forEach((m) => m.replaceWith(...m.childNodes));
  root.normalize();
}
function wrap(root, g) {
  let total = 0; const segs = [];
  for (const t of textNodes(root)) {
    const s = total, e = total + t.length; total = e;
    const a = Math.max(g.start, s), b = Math.min(g.end, e);
    if (b > a) segs.push([t, a - s, b - s]);
  }
  segs.reverse().forEach(([t, a, b]) => {
    if (!t.nodeValue.slice(a, b).trim()) return;
    const mid = a > 0 ? t.splitText(a) : t;
    mid.splitText(b - a);
    const m = document.createElement('mark');
    m.className = 'ug ug-' + g.cor + (g.nota !== undefined ? ' ug-nota' : '');
    m.dataset.id = g.id;
    mid.replaceWith(m); m.appendChild(mid);
  });
}

// ---------- provedor: envolve o artigo da leitura ----------
export function Anotavel({ k, children }) {
  useStore();
  const notas = getNotas(k);
  const wrapRef = useRef(null);
  const [tool, setTool] = useState(null); // {x,y, range?:{sec,start,end,texto}, id?}
  const [abrirNota, setAbrirNota] = useState(null);
  const [margem, setMargem] = useState(false);
  const [tops, setTops] = useState({});

  // aplica os grifos salvos no texto
  useLayoutEffect(() => {
    const root = wrapRef.current; if (!root) return;
    root.querySelectorAll('[data-sec]').forEach((sec) => {
      unwrap(sec);
      notas.grifos.filter((g) => String(g.sec) === sec.dataset.sec).sort((a, b) => a.start - b.start).forEach((g) => wrap(sec, g));
    });
  });

  // modo margem (tela larga) ou notas abaixo do trecho (tela estreita) + posição das notas
  useLayoutEffect(() => {
    const calc = () => {
      const root = wrapRef.current; if (!root) return;
      const r = root.getBoundingClientRect();
      const m = innerWidth - r.right >= 250;
      setMargem(m);
      if (!m) return;
      const t = {}; let last = -Infinity;
      notas.grifos.filter((g) => g.nota !== undefined).map((g) => {
        const mk = root.querySelector(`mark.ug[data-id="${g.id}"]`);
        return [g.id, mk ? mk.getBoundingClientRect().top - r.top : null];
      }).filter(([, y]) => y !== null).sort((a, b) => a[1] - b[1]).forEach(([id, y]) => {
        const top = Math.max(y - 6, last + 12); t[id] = top;
        const el = root.querySelector(`.nota-card[data-id="${id}"]`);
        last = top + (el ? el.offsetHeight : 120);
      });
      setTops((old) => (JSON.stringify(old) === JSON.stringify(t) ? old : t));
    };
    calc();
    addEventListener('resize', calc);
    const ro = new ResizeObserver(calc); if (wrapRef.current) ro.observe(wrapRef.current);
    return () => { removeEventListener('resize', calc); ro.disconnect(); };
  });

  // seleção de texto -> barrinha de ferramentas
  useEffect(() => {
    const onUp = () => setTimeout(() => {
      const sel = getSelection();
      if (!sel || sel.isCollapsed || !sel.rangeCount) return;
      const range = snapKatex(sel.getRangeAt(0));
      const root = wrapRef.current; if (!root || !root.contains(range.commonAncestorContainer)) return;
      const startEl = (range.startContainer.nodeType === 1 ? range.startContainer : range.startContainer.parentElement).closest('[data-sec]');
      const endEl = (range.endContainer.nodeType === 1 ? range.endContainer : range.endContainer.parentElement).closest('[data-sec]');
      if (!startEl || startEl !== endEl || !startEl.classList.contains('grifavel')) return;
      const start = pointToOffset(startEl, range.startContainer, range.startOffset);
      const end = pointToOffset(startEl, range.endContainer, range.endOffset);
      if (end - start < 2) return;
      const b = range.getBoundingClientRect(), rr = root.getBoundingClientRect();
      setTool({ x: b.left + b.width / 2 - rr.left, y: b.top - rr.top, range: { sec: +startEl.dataset.sec, start, end, texto: range.toString().trim().slice(0, 160) } });
    }, 10);
    const onDown = (e) => { if (!e.target.closest('.grifo-tool')) setTool((t) => (t && !e.target.closest('mark.ug') ? null : t)); };
    document.addEventListener('mouseup', onUp);
    document.addEventListener('touchend', onUp);
    document.addEventListener('mousedown', onDown);
    return () => { document.removeEventListener('mouseup', onUp); document.removeEventListener('touchend', onUp); document.removeEventListener('mousedown', onDown); };
  }, []);

  // clique num grifo existente
  const onClick = (e) => {
    const mk = e.target.closest('mark.ug'); if (!mk || getSelection()?.toString()) return;
    const b = mk.getBoundingClientRect(), rr = wrapRef.current.getBoundingClientRect();
    setTool({ x: b.left + b.width / 2 - rr.left, y: b.top - rr.top, id: mk.dataset.id });
  };

  const grifar = (cor, comNota) => {
    if (tool.id) {
      setNotas(k, (c) => ({ grifos: c.grifos.map((g) => (g.id === tool.id ? { ...g, cor: cor || g.cor, ...(comNota && g.nota === undefined ? { nota: '' } : {}) } : g)) }));
      if (comNota) setAbrirNota(tool.id);
    } else {
      const r = tool.range;
      const id = novoId();
      setNotas(k, (c) => ({ grifos: [...c.grifos.filter((g) => !(g.sec === r.sec && g.start < r.end && g.end > r.start)), { id, ...r, cor: cor || 'amarelo', ...(comNota ? { nota: '' } : {}), t: Date.now() }] }));
      if (comNota) setAbrirNota(id);
    }
    getSelection()?.removeAllRanges(); setTool(null);
  };
  const apagar = (id) => { setNotas(k, (c) => ({ grifos: c.grifos.filter((g) => g.id !== id) })); setTool(null); };
  const tirarNota = (id) => setNotas(k, (c) => ({ grifos: c.grifos.map((g) => { if (g.id !== id) return g; const { nota, ...r } = g; return r; }) }));
  const escrever = (id, nota) => setNotas(k, (c) => ({ grifos: c.grifos.map((g) => (g.id === id ? { ...g, nota } : g)) }));

  const atual = tool?.id ? notas.grifos.find((g) => g.id === tool.id) : null;
  const comNota = notas.grifos.filter((g) => g.nota !== undefined);

  return (
    <Ctx.Provider value={{ k, notas, margem, escrever, tirarNota, abrirNota, setAbrirNota }}>
      <div className="anot-wrap" ref={wrapRef} onClick={onClick}>
        {children}
        {tool && (
          <div className="grifo-tool no-print" style={{ left: tool.x, top: tool.y }} onMouseDown={(e) => e.preventDefault()}>
            {CORES.map((c) => (
              <button key={c.id} className={'gt-cor ug-' + c.id + (atual?.cor === c.id ? ' on' : '')} title={'Grifar em ' + c.nome.toLowerCase()} aria-label={'Grifar em ' + c.nome.toLowerCase()} onClick={() => grifar(c.id)} />
            ))}
            <span className="gt-sep" />
            <button className="gt-btn" onClick={() => grifar(atual?.cor, true)}>{atual?.nota !== undefined ? 'Ver nota' : '+ Nota'}</button>
            {atual && <button className="gt-btn gt-del" onClick={() => apagar(atual.id)}>Apagar</button>}
          </div>
        )}
        {margem && (
          <div className="notas-margem no-print">
            {comNota.map((g) => tops[g.id] !== undefined && <NotaCard key={g.id} g={g} style={{ top: tops[g.id] }} />)}
          </div>
        )}
      </div>
      <Caderno k={k} notas={notas} wrapRef={wrapRef} />
    </Ctx.Provider>
  );
}

// ---------- nota (post-it) ----------
function NotaCard({ g, style }) {
  const { escrever, tirarNota, abrirNota, setAbrirNota } = useContext(Ctx);
  const ref = useRef(null);
  useEffect(() => { if (abrirNota === g.id) { ref.current?.focus(); setAbrirNota(null); } }, [abrirNota]);
  return (
    <div className={'nota-card ug-' + g.cor} data-id={g.id} style={style} onClick={(e) => e.stopPropagation()}>
      <div className="nota-top">
        <span className="nota-q" title={g.texto}>“{g.texto.length > 46 ? g.texto.slice(0, 46) + '…' : g.texto}”</span>
        <button className="nota-x" title="Tirar a nota (o grifo fica)" aria-label="Tirar a nota" onClick={() => tirarNota(g.id)}>✕</button>
      </div>
      <textarea ref={ref} value={g.nota} placeholder="Escreva sua nota…" rows={2}
        onChange={(e) => escrever(g.id, e.target.value)}
        onInput={(e) => { e.target.style.height = 'auto'; e.target.style.height = e.target.scrollHeight + 'px'; }} />
    </div>
  );
}

// Notas de uma seção, logo abaixo dela (telas estreitas)
export function NotasDaSecao({ sec }) {
  const c = useContext(Ctx);
  if (!c || c.margem) return null;
  const list = c.notas.grifos.filter((g) => g.sec === sec && g.nota !== undefined).sort((a, b) => a.start - b.start);
  if (!list.length) return null;
  return <div className="notas-inline no-print">{list.map((g) => <NotaCard key={g.id} g={g} />)}</div>;
}

// ---------- caderno que acompanha a leitura ----------
function Caderno({ k, notas, wrapRef }) {
  const [aberto, setAberto] = useState(false);
  const [aba, setAba] = useState('caderno');
  const n = notas.grifos.length;
  const ir = (id) => {
    const mk = wrapRef.current?.querySelector(`mark.ug[data-id="${id}"]`);
    if (!mk) return;
    mk.scrollIntoView({ behavior: 'smooth', block: 'center' });
    mk.classList.add('ug-pisca'); setTimeout(() => mk.classList.remove('ug-pisca'), 1600);
  };
  const ordem = [...notas.grifos].sort((a, b) => a.sec - b.sec || a.start - b.start);
  return (
    <div className="no-print">
      {!aberto && (
        <button className="caderno-fab" onClick={() => setAberto(true)} title="Abrir o caderno de anotações">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M5 3h11l3 3v15H5z"/><path d="M9 8h6M9 12h6M9 16h4"/></svg>
          Caderno{n ? <span className="caderno-n">{n}</span> : null}
        </button>
      )}
      {aberto && (
        <aside className="caderno" aria-label="Caderno de anotações">
          <div className="caderno-head">
            <div className="seg">
              <button className={aba === 'caderno' ? 'on' : ''} onClick={() => setAba('caderno')}>Anotações</button>
              <button className={aba === 'grifos' ? 'on' : ''} onClick={() => setAba('grifos')}>Grifos e notas{n ? ` (${n})` : ''}</button>
            </div>
            <button className="icon-btn" onClick={() => setAberto(false)} aria-label="Fechar o caderno" title="Fechar">✕</button>
          </div>
          {aba === 'caderno' ? (
            <textarea className="caderno-txt" value={notas.caderno} placeholder={'Anote o que quiser enquanto lê: dúvidas, resumos, fórmulas para lembrar…\n\nFica salvo na sua conta, só para este módulo.'}
              onChange={(e) => setNotas(k, { caderno: e.target.value })} />
          ) : (
            <div className="caderno-lista">
              {!ordem.length && <p className="small muted">Selecione um trecho do texto para grifar ou prender uma nota nele.</p>}
              {ordem.map((g) => (
                <button key={g.id} className="caderno-item" onClick={() => ir(g.id)}>
                  <span className={'caderno-cor ug-' + g.cor} />
                  <span><span className="caderno-trecho">“{g.texto}”</span>{g.nota ? <span className="caderno-nota">{g.nota}</span> : null}</span>
                </button>
              ))}
            </div>
          )}
          <div className="tiny muted caderno-foot">Dica: selecione um trecho do texto para grifar ou prender uma nota nele.</div>
        </aside>
      )}
    </div>
  );
}
