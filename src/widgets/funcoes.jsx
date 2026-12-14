// Widgets interativos — Números e Funções Reais (MA11)
import React, { useState, useEffect, useId } from 'react';
import { Widget, Slider, NumIn, Btn, Row, Out, Chip, Plot, Tex } from './kit.jsx';
import { gcd } from '../lib/math.js';

// ---------------------------------------------------------------- utilitários
const nf = (x, d = 2) => {
  if (x === null || x === undefined || !isFinite(x)) return '—';
  let r = +Number(x).toFixed(d); if (Object.is(r, -0)) r = 0;
  return String(r).replace('.', ',');
};
const tn = (x, d = 2) => nf(x, d).replace(',', '{,}');
const useUid = () => useId().replace(/[^a-zA-Z0-9]/g, '');
const near = (a, b, e = 1e-9) => Math.abs(a - b) < e;
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const PEN = 'var(--pen)';

function piTex(t) {
  for (const q of [1, 2, 3, 4, 6, 12]) {
    const p = Math.round((t * q) / Math.PI);
    if (Math.abs(t - (p * Math.PI) / q) < 1e-7) {
      if (p === 0) return '0';
      const g = gcd(p, q), P = p / g, Q = q / g;
      const num = (Math.abs(P) === 1 ? '' : Math.abs(P)) + '\\pi';
      const s = P < 0 ? '-' : '';
      return Q === 1 ? s + num : s + '\\frac{' + num + '}{' + Q + '}';
    }
  }
  return tn(t, 3);
}
function exactVal(v) {
  const tab = [[0, '0'], [0.5, '\\frac{1}{2}'], [Math.SQRT2 / 2, '\\frac{\\sqrt{2}}{2}'], [Math.sqrt(3) / 2, '\\frac{\\sqrt{3}}{2}'],
    [1, '1'], [Math.sqrt(3), '\\sqrt{3}'], [Math.sqrt(3) / 3, '\\frac{\\sqrt{3}}{3}']];
  for (const [x, s] of tab) if (Math.abs(Math.abs(v) - x) < 1e-9) return (v < 0 && x !== 0 ? '-' : '') + s;
  return null;
}
// polinômio (coeficientes do maior para o menor grau) em TeX, com vírgula decimal
function ptex(coefs, v = 'x') {
  const n = coefs.length - 1; let s = '';
  coefs.forEach((c0, i) => {
    const c = Math.abs(c0) < 1e-12 ? 0 : c0; const e = n - i; if (c === 0) return;
    const a = Math.abs(c);
    const coef = near(a, 1) && e > 0 ? '' : tn(a, 3);
    const pw = e === 0 ? '' : e === 1 ? v : v + '^{' + e + '}';
    s += (s ? (c < 0 ? ' - ' : ' + ') : c < 0 ? '-' : '') + coef + pw;
  });
  return s || '0';
}
// x - a com sinal certo: "x - 2", "x + 3", "x"
const xMinus = (a, v = 'x') => (near(a, 0) ? v : a > 0 ? v + ' - ' + tn(a) : v + ' + ' + tn(-a));

function Sel({ options, value, onChange }) {
  return (<Row gap={6}>{options.map((o) => (
    <Chip key={String(o.v)} on={o.v === value} onClick={() => onChange(o.v)}>{o.tex ? <Tex>{o.label}</Tex> : o.label}</Chip>))}</Row>);
}
// marcações em múltiplos de π/2 (para Plot com grid={false})
function piTicks(xmax, ymin) {
  return ({ sx, sy }) => {
    const out = [];
    for (let k = 1; (k * Math.PI) / 2 <= xmax + 1e-9; k++) {
      const x = (k * Math.PI) / 2;
      out.push(<g key={'pt' + k}>
        <line x1={sx(x)} x2={sx(x)} y1={sy(ymin)} y2={0} stroke="var(--line)" strokeWidth="1" />
        <text x={sx(x)} y={sy(0) + 14} textAnchor="middle" fontSize="11" fill="var(--muted)">{
          k % 2 === 0 ? (k / 2 === 1 ? 'π' : k / 2 + 'π') : (k === 1 ? 'π/2' : k + 'π/2')}</text>
      </g>);
    }
    return <g>{out}</g>;
  };
}

// ============================================================ M1 — Conjuntos e lógica
const VENN_OPS = [
  { v: 'A', label: 'A', r: 'ai' }, { v: 'B', label: 'B', r: 'bi' },
  { v: 'uni', label: 'A \\cup B', r: 'aib' }, { v: 'int', label: 'A \\cap B', r: 'i' },
  { v: 'amb', label: 'A - B', r: 'a' }, { v: 'bma', label: 'B - A', r: 'b' },
  { v: 'ac', label: 'A^c', r: 'bn' }, { v: 'bc', label: 'B^c', r: 'an' },
  { v: 'uc', label: '(A \\cup B)^c', r: 'n' }, { v: 'acibc', label: 'A^c \\cap B^c', r: 'n' },
  { v: 'ic', label: '(A \\cap B)^c', r: 'abn' }, { v: 'acubc', label: 'A^c \\cup B^c', r: 'abn' },
  { v: 'dif', label: 'A \\,\\triangle\\, B', r: 'ab' },
];
const VENN_EL = { a: [1, 2, 3], i: [4, 5, 6], b: [7, 8], n: [9, 10] };
const VENN_POS = { 1: [92, 90], 2: [110, 130], 3: [125, 70], 4: [180, 80], 5: [180, 112], 6: [180, 144], 7: [245, 95], 8: [255, 135], 9: [36, 36], 10: [322, 190] };

function VennDiagram({ regions, title }) {
  const id = useUid();
  const on = (k) => regions.includes(k);
  const fill = (k) => (on(k) ? 'color-mix(in srgb, var(--accent) 45%, transparent)' : 'transparent');
  return (
    <div style={{ flex: '1 1 300px', minWidth: 260 }}>
      <div style={{ textAlign: 'center', marginBottom: 4 }}><Tex>{title}</Tex></div>
      <svg viewBox="0 0 360 220" style={{ width: '100%', maxWidth: 380, display: 'block', margin: '0 auto' }}>
        <defs>
          <clipPath id={id + 'cA'}><circle cx="140" cy="110" r="72" /></clipPath>
          <mask id={id + 'nA'}><rect x="0" y="0" width="360" height="220" fill="white" /><circle cx="140" cy="110" r="72" fill="black" /></mask>
          <mask id={id + 'nB'}><rect x="0" y="0" width="360" height="220" fill="white" /><circle cx="220" cy="110" r="72" fill="black" /></mask>
          <mask id={id + 'nAB'}><rect x="0" y="0" width="360" height="220" fill="white" /><circle cx="140" cy="110" r="72" fill="black" /><circle cx="220" cy="110" r="72" fill="black" /></mask>
        </defs>
        <rect x="8" y="8" width="344" height="204" fill={fill('n')} mask={`url(#${id}nAB)`} />
        <circle cx="140" cy="110" r="72" fill={fill('a')} mask={`url(#${id}nB)`} />
        <circle cx="220" cy="110" r="72" fill={fill('b')} mask={`url(#${id}nA)`} />
        <circle cx="220" cy="110" r="72" fill={fill('i')} clipPath={`url(#${id}cA)`} />
        <rect x="8" y="8" width="344" height="204" fill="none" stroke="var(--ink-2)" strokeWidth="1.5" />
        <circle cx="140" cy="110" r="72" fill="none" stroke="var(--ink)" strokeWidth="2" />
        <circle cx="220" cy="110" r="72" fill="none" stroke="var(--ink)" strokeWidth="2" />
        <text x="72" y="40" fontSize="16" fontWeight="700" fill="currentColor">A</text>
        <text x="280" y="40" fontSize="16" fontWeight="700" fill="currentColor">B</text>
        <text x="330" y="30" fontSize="14" fill="var(--muted)">U</text>
        {Object.entries(VENN_POS).map(([n, [x, y]]) => (
          <text key={n} x={x} y={y} fontSize="14" textAnchor="middle" fill="currentColor" fontWeight="600">{n}</text>))}
      </svg>
    </div>
  );
}

function VennOperacoes() {
  const [op1, setOp1] = useState('uc');
  const [op2, setOp2] = useState('acibc');
  const [cmp, setCmp] = useState(true);
  const o1 = VENN_OPS.find((o) => o.v === op1), o2 = VENN_OPS.find((o) => o.v === op2);
  const els = (o) => o.r.split('').flatMap((k) => VENN_EL[k]).sort((x, y) => x - y);
  const same = [...o1.r].sort().join('') === [...o2.r].sort().join('');
  const setTex = (o) => { const e = els(o); return e.length ? '\\{' + e.join(', ') + '\\}' : '\\varnothing'; };
  return (
    <Widget wide title="Explorador de operações com conjuntos" hint="U = {1, ..., 10}, A = {1, 2, 3, 4, 5, 6}, B = {4, 5, 6, 7, 8}. Escolha uma operação e veja a região pintada.">
      <div><b>Operação 1:</b></div>
      <Sel options={VENN_OPS.map((o) => ({ ...o, tex: true }))} value={op1} onChange={setOp1} />
      <Row><Chip on={cmp} onClick={() => setCmp(!cmp)}>comparar com outra operação</Chip></Row>
      {cmp && <><div><b>Operação 2:</b></div><Sel options={VENN_OPS.map((o) => ({ ...o, tex: true }))} value={op2} onChange={setOp2} /></>}
      <Row align="flex-start">
        <VennDiagram regions={o1.r} title={o1.label} />
        {cmp && <VennDiagram regions={o2.r} title={o2.label} />}
      </Row>
      <Out><Tex>{o1.label + ' = ' + setTex(o1)}</Tex> &nbsp;·&nbsp; <Tex>{'n(' + o1.label + ') = ' + els(o1).length}</Tex>
        {cmp && <><br /><Tex>{o2.label + ' = ' + setTex(o2)}</Tex> &nbsp;·&nbsp; <Tex>{'n(' + o2.label + ') = ' + els(o2).length}</Tex></>}</Out>
      {cmp && (same
        ? <Out tone="ok">Mesma região pintada. Como as quatro regiões do diagrama representam <b>todos</b> os casos possíveis para um elemento (só em A, só em B, em ambos, em nenhum), isso prova que <Tex>{o1.label + ' = ' + o2.label}</Tex> para <b>quaisquer</b> conjuntos A e B.</Out>
        : <Out tone="bad">Regiões diferentes: em geral <Tex>{o1.label + ' \\neq ' + o2.label}</Tex>. Um elemento de uma região pintada em só um dos diagramas é um contraexemplo.</Out>)}
    </Widget>
  );
}

const TV_F = [
  { v: 'e', label: 'p \\wedge q', f: (p, q) => p && q },
  { v: 'ou', label: 'p \\vee q', f: (p, q) => p || q },
  { v: 'np', label: '\\neg p', f: (p) => !p },
  { v: 'nq', label: '\\neg q', f: (p, q) => !q },
  { v: 'imp', label: 'p \\Rightarrow q', f: (p, q) => !p || q },
  { v: 'rec', label: 'q \\Rightarrow p', f: (p, q) => !q || p },
  { v: 'contra', label: '\\neg q \\Rightarrow \\neg p', f: (p, q) => q || !p },
  { v: 'inv', label: '\\neg p \\Rightarrow \\neg q', f: (p, q) => p || !q },
  { v: 'npouq', label: '\\neg p \\vee q', f: (p, q) => !p || q },
  { v: 'bi', label: 'p \\Leftrightarrow q', f: (p, q) => p === q },
  { v: 'nimp', label: '\\neg(p \\Rightarrow q)', f: (p, q) => p && !q },
  { v: 'penq', label: 'p \\wedge \\neg q', f: (p, q) => p && !q },
  { v: 'ne', label: '\\neg(p \\wedge q)', f: (p, q) => !(p && q) },
  { v: 'npounq', label: '\\neg p \\vee \\neg q', f: (p, q) => !p || !q },
  { v: 'nou', label: '\\neg(p \\vee q)', f: (p, q) => !(p || q) },
  { v: 'npenq', label: '\\neg p \\wedge \\neg q', f: (p, q) => !p && !q },
];
const TV_ROWS = [[true, true], [true, false], [false, true], [false, false]];
const GROUP_COLORS = ['var(--accent)', 'var(--accent-2)', 'var(--ok)', 'var(--warn)'];

function TabelaVerdade() {
  const [sel, setSel] = useState(['imp', 'contra', 'npouq', 'rec']);
  const [desafio, setDesafio] = useState(false);
  const [palpite, setPalpite] = useState({});
  const toggle = (v) => { setSel(sel.includes(v) ? sel.filter((x) => x !== v) : [...sel, v]); setPalpite({}); };
  const cols = sel.map((v) => TV_F.find((f) => f.v === v));
  const vec = (c) => TV_ROWS.map(([p, q]) => (c.f(p, q) ? 'V' : 'F')).join('');
  const groups = {}; cols.forEach((c) => { (groups[vec(c)] = groups[vec(c)] || []).push(c.v); });
  const eqKeys = Object.keys(groups).filter((k) => groups[k].length > 1);
  const colorOf = (c) => { const i = eqKeys.indexOf(vec(c)); return i >= 0 ? GROUP_COLORS[i % 4] : null; };
  const last = cols[cols.length - 1];
  const cell = { padding: '6px 10px', textAlign: 'center', borderBottom: '1px solid var(--line)', fontFamily: 'var(--f-mono)' };
  const vf = (b) => <span style={{ color: b ? 'var(--ok)' : PEN, fontWeight: 700 }}>{b ? 'V' : 'F'}</span>;
  const allGuessed = last && TV_ROWS.every((_, i) => palpite[i] !== undefined);
  const acertos = last ? TV_ROWS.filter(([p, q], i) => palpite[i] === last.f(p, q)).length : 0;
  return (
    <Widget wide title="Construtor de tabelas-verdade" hint="Clique nas fórmulas para incluir ou remover colunas. Colunas sublinhadas com a mesma cor são logicamente equivalentes.">
      <Row gap={6}>{TV_F.map((f) => <Chip key={f.v} on={sel.includes(f.v)} onClick={() => toggle(f.v)}><Tex>{f.label}</Tex></Chip>)}</Row>
      <Row><Chip on={desafio} onClick={() => { setDesafio(!desafio); setPalpite({}); }}>modo desafio: preencha a última coluna</Chip></Row>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ borderCollapse: 'collapse', margin: '0 auto' }}>
          <thead><tr>
            <th style={cell}><Tex>p</Tex></th><th style={cell}><Tex>q</Tex></th>
            {cols.map((c) => <th key={c.v} style={{ ...cell, borderBottom: '3px solid ' + (colorOf(c) || 'var(--line)') }}><Tex>{c.label}</Tex></th>)}
          </tr></thead>
          <tbody>{TV_ROWS.map(([p, q], i) => (
            <tr key={i}>
              <td style={cell}>{vf(p)}</td><td style={cell}>{vf(q)}</td>
              {cols.map((c) => {
                if (desafio && c === last) {
                  const g = palpite[i];
                  const ok = g !== undefined && g === c.f(p, q);
                  return <td key={c.v} style={{ ...cell, cursor: 'pointer', background: g === undefined ? 'var(--card-2)' : allGuessed ? (ok ? 'color-mix(in srgb, var(--ok) 15%, transparent)' : 'color-mix(in srgb, var(--pen) 15%, transparent)') : 'transparent' }}
                    onClick={() => setPalpite({ ...palpite, [i]: g === undefined ? true : !g })}>{g === undefined ? '?' : vf(g)}</td>;
                }
                return <td key={c.v} style={cell}>{vf(c.f(p, q))}</td>;
              })}
            </tr>))}</tbody>
        </table>
      </div>
      {desafio && last && (allGuessed
        ? <Out tone={acertos === 4 ? 'ok' : 'bad'}>Você acertou {acertos} de 4 linhas de <Tex>{last.label}</Tex>. {acertos < 4 && 'As células marcadas em vermelho estão erradas: clique para trocar.'}</Out>
        : <Out>Clique nas células “?” para alternar entre V e F. Lembre: uma implicação só é falsa quando o antecedente é V e o consequente é F.</Out>)}
      {eqKeys.length > 0
        ? <Out tone="ok">Equivalências encontradas: {eqKeys.map((k, i) => <span key={k} style={{ marginRight: 12, borderBottom: '3px solid ' + GROUP_COLORS[i % 4] }}>
          <Tex>{groups[k].map((v) => TV_F.find((f) => f.v === v).label).join(' \\equiv ')}</Tex></span>)}</Out>
        : <Out>Nenhum par de colunas iguais entre as fórmulas escolhidas.</Out>}
    </Widget>
  );
}

const NEG = [
  { frase: 'Todo número real tem quadrado maior ou igual a zero.', passos: [
    ['\\neg\\,(\\forall x \\in \\mathbb{R},\\ x^2 \\ge 0)', 'Comece colocando o “não” na frente da sentença inteira.'],
    ['\\exists x \\in \\mathbb{R},\\ \\neg\\,(x^2 \\ge 0)', '“Não é verdade que todos...” = “existe pelo menos um que não...”: ¬∀ vira ∃¬.'],
    ['\\exists x \\in \\mathbb{R},\\ x^2 < 0', 'A negação de “≥” é “<”. Essa negação é falsa, logo a frase original é verdadeira.']] },
  { frase: 'Existe um número natural que é par e primo.', passos: [
    ['\\neg\\,(\\exists n \\in \\mathbb{N},\\ n \\text{ par} \\wedge n \\text{ primo})', 'Negue a frase inteira.'],
    ['\\forall n \\in \\mathbb{N},\\ \\neg\\,(n \\text{ par} \\wedge n \\text{ primo})', '¬∃ vira ∀¬: “não existe” = “todos não”.'],
    ['\\forall n \\in \\mathbb{N},\\ n \\text{ não é par} \\vee n \\text{ não é primo}', 'De Morgan: ¬(p ∧ q) ≡ ¬p ∨ ¬q. (A original é verdadeira: n = 2.)']] },
  { frase: 'Para todo real x, se x > 2 então x² > 4.', passos: [
    ['\\neg\\,\\big(\\forall x \\in \\mathbb{R},\\ x > 2 \\Rightarrow x^2 > 4\\big)', 'Negue a frase inteira.'],
    ['\\exists x \\in \\mathbb{R},\\ \\neg\\,(x > 2 \\Rightarrow x^2 > 4)', '¬∀ vira ∃¬.'],
    ['\\exists x \\in \\mathbb{R},\\ x > 2 \\wedge \\neg\\,(x^2 > 4)', 'A negação de uma implicação NÃO é outra implicação: ¬(p ⇒ q) ≡ p ∧ ¬q.'],
    ['\\exists x \\in \\mathbb{R},\\ x > 2 \\wedge x^2 \\le 4', 'Negue a desigualdade. Procurar um x assim é procurar um contraexemplo.']] },
  { frase: 'Para todo x em A existe y em B com x < y.', passos: [
    ['\\neg\\,(\\forall x \\in A,\\ \\exists y \\in B,\\ x < y)', 'Negue a frase inteira.'],
    ['\\exists x \\in A,\\ \\neg\\,(\\exists y \\in B,\\ x < y)', 'O primeiro quantificador troca: ∀ vira ∃.'],
    ['\\exists x \\in A,\\ \\forall y \\in B,\\ \\neg\\,(x < y)', 'O “não” atravessa o segundo quantificador: ∃ vira ∀.'],
    ['\\exists x \\in A,\\ \\forall y \\in B,\\ x \\ge y', 'Negue a desigualdade. Ou seja: A tem um elemento maior ou igual a todos os de B.']] },
  { frase: 'Todo racional tem quadrado diferente de 2.', passos: [
    ['\\neg\\,(\\forall r \\in \\mathbb{Q},\\ r^2 \\neq 2)', 'Negue a frase inteira.'],
    ['\\exists r \\in \\mathbb{Q},\\ \\neg\\,(r^2 \\neq 2)', '¬∀ vira ∃¬.'],
    ['\\exists r \\in \\mathbb{Q},\\ r^2 = 2', 'A negação de “≠” é “=”. Provar que √2 é irracional é provar que ESTA frase é falsa.']] },
  { frase: 'Para todo ε > 0 existe δ > 0 tal que, para todo x, |x| < δ implica |f(x)| < ε.', passos: [
    ['\\neg\\,\\big(\\forall \\varepsilon > 0,\\ \\exists \\delta > 0,\\ \\forall x,\\ |x| < \\delta \\Rightarrow |f(x)| < \\varepsilon\\big)', 'Negue a frase inteira (é a definição de lim f(x) = 0 quando x tende a 0).'],
    ['\\exists \\varepsilon > 0,\\ \\neg\\,\\big(\\exists \\delta > 0,\\ \\forall x,\\ |x| < \\delta \\Rightarrow |f(x)| < \\varepsilon\\big)', '1º quantificador: ∀ vira ∃.'],
    ['\\exists \\varepsilon > 0,\\ \\forall \\delta > 0,\\ \\neg\\,\\big(\\forall x,\\ |x| < \\delta \\Rightarrow |f(x)| < \\varepsilon\\big)', '2º quantificador: ∃ vira ∀.'],
    ['\\exists \\varepsilon > 0,\\ \\forall \\delta > 0,\\ \\exists x,\\ \\neg\\,\\big(|x| < \\delta \\Rightarrow |f(x)| < \\varepsilon\\big)', '3º quantificador: ∀ vira ∃.'],
    ['\\exists \\varepsilon > 0,\\ \\forall \\delta > 0,\\ \\exists x,\\ |x| < \\delta \\wedge |f(x)| \\ge \\varepsilon', '¬(p ⇒ q) ≡ p ∧ ¬q. Os quantificadores trocam um a um, na MESMA ordem.']] },
];

function NegacaoQuantificadores() {
  const [k, setK] = useState(0);
  const [passo, setPasso] = useState(0);
  const s = NEG[k];
  return (
    <Widget wide title="Negação passo a passo" hint="Escolha uma sentença e avance: a cada passo uma única regra é aplicada.">
      <Row gap={6}>{NEG.map((x, i) => <Chip key={i} on={i === k} onClick={() => { setK(i); setPasso(0); }}>Sentença {i + 1}</Chip>)}</Row>
      <Out>“{s.frase}”</Out>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {s.passos.slice(0, passo + 1).map(([t, r], i) => (
          <div key={i} style={{ padding: '8px 12px', borderLeft: '3px solid ' + (i === passo ? 'var(--accent)' : 'var(--line)'), background: i === passo ? 'var(--card-2)' : 'transparent' }}>
            <div style={{ overflowX: 'auto' }}><Tex>{t}</Tex></div>
            <div style={{ fontSize: '.88rem', color: 'var(--ink-2)', marginTop: 4 }}>Passo {i}: {r}</div>
          </div>))}
      </div>
      <Row>
        <Btn kind="primary" onClick={() => setPasso(passo + 1)} disabled={passo >= s.passos.length - 1}>Próximo passo</Btn>
        <Btn onClick={() => setPasso(0)}>Recomeçar</Btn>
        <Btn onClick={() => setPasso(s.passos.length - 1)}>Mostrar tudo</Btn>
      </Row>
      {passo === s.passos.length - 1 && <Out tone="ok">Regras usadas: <Tex>{'\\neg\\forall \\equiv \\exists\\neg'}</Tex>, <Tex>{'\\neg\\exists \\equiv \\forall\\neg'}</Tex>, De Morgan e <Tex>{'\\neg(p \\Rightarrow q) \\equiv p \\wedge \\neg q'}</Tex>.</Out>}
    </Widget>
  );
}

// ============================================================ M2 — Naturais, inteiros, racionais
const DIZ_PRESETS = [
  { I: 0, ante: '', per: '3' }, { I: 0, ante: '', per: '27' }, { I: 0, ante: '1', per: '6' },
  { I: 1, ante: '2', per: '3' }, { I: 2, ante: '4', per: '15' }, { I: 0, ante: '', per: '9' }, { I: 0, ante: '12', per: '345' },
];
function DizimaFracao() {
  const [I, setI] = useState(1); const [ante, setAnte] = useState('2'); const [per, setPer] = useState('3');
  const [passo, setPasso] = useState(0);
  const clean = (s) => s.replace(/\D/g, '').slice(0, 4);
  const m = ante.length, n = per.length;
  const Ii = Math.max(0, Math.floor(Number(I) || 0));
  const valid = n > 0;
  const big = Number(String(Ii) + ante + per), small = Number(String(Ii) + ante);
  const D = 10 ** (m + n) - 10 ** m, num = big - small;
  const g = gcd(num, D) || 1, p = num / g, q = D / g;
  const rep = per.repeat(3);
  const dec = (s) => String(Ii) + '{,}' + s;
  const steps = valid ? [
    ['x = ' + dec(ante + rep) + '\\ldots', 'Dê um nome à dízima. O período ' + per + ' tem ' + n + ' algarismo(s); o anteperíodo tem ' + m + '.'],
    m > 0
      ? ['10^{' + m + '}x = ' + String(Ii) + ante + '{,}' + rep + '\\ldots', 'Multiplique por 10^' + m + ' para levar o anteperíodo para antes da vírgula: agora, depois da vírgula, só há período.']
      : ['x = ' + dec(rep) + '\\ldots', 'Não há anteperíodo: logo depois da vírgula já começa o período.'],
    ['10^{' + (m + n) + '}x = ' + String(Ii) + ante + per + '{,}' + rep + '\\ldots', 'Multiplique por 10^' + (m + n) + ': anda mais um período inteiro. As “caudas” depois da vírgula ficam idênticas.'],
    [(10 ** (m + n)) + 'x - ' + (10 ** m) + 'x = ' + big + ' - ' + small, 'Subtraia as duas equações: as caudas infinitas se cancelam.'],
    [D + 'x = ' + num + '\\ \\Rightarrow\\ x = \\frac{' + num + '}{' + D + '}', 'Isole x.'],
    ['x = \\frac{' + num + '}{' + D + '} = ' + (q === 1 ? String(p) : '\\frac{' + p + '}{' + q + '}'), g > 1 ? 'Simplifique dividindo por mdc(' + num + ', ' + D + ') = ' + g + '.' : 'A fração já é irredutível.'],
  ] : [];
  const regra = valid ? '\\frac{' + (String(Ii) + ante + per) + ' - ' + (String(Ii) + ante) + '}{' + '9'.repeat(n) + '0'.repeat(m) + '}' : '';
  return (
    <Widget wide title="Da dízima periódica à fração" hint="Escolha parte inteira, anteperíodo e período (até 4 algarismos cada) e avance passo a passo.">
      <Row gap={6}>{DIZ_PRESETS.map((d, i) => <Chip key={i} onClick={() => { setI(d.I); setAnte(d.ante); setPer(d.per); setPasso(0); }}>
        <Tex>{d.I + '{,}' + d.ante + '\\overline{' + d.per + '}'}</Tex></Chip>)}</Row>
      <Row>
        <NumIn label="parte inteira" value={I} onChange={(v) => { setI(v); setPasso(0); }} min={0} max={99} width={70} />
        <label className="wg-num"><span>anteperíodo</span><input value={ante} style={{ width: 80 }} onChange={(e) => { setAnte(clean(e.target.value)); setPasso(0); }} /></label>
        <label className="wg-num"><span>período</span><input value={per} style={{ width: 80 }} onChange={(e) => { setPer(clean(e.target.value)); setPasso(0); }} /></label>
      </Row>
      {!valid ? <Out tone="bad">Digite pelo menos um algarismo no período.</Out> : <>
        <Out>Dízima: <Tex>{dec(ante) + '\\overline{' + per + '}' + ' = ' + dec(ante + rep) + '\\ldots'}</Tex></Out>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {steps.slice(0, passo + 1).map(([t, r], i) => (
            <div key={i} style={{ padding: '6px 12px', borderLeft: '3px solid ' + (i === passo ? 'var(--accent)' : 'var(--line)') }}>
              <Tex>{t}</Tex><div style={{ fontSize: '.86rem', color: 'var(--ink-2)' }}>{r}</div></div>))}
        </div>
        <Row>
          <Btn kind="primary" onClick={() => setPasso(passo + 1)} disabled={passo >= steps.length - 1}>Próximo passo</Btn>
          <Btn onClick={() => setPasso(0)}>Recomeçar</Btn>
        </Row>
        {passo >= steps.length - 1 && <Out tone="ok">Resultado: <Tex>{dec(ante) + '\\overline{' + per + '} = ' + (q === 1 ? String(p) : '\\frac{' + p + '}{' + q + '}')}</Tex>.
          Regra prática (geratriz): <Tex>{regra}</Tex> — no denominador, um 9 para cada algarismo do período e um 0 para cada algarismo do anteperíodo.
          {/^9+$/.test(per) && <><br />Repare: período formado só por 9 dá um decimal exato. Por exemplo, <Tex>{'0{,}\\overline{9} = 1'}</Tex>: são duas representações do mesmo número.</>}</Out>}
      </>}
    </Widget>
  );
}

const fr = (p, q) => { if (q < 0) { p = -p; q = -q; } const g = gcd(p, q) || 1; return [p / g, q / g]; };
const frV = ([p, q]) => p / q;
const frTex = ([p, q]) => (q === 1 ? String(p) : (p < 0 ? '-' : '') + '\\frac{' + Math.abs(p) + '}{' + q + '}');
const frMid = ([a, b], [c, d]) => fr(a * d + b * c, 2 * b * d);

function DensidadeRacionais() {
  const [ini, setIni] = useState({ a: 1, b: 1, c: 2, d: 1 });
  const [pts, setPts] = useState([[1, 1], [2, 1]]);
  const [zoom, setZoom] = useState(1);
  const reset = (o = ini) => { const A = fr(o.a, o.b || 1), B = fr(o.c, o.d || 1); setPts(frV(A) <= frV(B) ? [A, B] : [B, A]); setZoom(1); };
  useEffect(() => { reset(ini); }, [ini.a, ini.b, ini.c, ini.d]);
  const L = pts[0], R = pts[pts.length - 1];
  const lv = frV(L), rv = frV(R), W = 500, X = (v) => 20 + ((v - lv) / (rv - lv || 1)) * (W - 40);
  const tooBig = pts.some(([, q]) => q > 1e11);
  const inserir = () => {
    if (pts.length > 40 || tooBig) return;
    const out = [];
    for (let i = 0; i < pts.length - 1; i++) out.push(pts[i], frMid(pts[i], pts[i + 1]));
    out.push(pts[pts.length - 1]); setPts(out);
  };
  const zoomIn = (i) => { if (tooBig) return; const w0 = rv - lv; setPts([pts[i], pts[i + 1]]); setZoom(zoom * (w0 / (frV(pts[i + 1]) - frV(pts[i])))); };
  const s2 = Math.SQRT2, has2 = lv < s2 && s2 < rv;
  const igual = lv === rv;
  return (
    <Widget wide title="Densidade dos racionais: sempre cabe mais um" hint="Insira médias entre pontos vizinhos; clique em um trecho da reta para ampliá-lo.">
      <Row>
        <span>de</span><NumIn value={ini.a} onChange={(v) => setIni({ ...ini, a: v === '' ? 0 : v })} width={60} /><span>/</span><NumIn value={ini.b} onChange={(v) => setIni({ ...ini, b: v === '' || v === 0 ? 1 : v })} width={60} />
        <span>até</span><NumIn value={ini.c} onChange={(v) => setIni({ ...ini, c: v === '' ? 0 : v })} width={60} /><span>/</span><NumIn value={ini.d} onChange={(v) => setIni({ ...ini, d: v === '' || v === 0 ? 1 : v })} width={60} />
      </Row>
      {igual ? <Out tone="bad">Escolha dois racionais diferentes.</Out> : <>
        <svg viewBox={`0 0 ${W} 110`} style={{ width: '100%', maxWidth: W, display: 'block', margin: '0 auto' }}>
          {pts.slice(0, -1).map((P, i) => (
            <rect key={'z' + i} x={X(frV(P))} y={30} width={Math.max(1, X(frV(pts[i + 1])) - X(frV(P)))} height={40} fill="transparent" style={{ cursor: 'zoom-in' }} onClick={() => zoomIn(i)}>
              <title>ampliar este trecho</title></rect>))}
          <line x1={10} x2={W - 10} y1={50} y2={50} stroke="var(--ink-2)" strokeWidth="2" style={{ pointerEvents: 'none' }} />
          {has2 && <g style={{ pointerEvents: 'none' }}><line x1={X(s2)} x2={X(s2)} y1={34} y2={66} stroke={PEN} strokeWidth="2" strokeDasharray="3 3" />
            <text x={X(s2)} y={26} textAnchor="middle" fontSize="12" fill={PEN}>√2</text></g>}
          {pts.map((P, i) => {
            const isEnd = i === 0 || i === pts.length - 1;
            return (<g key={i} style={{ pointerEvents: 'none' }}>
              <circle cx={X(frV(P))} cy={50} r={isEnd ? 6 : 4} fill={isEnd ? 'var(--accent)' : 'var(--ink-2)'} stroke="var(--card)" strokeWidth="1.5" />
              {(isEnd || pts.length <= 5) && <text x={X(frV(P))} y={i % 2 ? 88 : 100} textAnchor="middle" fontSize="12" fill="currentColor">{P[1] === 1 ? P[0] : P[0] + '/' + P[1]}</text>}
            </g>);
          })}
        </svg>
        <Row>
          <Btn kind="primary" onClick={inserir} disabled={pts.length > 40 || tooBig}>Inserir médias entre vizinhos</Btn>
          <Btn onClick={() => reset()}>Recomeçar</Btn>
          <span style={{ color: 'var(--ink-2)', fontSize: '.9rem' }}>ampliação ≈ ×{nf(zoom, 0)} · {pts.length} pontos</span>
        </Row>
        <Out>Janela atual: de <Tex>{frTex(L)}</Tex> a <Tex>{frTex(R)}</Tex> (largura ≈ <Tex>{tn(rv - lv, 8)}</Tex>).
          {pts.length >= 3 && <> Primeira média: <Tex>{'\\frac{1}{2}\\left(' + frTex(pts[0]) + ' + ' + frTex(pts[2]) + '\\right) = ' + frTex(pts[1])}</Tex>.</>}</Out>
        <Out tone="ok">Por mais que você amplie, entre dois racionais <Tex>{'r < s'}</Tex> sempre existe outro: <Tex>{'r < \\frac{r+s}{2} < s'}</Tex>. Logo, entre dois racionais há <b>infinitos</b> racionais.
          {has2 && <> E mesmo assim há “buracos”: <Tex>{'\\sqrt{2}'}</Tex> (tracejado) está na janela, mas nenhum desses pontos é igual a ele. Amplie ao redor dele e confira.</>}</Out>
        {tooBig && <Out tone="bad">Denominadores grandes demais para exibir. Recomece.</Out>}
      </>}
    </Widget>
  );
}

// ============================================================ M3 — Números reais
function AproximaRaiz({ n: n0 = 2 }) {
  const [n, setN] = useState(n0);
  const r0 = Math.floor(Math.sqrt(n));
  const [hist, setHist] = useState([]);
  useEffect(() => setHist([]), [n]);
  const cur = hist.length ? hist[hist.length - 1] : { a: r0, b: r0 + 1 };
  const exato = r0 * r0 === n;
  const passo = () => {
    const m = (cur.a + cur.b) / 2, m2 = m * m;
    const nova = m2 < n ? { a: m, b: cur.b } : { a: cur.a, b: m };
    setHist([...hist, { ...nova, m, m2, menor: m2 < n }]);
  };
  const W = 500, X = (v) => 20 + ((v - cur.a) / (cur.b - cur.a || 1)) * (W - 40);
  const Xg = (v) => 20 + (v / (r0 + 2)) * (W - 40);
  const raiz = Math.sqrt(n);
  return (
    <Widget wide title={'Encurralando √' + n + ' pela bisseção'} hint="A cada clique testamos o ponto médio do intervalo: se o quadrado dele passa de n, a raiz está à esquerda; senão, à direita.">
      <Slider label="n" value={n} onChange={setN} min={2} max={30} />
      {exato ? <Out tone="ok"><Tex>{'\\sqrt{' + n + '} = ' + r0}</Tex> é inteiro (n é quadrado perfeito). Escolha outro n.</Out> : <>
        <div style={{ fontSize: '.85rem', color: 'var(--ink-2)' }}>Visão geral (de 0 a {r0 + 2}):</div>
        <svg viewBox={`0 0 ${W} 40`} style={{ width: '100%', maxWidth: W, display: 'block', margin: '0 auto' }}>
          <line x1={20} x2={W - 20} y1={20} y2={20} stroke="var(--ink-2)" />
          {Array.from({ length: r0 + 3 }, (_, k) => <g key={k}><line x1={Xg(k)} x2={Xg(k)} y1={15} y2={25} stroke="var(--ink-2)" /><text x={Xg(k)} y={38} fontSize="11" textAnchor="middle" fill="var(--muted)">{k}</text></g>)}
          <rect x={Xg(cur.a)} y={13} width={Math.max(2, Xg(cur.b) - Xg(cur.a))} height={14} fill="color-mix(in srgb, var(--accent) 40%, transparent)" />
        </svg>
        <div style={{ fontSize: '.85rem', color: 'var(--ink-2)' }}>Lupa no intervalo atual:</div>
        <svg viewBox={`0 0 ${W} 70`} style={{ width: '100%', maxWidth: W, display: 'block', margin: '0 auto' }}>
          <line x1={10} x2={W - 10} y1={30} y2={30} stroke="var(--ink-2)" strokeWidth="2" />
          <line x1={X(cur.a)} x2={X(cur.b)} y1={30} y2={30} stroke="var(--accent)" strokeWidth="6" />
          <text x={X(cur.a)} y={58} fontSize="12" textAnchor="middle" fill="currentColor">{nf(cur.a, 8)}</text>
          <text x={X(cur.b)} y={58} fontSize="12" textAnchor="middle" fill="currentColor">{nf(cur.b, 8)}</text>
          <line x1={X(raiz)} x2={X(raiz)} y1={14} y2={46} stroke={PEN} strokeDasharray="3 3" strokeWidth="2" />
          <text x={X(raiz)} y={11} fontSize="11" textAnchor="middle" fill={PEN}>√{n}</text>
        </svg>
        <Row>
          <Btn kind="primary" onClick={passo} disabled={hist.length >= 30}>Bisseção: testar o ponto médio</Btn>
          <Btn onClick={() => setHist([])}>Recomeçar</Btn>
        </Row>
        {hist.length > 0 && <div style={{ overflowX: 'auto', maxHeight: 220 }}>
          <table style={{ borderCollapse: 'collapse', fontFamily: 'var(--f-mono)', fontSize: '.85rem', margin: '0 auto' }}>
            <thead><tr>{['passo', 'ponto médio m', 'm²', 'decisão', 'novo intervalo'].map((h) => <th key={h} style={{ padding: '4px 10px', borderBottom: '1px solid var(--line)' }}>{h}</th>)}</tr></thead>
            <tbody>{hist.map((h, i) => <tr key={i}>
              <td style={{ padding: '3px 10px', textAlign: 'center' }}>{i + 1}</td><td style={{ padding: '3px 10px' }}>{nf(h.m, 10)}</td>
              <td style={{ padding: '3px 10px' }}>{nf(h.m2, 10)}</td>
              <td style={{ padding: '3px 10px' }}>{h.menor ? 'm² < ' + n + ': raiz à direita' : 'm² > ' + n + ': raiz à esquerda'}</td>
              <td style={{ padding: '3px 10px' }}>[{nf(h.a, 10)}; {nf(h.b, 10)}]</td></tr>)}</tbody>
          </table></div>}
        <Out>Após {hist.length} passo(s): <Tex>{tn(cur.a, 10) + ' < \\sqrt{' + n + '} < ' + tn(cur.b, 10)}</Tex>. Comprimento do intervalo: <Tex>{'\\frac{1}{2^{' + hist.length + '}} \\approx ' + tn(cur.b - cur.a, 10)}</Tex>.</Out>
        <Out tone="ok">Os intervalos são <b>encaixados</b> (cada um dentro do anterior) e seus comprimentos tendem a zero. A completude dos reais garante que existe exatamente um número real dentro de todos eles: esse número é <Tex>{'\\sqrt{' + n + '}'}</Tex>, que não é racional, mas é real.</Out>
      </>}
    </Widget>
  );
}

// conjuntos de intervalos --- extremo: { v, closed, inf }
const memb = (I, x) => {
  const okL = I.L.inf || x > I.L.v || (near(x, I.L.v) && I.L.closed);
  const okR = I.R.inf || x < I.R.v || (near(x, I.R.v) && I.R.closed);
  return okL && okR;
};
function setOp(pred, Is) {
  const E = [...new Set(Is.flatMap((I) => [I.L, I.R].filter((e) => !e.inf).map((e) => e.v)))].sort((a, b) => a - b);
  const toks = [];
  if (!E.length) toks.push({ kind: 'reg', lo: null, hi: null, x: 0 });
  else {
    toks.push({ kind: 'reg', lo: null, hi: E[0], x: E[0] - 1 });
    E.forEach((e, i) => {
      toks.push({ kind: 'pt', v: e, x: e });
      toks.push({ kind: 'reg', lo: e, hi: i + 1 < E.length ? E[i + 1] : null, x: i + 1 < E.length ? (e + E[i + 1]) / 2 : e + 1 });
    });
  }
  toks.forEach((t) => { t.in = pred(t.x); });
  const pieces = []; let cur = null;
  toks.forEach((t, i) => {
    if (t.in && !cur) cur = { L: t.kind === 'pt' ? { v: t.v, closed: true } : t.lo === null ? { inf: true } : { v: t.lo, closed: false } };
    const next = toks[i + 1];
    if (t.in && (!next || !next.in)) {
      cur.R = t.kind === 'pt' ? { v: t.v, closed: true } : t.hi === null ? { inf: true } : { v: t.hi, closed: false };
      pieces.push(cur); cur = null;
    }
  });
  return pieces;
}
const endTex = (e, lado) => (e.inf ? (lado === 'L' ? '-\\infty' : '+\\infty') : tn(e.v));
function piecesTex(ps) {
  if (!ps.length) return '\\varnothing';
  if (ps.length === 1 && ps[0].L.inf && ps[0].R.inf) return '\\mathbb{R}';
  return ps.map((p) => {
    if (!p.L.inf && !p.R.inf && near(p.L.v, p.R.v)) return '\\{' + tn(p.L.v) + '\\}';
    return (p.L.inf || !p.L.closed ? '(' : '[') + endTex(p.L, 'L') + ';\\ ' + endTex(p.R, 'R') + (p.R.inf || !p.R.closed ? ')' : ']');
  }).join(' \\cup ');
}
function NumberLineRow({ pieces, label, color, xmin = -10, xmax = 10, W = 520 }) {
  const X = (v) => 30 + ((v - xmin) / (xmax - xmin)) * (W - 60);
  return (
    <svg viewBox={`0 0 ${W} 46`} style={{ width: '100%', maxWidth: W, display: 'block', margin: '0 auto' }}>
      <text x={4} y={27} fontSize="13" fontWeight="700" fill="currentColor">{label}</text>
      <line x1={26} x2={W - 6} y1={22} y2={22} stroke="var(--ink-2)" strokeWidth="1.2" />
      {Array.from({ length: xmax - xmin + 1 }, (_, k) => xmin + k).map((t) => <g key={t}>
        <line x1={X(t)} x2={X(t)} y1={18} y2={26} stroke="var(--muted)" />
        {t % 2 === 0 && <text x={X(t)} y={42} fontSize="10" textAnchor="middle" fill="var(--muted)">{t}</text>}</g>)}
      {pieces.map((p, i) => {
        const a = p.L.inf ? xmin - 0.6 : p.L.v, b = p.R.inf ? xmax + 0.6 : p.R.v;
        return (<g key={i}>
          <line x1={X(a)} x2={X(b)} y1={22} y2={22} stroke={color} strokeWidth="6" />
          {!p.L.inf && <circle cx={X(p.L.v)} cy={22} r="5.5" fill={p.L.closed ? color : 'var(--card)'} stroke={color} strokeWidth="2.5" />}
          {!p.R.inf && <circle cx={X(p.R.v)} cy={22} r="5.5" fill={p.R.closed ? color : 'var(--card)'} stroke={color} strokeWidth="2.5" />}
        </g>);
      })}
    </svg>
  );
}
function IntervalControls({ nome, I, setI }) {
  const upd = (lado, patch) => {
    const nI = { ...I, [lado]: { ...I[lado], ...patch } };
    if (!nI.L.inf && !nI.R.inf && nI.L.v > nI.R.v) { if (lado === 'L') nI.R = { ...nI.R, v: nI.L.v }; else nI.L = { ...nI.L, v: nI.R.v }; }
    setI(nI);
  };
  return (
    <div style={{ border: '1px solid var(--line)', borderRadius: 4, padding: '8px 10px', flex: '1 1 240px' }}>
      <div style={{ marginBottom: 6 }}><b>{nome}</b> = <Tex>{piecesTex(setOp((x) => memb(I, x), [I]))}</Tex></div>
      <Row gap={6}>
        <span style={{ fontSize: '.85rem' }}>extremo esquerdo:</span>
        <Chip on={I.L.inf} onClick={() => upd('L', { inf: !I.L.inf })}>−∞</Chip>
        {!I.L.inf && <Chip onClick={() => upd('L', { closed: !I.L.closed })}>{I.L.closed ? '[ fechado' : '( aberto'}</Chip>}
      </Row>
      {!I.L.inf && <Slider label="" value={I.L.v} onChange={(v) => upd('L', { v })} min={-9} max={9} step={0.5} fmt={(v) => nf(v)} />}
      <Row gap={6}>
        <span style={{ fontSize: '.85rem' }}>extremo direito:</span>
        <Chip on={I.R.inf} onClick={() => upd('R', { inf: !I.R.inf })}>+∞</Chip>
        {!I.R.inf && <Chip onClick={() => upd('R', { closed: !I.R.closed })}>{I.R.closed ? 'fechado ]' : 'aberto )'}</Chip>}
      </Row>
      {!I.R.inf && <Slider label="" value={I.R.v} onChange={(v) => upd('R', { v })} min={-9} max={9} step={0.5} fmt={(v) => nf(v)} />}
    </div>
  );
}
function RetaIntervalos() {
  const [I, setI] = useState({ L: { v: -3, closed: true, inf: false }, R: { v: 4, closed: false, inf: false } });
  const [J, setJ] = useState({ L: { v: 1, closed: false, inf: false }, R: { v: 7, closed: true, inf: false } });
  const [op, setOpS] = useState('int');
  const preds = { int: (x) => memb(I, x) && memb(J, x), uni: (x) => memb(I, x) || memb(J, x), dif: (x) => memb(I, x) && !memb(J, x), dif2: (x) => memb(J, x) && !memb(I, x) };
  const labels = { int: 'I \\cap J', uni: 'I \\cup J', dif: 'I - J', dif2: 'J - I' };
  const res = setOp(preds[op], [I, J]);
  const pI = setOp((x) => memb(I, x), [I]), pJ = setOp((x) => memb(J, x), [J]);
  return (
    <Widget wide title="Intervalos na reta: interseção, união e diferença" hint="Ajuste os extremos, alterne aberto/fechado ou mande um extremo para o infinito.">
      <Row align="stretch"><IntervalControls nome="I" I={I} setI={setI} /><IntervalControls nome="J" I={J} setI={setJ} /></Row>
      <Sel options={Object.keys(labels).map((k) => ({ v: k, label: labels[k], tex: true }))} value={op} onChange={setOpS} />
      <div>
        <NumberLineRow pieces={pI} label="I" color="var(--accent)" />
        <NumberLineRow pieces={pJ} label="J" color="var(--ink-2)" />
        <NumberLineRow pieces={res} label="=" color="var(--ok)" />
      </div>
      <Out tone="ok"><Tex>{labels[op] + ' = ' + piecesTex(res)}</Tex></Out>
      <Out>Bolinha cheia: o extremo pertence ao conjunto; bolinha vazia: não pertence. Para decidir um extremo do resultado, pergunte “este número está em I? está em J?” e aplique a operação.</Out>
    </Widget>
  );
}

function ValorAbsoluto() {
  const [a, setA] = useState(2); const [r, setR] = useState(3); const [x, setX] = useState(4.5);
  const [rel, setRel] = useState('<');
  const d = Math.abs(x - a);
  const test = { '<': d < r - 1e-12, '≤': d <= r + 1e-12, '>': d > r + 1e-12, '≥': d >= r - 1e-12 }[rel];
  const RT = { '<': '<', '≤': '\\le', '>': '>', '≥': '\\ge' };
  const relTex = RT[rel];
  const lo = a - r, hi = a + r;
  let sol, equiv;
  if (rel === '<') { sol = r > 0 ? '(' + tn(lo) + ';\\ ' + tn(hi) + ')' : '\\varnothing'; equiv = tn(lo) + ' < x < ' + tn(hi); }
  else if (rel === '≤') { sol = r > 0 ? '[' + tn(lo) + ';\\ ' + tn(hi) + ']' : '\\{' + tn(a) + '\\}'; equiv = tn(lo) + ' \\le x \\le ' + tn(hi); }
  else if (rel === '>') { sol = r > 0 ? '(-\\infty;\\ ' + tn(lo) + ') \\cup (' + tn(hi) + ';\\ +\\infty)' : '\\mathbb{R} - \\{' + tn(a) + '\\}'; equiv = 'x < ' + tn(lo) + '\\ \\text{ou}\\ x > ' + tn(hi); }
  else { sol = r > 0 ? '(-\\infty;\\ ' + tn(lo) + '] \\cup [' + tn(hi) + ';\\ +\\infty)' : '\\mathbb{R}'; equiv = 'x \\le ' + tn(lo) + '\\ \\text{ou}\\ x \\ge ' + tn(hi); }
  const W = 520, xmin = -10, xmax = 10, X = (v) => 20 + ((v - xmin) / (xmax - xmin)) * (W - 40);
  const inside = rel === '<' || rel === '≤', closed = rel === '≤' || rel === '≥';
  const col = 'var(--accent)';
  return (
    <Widget wide title="Valor absoluto como distância" hint="|x − a| é a distância de x até a. Mova o centro a, o raio r e o ponto x.">
      <Sel options={['<', '≤', '>', '≥'].map((s) => ({ v: s, label: '|x - a| ' + RT[s] + ' r', tex: true }))} value={rel} onChange={setRel} />
      <Slider label="a" value={a} onChange={setA} min={-5} max={5} step={0.5} fmt={(v) => nf(v)} />
      <Slider label="r" value={r} onChange={setR} min={0} max={5} step={0.5} fmt={(v) => nf(v)} />
      <Slider label="x" value={x} onChange={setX} min={-10} max={10} step={0.25} fmt={(v) => nf(v)} />
      <svg viewBox={`0 0 ${W} 90`} style={{ width: '100%', maxWidth: W, display: 'block', margin: '0 auto' }}>
        <line x1={10} x2={W - 10} y1={50} y2={50} stroke="var(--ink-2)" strokeWidth="1.5" />
        {Array.from({ length: 21 }, (_, k) => k - 10).map((t) => <g key={t}><line x1={X(t)} x2={X(t)} y1={46} y2={54} stroke="var(--muted)" />
          {t % 2 === 0 && <text x={X(t)} y={70} fontSize="10" textAnchor="middle" fill="var(--muted)">{t}</text>}</g>)}
        {inside
          ? <line x1={X(lo)} x2={X(hi)} y1={50} y2={50} stroke={col} strokeWidth="7" />
          : <><line x1={X(xmin) - 10} x2={X(lo)} y1={50} y2={50} stroke={col} strokeWidth="7" /><line x1={X(hi)} x2={X(xmax) + 10} y1={50} y2={50} stroke={col} strokeWidth="7" /></>}
        <circle cx={X(lo)} cy={50} r="6" fill={closed ? col : 'var(--card)'} stroke={col} strokeWidth="2.5" />
        <circle cx={X(hi)} cy={50} r="6" fill={closed ? col : 'var(--card)'} stroke={col} strokeWidth="2.5" />
        <line x1={X(a)} x2={X(a)} y1={40} y2={60} stroke="var(--ink)" strokeWidth="2" />
        <text x={X(a)} y={86} fontSize="12" textAnchor="middle" fontWeight="700" fill="currentColor">a</text>
        <line x1={X(a)} x2={X(x)} y1={22} y2={22} stroke="var(--ink-2)" strokeWidth="2" />
        <line x1={X(a)} x2={X(a)} y1={16} y2={28} stroke="var(--ink-2)" strokeWidth="2" />
        <line x1={X(x)} x2={X(x)} y1={16} y2={28} stroke="var(--ink-2)" strokeWidth="2" />
        <text x={(X(a) + X(x)) / 2} y={13} fontSize="12" textAnchor="middle" fill="var(--ink-2)">distância = {nf(d)}</text>
        <circle cx={X(x)} cy={50} r="5" fill={test ? 'var(--ok)' : PEN} stroke="var(--card)" strokeWidth="2" />
        <text x={X(x)} y={40} fontSize="12" textAnchor="middle" fontWeight="700" fill={test ? 'var(--ok)' : PEN}>x</text>
      </svg>
      <Out tone={test ? 'ok' : 'bad'}><Tex>{'|x - a| = |' + tn(x) + ' - (' + tn(a) + ')| = ' + tn(d)}</Tex>, e <Tex>{tn(d) + (test ? ' ' : ' \\not ') + relTex + ' ' + tn(r)}</Tex>: este x {test ? '' : 'não '}é solução.</Out>
      <Out><Tex>{'|' + xMinus(a) + '| ' + relTex + ' ' + tn(r) + '\\iff ' + equiv}</Tex>. Conjunto-solução: <Tex>{sol}</Tex>.</Out>
    </Widget>
  );
}

// ============================================================ M4 — Funções
const LETTERS = ['a', 'b', 'c', 'd', 'e'];
function DiagramaFlechas() {
  const [n, setN] = useState(3); const [m, setM] = useState(4);
  const [map, setMap] = useState([0, 1, 2, null, null]);
  const [sel, setSel] = useState(null);
  const mid = useUid();
  const f = map.slice(0, n);
  const ehFuncao = f.every((v) => v !== null && v < m);
  const hits = Array.from({ length: m }, (_, j) => f.filter((v) => v === j).length);
  const inj = ehFuncao && hits.every((h) => h <= 1);
  const sob = ehFuncao && hits.every((h) => h >= 1);
  const W = 420, H = 60 + 46 * Math.max(n, m);
  const yA = (i) => 50 + i * 46 + (Math.max(n, m) - n) * 23, yB = (j) => 50 + j * 46 + (Math.max(n, m) - m) * 23;
  const clickA = (i) => setSel(sel === i ? null : i);
  const clickB = (j) => { if (sel === null) return; const nm = map.slice(); nm[sel] = j; setMap(nm); setSel(sel + 1 < n && nm[sel + 1] === null ? sel + 1 : null); };
  const aleatoria = () => setMap(Array.from({ length: 5 }, () => Math.floor(Math.random() * m)));
  const fact = (k) => (k <= 1 ? 1 : k * fact(k - 1));
  const goals = [
    { t: 'injetiva e não sobrejetiva', ok: inj && !sob },
    { t: 'sobrejetiva e não injetiva', ok: sob && !inj },
    { t: 'bijetiva', ok: inj && sob },
  ];
  return (
    <Widget wide title="Diagrama de flechas: injetiva, sobrejetiva, bijetiva" hint="Clique em um elemento de A (fica destacado) e depois no elemento de B que será sua imagem.">
      <Slider label="n(A)" value={n} onChange={(v) => { setN(v); setSel(null); }} min={1} max={5} />
      <Slider label="n(B)" value={m} onChange={(v) => { setM(v); setMap(map.map((x) => (x !== null && x >= v ? null : x))); }} min={1} max={5} />
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', maxWidth: W, display: 'block', margin: '0 auto' }}>
        <defs><marker id={mid + 'arr'} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="var(--accent)" /></marker></defs>
        <ellipse cx={90} cy={H / 2 + 6} rx={60} ry={H / 2 - 14} fill="none" stroke="var(--ink-2)" strokeWidth="1.5" />
        <ellipse cx={330} cy={H / 2 + 6} rx={60} ry={H / 2 - 14} fill="none" stroke="var(--ink-2)" strokeWidth="1.5" />
        <text x={90} y={18} textAnchor="middle" fontWeight="700" fill="currentColor">A (domínio)</text>
        <text x={330} y={18} textAnchor="middle" fontWeight="700" fill="currentColor">B (contradomínio)</text>
        {f.map((v, i) => v !== null && v < m && <line key={'l' + i} x1={104} y1={yA(i)} x2={314} y2={yB(v)} stroke="var(--accent)" strokeWidth="2" markerEnd={`url(#${mid}arr)`} />)}
        {f.map((_, i) => <g key={'a' + i} onClick={() => clickA(i)} style={{ cursor: 'pointer' }}>
          <circle cx={90} cy={yA(i)} r={14} fill={sel === i ? 'var(--accent)' : 'var(--card)'} stroke={map[i] === null ? PEN : 'var(--ink)'} strokeWidth="2" />
          <text x={90} y={yA(i) + 5} textAnchor="middle" fontWeight="700" fill={sel === i ? 'var(--card)' : 'currentColor'}>{LETTERS[i]}</text></g>)}
        {Array.from({ length: m }, (_, j) => <g key={'b' + j} onClick={() => clickB(j)} style={{ cursor: sel !== null ? 'pointer' : 'default' }}>
          <circle cx={330} cy={yB(j)} r={14} fill={hits[j] > 1 ? 'var(--hl)' : hits[j] === 0 ? 'var(--card-2)' : 'var(--card)'}
            stroke={hits[j] === 0 ? 'var(--muted)' : 'var(--ink)'} strokeWidth="2" strokeDasharray={hits[j] === 0 ? '3 3' : undefined} />
          <text x={330} y={yB(j) + 5} textAnchor="middle" fontWeight="700" fill="currentColor">{j + 1}</text></g>)}
      </svg>
      <Row><Btn onClick={aleatoria}>Função aleatória</Btn><Btn onClick={() => { setMap([null, null, null, null, null]); setSel(0); }}>Apagar flechas</Btn></Row>
      {!ehFuncao
        ? <Out tone="bad">Ainda <b>não é função</b>: todo elemento de A precisa de exatamente uma imagem (os de borda vermelha estão sem flecha).</Out>
        : <Out tone="ok">É função. Imagem: <Tex>{'\\{' + [...new Set(f)].sort().map((v) => v + 1).join(', ') + '\\}'}</Tex>.<br />
          Injetiva? <b>{inj ? 'sim' : 'não'}</b> {inj ? '(elementos diferentes têm imagens diferentes)' : '(há elemento de B, marcado com marca-texto, recebendo duas ou mais flechas)'}<br />
          Sobrejetiva? <b>{sob ? 'sim' : 'não'}</b> {sob ? '(imagem = contradomínio)' : '(há elemento de B, tracejado, sem flecha)'}<br />
          Bijetiva? <b>{inj && sob ? 'sim: tem inversa, basta inverter o sentido das flechas.' : 'não'}</b></Out>}
      <Row gap={6}>{goals.map((g) => <Chip key={g.t} tone={g.ok ? 'ok' : undefined}>{g.ok ? 'feito: ' : 'monte: '}{g.t}</Chip>)}</Row>
      <Out>Contagem: há <Tex>{'n(B)^{n(A)} = ' + m + '^{' + n + '} = ' + m ** n}</Tex> funções de A em B; injetivas: {n <= m ? <Tex>{'\\frac{' + m + '!}{' + (m - n) + '!} = ' + fact(m) / fact(m - n)}</Tex> : 'nenhuma (n(A) > n(B): pelo princípio da casa dos pombos, duas flechas caem no mesmo elemento)'}.</Out>
    </Widget>
  );
}

const FLIB = {
  afim: { tex: '2x + 1', f: (x) => 2 * x + 1, of: (u) => '2(' + u + ') + 1', inj: true, inv: '\\frac{x - 1}{2}' },
  trans: { tex: 'x - 3', f: (x) => x - 3, of: (u) => '(' + u + ') - 3', inj: true, inv: 'x + 3' },
  quad: { tex: 'x^2', f: (x) => x * x, of: (u) => '(' + u + ')^2', inj: false, inv: null, vl: 4 },
  quadR: { tex: 'x^2\\ (x \\ge 0)', base: 'x^2', f: (x) => (x >= 0 ? x * x : NaN), of: (u) => '(' + u + ')^2', inj: true, inv: '\\sqrt{x}' },
  cubo: { tex: 'x^3', f: (x) => x ** 3, of: (u) => '(' + u + ')^3', inj: true, inv: '\\sqrt[3]{x}' },
  raiz: { tex: '\\sqrt{x}', f: (x) => (x >= 0 ? Math.sqrt(x) : NaN), of: (u) => '\\sqrt{' + u + '}', inj: true, inv: 'x^2\\ (x \\ge 0)' },
  exp: { tex: '2^x', f: (x) => 2 ** x, of: (u) => '2^{' + u + '}', inj: true, inv: '\\log_2 x' },
  recip: { tex: '\\frac{1}{x}', f: (x) => (x === 0 ? NaN : 1 / x), of: (u) => '\\frac{1}{' + u + '}', inj: true, inv: '\\frac{1}{x}' },
  abs: { tex: '|x|', f: (x) => Math.abs(x), of: (u) => '|' + u + '|', inj: false, inv: null, vl: 3 },
};
function ComposicaoInversa() {
  const [modo, setModo] = useState('comp');
  const [fk, setF] = useState('afim'); const [gk, setG] = useState('quad');
  const [ordem, setOrdem] = useState('fg');
  const [x0, setX0] = useState(1);
  const [p, setP] = useState(1);
  const F = FLIB[fk], G = FLIB[gk];
  const outer = ordem === 'fg' ? F : G, inner = ordem === 'fg' ? G : F;
  const on = ordem === 'fg' ? 'f' : 'g', inn = ordem === 'fg' ? 'g' : 'f';
  const comp = (x) => outer.f(inner.f(x));
  const v1 = inner.f(x0), v2 = isFinite(v1) ? outer.f(v1) : NaN;
  const opts = Object.keys(FLIB).map((k) => ({ v: k, label: FLIB[k].tex, tex: true }));
  const fp = F.f(p);
  const mirror = ({ sx, sy }) => {
    let d = '', pen = false;
    for (let k = 0; k <= 600; k++) {
      const t = -6 + (12 * k) / 600, y = F.f(t);
      if (!isFinite(y) || Math.abs(y) > 12) { pen = false; continue; }
      d += (pen ? 'L' : 'M') + sx(y).toFixed(1) + ' ' + sy(t).toFixed(1) + ' '; pen = true;
    }
    return <path d={d} fill="none" stroke="var(--ink-2)" strokeWidth="2.5" />;
  };
  const showP = isFinite(fp) && Math.abs(fp) < 6;
  return (
    <Widget wide title="Composição e inversa" hint="Na composição, a saída da função de dentro vira a entrada da de fora. Na inversa, o gráfico é espelhado na reta y = x.">
      <Sel options={[{ v: 'comp', label: 'Composição' }, { v: 'inv', label: 'Inversa (espelho em y = x)' }]} value={modo} onChange={setModo} />
      <Row gap={6}><b>f(x) =</b><Sel options={opts} value={fk} onChange={setF} /></Row>
      {modo === 'comp' ? <>
        <Row gap={6}><b>g(x) =</b><Sel options={opts} value={gk} onChange={setG} /></Row>
        <Sel options={[{ v: 'fg', label: '(f \\circ g)(x) = f(g(x))', tex: true }, { v: 'gf', label: '(g \\circ f)(x) = g(f(x))', tex: true }]} value={ordem} onChange={setOrdem} />
        <Slider label="x₀" value={x0} onChange={setX0} min={-4} max={4} step={0.25} fmt={(v) => nf(v)} />
        <Plot xmin={-6} xmax={6} ymin={-6} ymax={8} height={340}
          fns={[{ f: inner.f, color: 'var(--muted)', dash: true, width: 1.6 }, { f: outer.f, color: 'var(--ink-2)', dash: true, width: 1.6 }, { f: comp, color: 'var(--accent)', width: 3 }]}
          points={[...(isFinite(v1) ? [{ x: x0, y: v1, color: 'var(--muted)', label: inn + '(x₀)' }] : []), ...(isFinite(v2) ? [{ x: x0, y: v2, color: 'var(--accent)', label: on + '(' + inn + '(x₀))' }] : [])]} />
        <Out>Legenda: tracejado claro = <Tex>{inn}</Tex>, tracejado escuro = <Tex>{on}</Tex>, linha cheia = composta <Tex>{on + ' \\circ ' + inn}</Tex>.</Out>
        <Out tone={isFinite(v2) ? 'ok' : 'bad'}>
          <Tex>{'(' + on + ' \\circ ' + inn + ')(x) = ' + outer.of(inner.base || inner.tex)}</Tex><br />
          <Tex>{'x_0 = ' + tn(x0) + '\\ \\xrightarrow{\\ ' + inn + '\\ }\\ ' + (isFinite(v1) ? tn(v1, 3) : '\\text{indefinido}') + '\\ \\xrightarrow{\\ ' + on + '\\ }\\ ' + (isFinite(v2) ? tn(v2, 3) : '\\text{indefinido}')}</Tex>
          {!isFinite(v2) && <><br />Fora do domínio: a composta só existe onde a imagem de <Tex>{inn}</Tex> cai no domínio de <Tex>{on}</Tex>.</>}
        </Out>
        <Out>Compare as duas ordens: em geral <Tex>{'f \\circ g \\neq g \\circ f'}</Tex> (a composição não é comutativa).</Out>
      </> : <>
        <Slider label="p" value={p} onChange={setP} min={-3} max={3} step={0.25} fmt={(v) => nf(v)} />
        <Plot xmin={-6} xmax={6} ymin={-6} ymax={6} height={400}
          fns={[{ f: (x) => x, color: 'var(--muted)', dash: true, width: 1.5 }, { f: F.f, color: 'var(--accent)', width: 3 }]}
          points={showP ? [{ x: p, y: fp, label: '(p, f(p))' }, { x: fp, y: p, color: 'var(--ink-2)', label: '(f(p), p)' }] : []}
          segments={[...(showP ? [{ x1: p, y1: fp, x2: fp, y2: p, dash: true, color: 'var(--ink-2)' }] : []), ...(F.vl ? [{ x1: F.vl, y1: -6, x2: F.vl, y2: 6, color: PEN, dash: true }] : [])]}>
          {mirror}
        </Plot>
        {F.inj
          ? <Out tone="ok">f é injetiva (no seu domínio): o espelho (curva cinza) é o gráfico de <Tex>{'f^{-1}(x) = ' + F.inv}</Tex>. O ponto <Tex>{'(p, f(p))'}</Tex> vira <Tex>{'(f(p), p)'}</Tex>: trocar as coordenadas é refletir na reta <Tex>{'y = x'}</Tex>.</Out>
          : <Out tone="bad">f não é injetiva: o espelho falha no teste da reta vertical (a reta tracejada vermelha o corta duas vezes). Não existe inversa, a menos que se restrinja o domínio (experimente <Tex>{'x^2\\ (x \\ge 0)'}</Tex>).</Out>}
      </>}
    </Widget>
  );
}

// ============================================================ M5 — Função afim
function AfimInterativa() {
  const [a, setA] = useState(1.5); const [b, setB] = useState(-1);
  const [x0, setX0] = useState(1); const [h, setH] = useState(1);
  const [lin, setLin] = useState(true);
  const f = (x) => a * x + b;
  const y0 = f(x0), y1 = f(x0 + h);
  const raiz = a !== 0 ? -b / a : null;
  return (
    <Widget wide title="Função afim f(x) = ax + b" hint="a controla a inclinação; b é onde a reta corta o eixo y. Mova o triângulo: a razão Δy/Δx não muda.">
      <Slider label="a" value={a} onChange={setA} min={-4} max={4} step={0.25} fmt={(v) => nf(v)} />
      <Slider label="b" value={b} onChange={setB} min={-5} max={5} step={0.5} fmt={(v) => nf(v)} />
      <Slider label="x₀" value={x0} onChange={setX0} min={-4} max={3} step={0.5} fmt={(v) => nf(v)} />
      <Slider label="Δx" value={h} onChange={setH} min={0.5} max={3} step={0.5} fmt={(v) => nf(v)} />
      <Row><Chip on={lin} onClick={() => setLin(!lin)}>mostrar também y = ax (linear)</Chip></Row>
      <Plot xmin={-6} xmax={6} ymin={-6} ymax={6} height={380}
        fns={[...(lin ? [{ f: (x) => a * x, color: 'var(--muted)', dash: true, width: 1.5 }] : []), { f, color: 'var(--accent)', width: 3 }]}
        segments={[{ x1: x0, y1: y0, x2: x0 + h, y2: y0, color: 'var(--ink-2)', width: 2.5 }, { x1: x0 + h, y1: y0, x2: x0 + h, y2: y1, color: PEN, width: 2.5 }]}
        points={[{ x: 0, y: b, label: '(0, b)', color: 'var(--ink)' }, ...(raiz !== null && Math.abs(raiz) <= 6 ? [{ x: raiz, y: 0, label: 'raiz', color: 'var(--ok)' }] : []), { x: x0, y: y0, r: 4, color: 'var(--ink-2)' }, { x: x0 + h, y: y1, r: 4, color: 'var(--ink-2)' }]}>
        {({ sx, sy }) => <g fontSize="12" fill="currentColor">
          <text x={(sx(x0) + sx(x0 + h)) / 2} y={sy(y0) + (a >= 0 ? 16 : -8)} textAnchor="middle">Δx = {nf(h)}</text>
          <text x={sx(x0 + h) + 6} y={(sy(y0) + sy(y1)) / 2 + 4} fill={PEN}>Δy = {nf(y1 - y0)}</text>
        </g>}
      </Plot>
      <Out><Tex>{'f(x) = ' + ptex([a, b])}</Tex> &nbsp;·&nbsp; taxa de variação <Tex>{'\\frac{\\Delta y}{\\Delta x} = \\frac{f(x_0 + \\Delta x) - f(x_0)}{\\Delta x} = \\frac{' + tn(y1 - y0) + '}{' + tn(h) + '} = ' + tn(a)}</Tex></Out>
      <Out tone="ok">{a > 0 ? 'a > 0: função crescente.' : a < 0 ? 'a < 0: função decrescente.' : 'a = 0: função constante (o gráfico é horizontal).'}
        {' '}{raiz !== null ? <>Raiz: <Tex>{'x = -\\frac{b}{a} = ' + tn(raiz)}</Tex>.</> : b === 0 ? 'Toda a reta está sobre o eixo x.' : 'Não há raiz.'}
        {' '}Repare que mudar x₀ não altera Δy/Δx: o acréscimo de f depende só do acréscimo de x, não do ponto de partida.</Out>
    </Widget>
  );
}

const ACR_F = [
  { v: 'af1', label: '2x + 1', f: (x) => 2 * x + 1 },
  { v: 'af2', label: '-\\frac{x}{2} + 3', f: (x) => -x / 2 + 3 },
  { v: 'lin', label: '3x', f: (x) => 3 * x },
  { v: 'quad', label: 'x^2', f: (x) => x * x },
  { v: 'exp', label: '2^x', f: (x) => 2 ** x },
];
function AcrescimosAfim() {
  const [k, setK] = useState('af1'); const [x0, setX0] = useState(-1); const [h, setH] = useState(1);
  const F = ACR_F.find((o) => o.v === k);
  const xs = Array.from({ length: 6 }, (_, i) => x0 + i * h), ys = xs.map(F.f);
  const d1 = ys.slice(1).map((y, i) => y - ys[i]), d2 = d1.slice(1).map((d, i) => d - d1[i]);
  const rat = ys.slice(1).map((y, i) => (ys[i] !== 0 ? y / ys[i] : NaN));
  const cte = (arr) => arr.every((v) => isFinite(v) && near(v, arr[0], 1e-9));
  const ymin = Math.min(0, ...ys) - 1, ymax = Math.max(...ys) + 1;
  const cell = { padding: '4px 10px', textAlign: 'center', fontFamily: 'var(--f-mono)', fontSize: '.88rem', borderBottom: '1px solid var(--line)' };
  return (
    <Widget wide title="Acréscimos: a assinatura da função afim" hint="Tome valores de x em progressão aritmética (passo constante) e observe os acréscimos de f.">
      <Sel options={ACR_F.map((o) => ({ ...o, label: 'f(x) = ' + o.label, tex: true }))} value={k} onChange={setK} />
      <Slider label="x₀" value={x0} onChange={setX0} min={-3} max={2} step={0.5} fmt={(v) => nf(v)} />
      <Slider label="passo h" value={h} onChange={setH} min={0.5} max={2} step={0.5} fmt={(v) => nf(v)} />
      <Plot xmin={x0 - 0.5} xmax={x0 + 5 * h + 0.5} ymin={ymin} ymax={ymax} height={300} grid={ymax - ymin < 60}
        fns={[{ f: F.f, color: 'var(--muted)', width: 1.5 }]}
        segments={d1.flatMap((d, i) => [{ x1: xs[i], y1: ys[i], x2: xs[i + 1], y2: ys[i], color: 'var(--ink-2)' }, { x1: xs[i + 1], y1: ys[i], x2: xs[i + 1], y2: ys[i + 1], color: PEN, width: 3 }])}
        points={xs.map((x, i) => ({ x, y: ys[i], r: 4 }))} />
      <div style={{ overflowX: 'auto' }}>
        <table style={{ borderCollapse: 'collapse', margin: '0 auto' }}><tbody>
          <tr><th style={cell}>x</th>{xs.map((x, i) => <td key={i} style={cell}>{nf(x)}</td>)}</tr>
          <tr><th style={cell}>f(x)</th>{ys.map((y, i) => <td key={i} style={cell}>{nf(y, 3)}</td>)}</tr>
          <tr><th style={{ ...cell, color: PEN }}>Δf</th>{d1.map((d, i) => <td key={i} style={{ ...cell, color: PEN }}>{nf(d, 3)}</td>)}</tr>
          <tr><th style={cell}>Δ²f</th>{d2.map((d, i) => <td key={i} style={cell}>{nf(d, 3)}</td>)}</tr>
          <tr><th style={cell}>razão f(x+h)/f(x)</th>{rat.map((r, i) => <td key={i} style={cell}>{nf(r, 3)}</td>)}</tr>
        </tbody></table>
      </div>
      {cte(d1)
        ? <Out tone="ok">Acréscimos Δf todos iguais a {nf(d1[0], 3)}: comportamento de <b>função afim</b>, com taxa <Tex>{'a = \\frac{\\Delta f}{h} = \\frac{' + tn(d1[0], 3) + '}{' + tn(h) + '} = ' + tn(d1[0] / h, 3)}</Tex>. A PA dos x foi levada numa PA dos f(x).</Out>
        : <Out tone="bad">Os acréscimos Δf <b>não</b> são constantes: f não é afim. {cte(d2) ? 'Mas os acréscimos de segunda ordem Δ²f são constantes: assinatura da função quadrática (próximo módulo).' : cte(rat) ? 'Mas a razão f(x + h)/f(x) é constante: a PA dos x vira uma PG dos f(x), assinatura da função exponencial.' : ''}</Out>}
      <Out>Teorema de caracterização: se f é monótona e <Tex>{'f(x + h) - f(x)'}</Tex> depende só de h (e não de x), então f é afim. A tabela faz exatamente esse teste.</Out>
    </Widget>
  );
}

// ============================================================ M6 — Função quadrática
function QuadraticaInterativa() {
  const [a, setA] = useState(1); const [b, setB] = useState(-2); const [c, setC] = useState(-3);
  const [rastro, setRastro] = useState(false);
  const f = (x) => a * x * x + b * x + c;
  const ctrls = (<>
    <Slider label="a" value={a} onChange={setA} min={-3} max={3} step={0.25} fmt={(v) => nf(v)} />
    <Slider label="b" value={b} onChange={setB} min={-6} max={6} step={0.5} fmt={(v) => nf(v)} />
    <Slider label="c" value={c} onChange={setC} min={-6} max={6} step={0.5} fmt={(v) => nf(v)} />
  </>);
  if (a === 0) {
    return (<Widget wide title="Função quadrática f(x) = ax² + bx + c" hint="Mexa nos coeficientes.">{ctrls}
      <Out tone="bad">Com a = 0 não há termo em x²: f(x) = bx + c é afim, e o gráfico é uma reta. Volte para a ≠ 0.</Out></Widget>);
  }
  const D = b * b - 4 * a * c, xv = -b / (2 * a), yv = -D / (4 * a);
  const roots = D > 1e-12 ? [(-b - Math.sqrt(D)) / (2 * a), (-b + Math.sqrt(D)) / (2 * a)].sort((u, v) => u - v) : Math.abs(D) <= 1e-12 ? [xv] : [];
  return (
    <Widget wide title="Função quadrática f(x) = ax² + bx + c" hint="Mexa em a, b e c e observe concavidade, vértice, raízes e discriminante.">
      {ctrls}
      <Row><Chip on={rastro} onClick={() => setRastro(!rastro)}>mostrar o caminho do vértice quando só b varia</Chip></Row>
      <Plot xmin={-8} xmax={8} ymin={-8} ymax={8} height={400}
        fns={[...(rastro ? [{ f: (x) => c - a * x * x, color: 'var(--muted)', dash: true, width: 1.5 }] : []), { f, color: 'var(--accent)', width: 3 }]}
        segments={[{ x1: xv, y1: -8, x2: xv, y2: 8, color: 'var(--ink-2)', dash: true, width: 1.2 }]}
        points={[{ x: xv, y: yv, label: 'V', color: PEN }, { x: 0, y: c, label: '(0, c)', color: 'var(--ink)', r: 4 }, ...roots.map((r) => ({ x: r, y: 0, color: 'var(--ok)', r: 5 }))]} />
      <Out><Tex>{'f(x) = ' + ptex([a, b, c])}</Tex><br />
        Forma canônica: <Tex>{'f(x) = ' + (near(a, 1) ? '' : near(a, -1) ? '-' : tn(a)) + '\\left(' + xMinus(xv) + '\\right)^2' + (near(yv, 0) ? '' : yv > 0 ? ' + ' + tn(yv) : ' - ' + tn(-yv))}</Tex>
        &nbsp;·&nbsp; vértice <Tex>{'V = \\left(-\\frac{b}{2a}, -\\frac{\\Delta}{4a}\\right) = (' + tn(xv) + ';\\ ' + tn(yv) + ')'}</Tex></Out>
      <Out tone={D >= 0 ? 'ok' : 'bad'}><Tex>{'\\Delta = b^2 - 4ac = ' + tn(D)}</Tex>: {D > 1e-12 ? <>duas raízes reais, <Tex>{'x = ' + tn(roots[0], 3) + '\\ \\text{e}\\ x = ' + tn(roots[1], 3)}</Tex></> : Math.abs(D) <= 1e-12 ? <>uma raiz dupla, <Tex>{'x = ' + tn(xv, 3)}</Tex> (a parábola tangencia o eixo x)</> : 'nenhuma raiz real (a parábola não toca o eixo x)'}.
        {roots.length > 0 && <> Soma <Tex>{'= -\\frac{b}{a} = ' + tn(-b / a, 3)}</Tex>, produto <Tex>{'= \\frac{c}{a} = ' + tn(c / a, 3)}</Tex>.</>}</Out>
      <Out>{a > 0 ? 'a > 0: concavidade para cima; o vértice é ponto de mínimo; imagem ' : 'a < 0: concavidade para baixo; o vértice é ponto de máximo; imagem '}<Tex>{a > 0 ? '[' + tn(yv) + ';\\ +\\infty)' : '(-\\infty;\\ ' + tn(yv) + ']'}</Tex>.
        {rastro && <> O tracejado é a parábola <Tex>{'y = ' + ptex([-a, 0, c])}</Tex>: é por onde o vértice passeia quando só b muda.</>}</Out>
    </Widget>
  );
}

function OtimizacaoRetangulo() {
  const [P, setP] = useState(20); const [x, setX] = useState(3);
  const xx = Math.min(x, P / 2), y = P / 2 - xx, A = xx * y, Amax = (P / 4) ** 2;
  const sc = 200 / (P / 2);
  return (
    <Widget wide title="Retângulo de perímetro fixo: qual tem a maior área?" hint="O perímetro P está fixo. Mude a largura x: o comprimento é P/2 − x e a área é A(x) = x(P/2 − x).">
      <Slider label="P" value={P} onChange={(v) => { setP(v); setX(Math.min(x, v / 2)); }} min={8} max={40} step={2} />
      <Slider label="x" value={xx} onChange={setX} min={0} max={P / 2} step={0.25} fmt={(v) => nf(v)} />
      <Row align="flex-start">
        <svg viewBox="0 0 240 240" style={{ width: 220, flex: '0 0 auto' }}>
          <rect x={20} y={20} width={Math.max(0.5, y * sc)} height={Math.max(0.5, xx * sc)} fill="color-mix(in srgb, var(--accent) 20%, transparent)" stroke="var(--accent)" strokeWidth="2" />
          <text x={20 + (y * sc) / 2} y={14} textAnchor="middle" fontSize="12" fill="currentColor">{nf(y)}</text>
          <text x={14} y={20 + (xx * sc) / 2} textAnchor="end" fontSize="12" fill="currentColor">{nf(xx)}</text>
        </svg>
        <div style={{ flex: '1 1 300px' }}>
          <Plot xmin={0} xmax={P / 2} ymin={0} ymax={Amax * 1.15} height={240} width={420} grid={false}
            fns={[{ f: (t) => t * (P / 2 - t), color: 'var(--accent)' }]}
            segments={[{ x1: P / 4, y1: 0, x2: P / 4, y2: Amax, dash: true, color: 'var(--ink-2)', width: 1.2 }]}
            points={[{ x: xx, y: A, color: PEN, label: 'A = ' + nf(A) }, { x: P / 4, y: Amax, r: 3, color: 'var(--ink)' }]}>
            {({ sx, sy }) => <g fontSize="11" fill="var(--muted)">
              <text x={sx(P / 4)} y={sy(0) - 4} textAnchor="middle">P/4 = {nf(P / 4)}</text>
              <text x={sx(0) + 4} y={sy(Amax) - 4}>máx = {nf(Amax)}</text></g>}
          </Plot>
        </div>
      </Row>
      <Out>Dimensões: <Tex>{tn(xx) + ' \\times ' + tn(y)}</Tex>, área <Tex>{'A = ' + tn(A)}</Tex>. <Tex>{'A(x) = -x^2 + ' + tn(P / 2) + 'x'}</Tex> é quadrática com <Tex>{'a = -1 < 0'}</Tex>: o vértice é o máximo.</Out>
      <Out tone={near(xx, P / 4) ? 'ok' : 'info'}>{near(xx, P / 4) ? 'Você está no máximo: o retângulo é um quadrado de lado P/4.' : 'Procure o máximo. O vértice fica no ponto médio das raízes 0 e P/2, isto é, em x = P/4: o quadrado.'} Área máxima <Tex>{'= \\left(\\frac{P}{4}\\right)^2 = ' + tn(Amax)}</Tex>.</Out>
    </Widget>
  );
}

// ============================================================ M7 — Polinomiais
function BriotRuffini() {
  const [txt, setTxt] = useState('2, -3, 4, -5');
  const [a, setA] = useState(2);
  const [k, setK] = useState(0);
  const coefs = txt.split(/[,;\s]+/).filter((s) => s !== '').map(Number).filter((v) => isFinite(v)).slice(0, 7);
  const aa = Number(a) || 0;
  const ok = coefs.length >= 2 && coefs[0] !== 0;
  const bot = []; coefs.forEach((c, i) => bot.push(i === 0 ? c : bot[i - 1] * aa + c));
  const n = coefs.length;
  const shown = Math.min(k, n);
  const cell = { padding: '6px 12px', textAlign: 'center', fontFamily: 'var(--f-mono)', minWidth: 46 };
  const pa = coefs.reduce((s, c) => s * aa + c, 0);
  const msg = shown === 0 ? 'Escreva os coeficientes (todos, inclusive os zeros) na linha de cima e a à esquerda. Clique em “Próximo passo”.'
    : shown === 1 ? 'Passo 1: baixe o primeiro coeficiente, ' + nf(coefs[0], 3) + '.'
    : 'Passo ' + shown + ': multiplique o último número de baixo (' + nf(bot[shown - 2], 3) + ') por a = ' + nf(aa, 3) + ', obtendo ' + nf(bot[shown - 2] * aa, 3) + ', e some com ' + nf(coefs[shown - 1], 3) + ': resulta ' + nf(bot[shown - 1], 3) + '.';
  const q = bot.slice(0, n - 1), r = bot[n - 1];
  const sep = (i) => (i === n - 1 ? '2px solid var(--ink)' : undefined);
  return (
    <Widget wide title="Dispositivo de Briot-Ruffini" hint="Divide p(x) por (x − a) usando só os coeficientes. Digite os coeficientes separados por vírgula, do maior grau para o menor (use ponto para decimais).">
      <Row>
        <label className="wg-num"><span>coeficientes de p(x)</span><input value={txt} style={{ width: 200 }} onChange={(e) => { setTxt(e.target.value); setK(0); }} /></label>
        <NumIn label="a" value={a} onChange={(v) => { setA(v); setK(0); }} step={1} width={70} />
      </Row>
      {!ok ? <Out tone="bad">Digite pelo menos dois coeficientes, com o primeiro diferente de zero.</Out> : <>
        <Out><Tex>{'p(x) = ' + ptex(coefs) + ',\\quad \\text{divisor } ' + xMinus(aa)}</Tex></Out>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ borderCollapse: 'collapse', margin: '0 auto' }}><tbody>
            <tr><td style={{ ...cell, borderRight: '2px solid var(--ink)', fontWeight: 700 }}>{nf(aa, 3)}</td>
              {coefs.map((c, i) => <td key={i} style={{ ...cell, borderLeft: sep(i) }}>{nf(c, 3)}</td>)}</tr>
            <tr><td style={{ ...cell, borderRight: '2px solid var(--ink)' }}></td>
              {coefs.map((_, i) => <td key={i} style={{ ...cell, color: 'var(--ink-2)', fontSize: '.8rem', borderLeft: sep(i) }}>{i > 0 && i < shown ? '+' + nf(bot[i - 1] * aa, 3) : ''}</td>)}</tr>
            <tr style={{ borderTop: '2px solid var(--ink)' }}><td style={{ ...cell, borderRight: '2px solid var(--ink)' }}></td>
              {coefs.map((_, i) => <td key={i} style={{ ...cell, fontWeight: 700, color: i === n - 1 ? PEN : 'var(--accent)', background: i === shown - 1 ? 'var(--hl)' : 'transparent', borderLeft: sep(i) }}>{i < shown ? nf(bot[i], 3) : ''}</td>)}</tr>
          </tbody></table>
        </div>
        <Out>{msg}</Out>
        <Row>
          <Btn kind="primary" onClick={() => setK(k + 1)} disabled={shown >= n}>Próximo passo</Btn>
          <Btn onClick={() => setK(n)}>Mostrar tudo</Btn>
          <Btn onClick={() => setK(0)}>Recomeçar</Btn>
        </Row>
        {shown >= n && <Out tone="ok">Quociente <Tex>{'q(x) = ' + ptex(q)}</Tex> e resto <Tex>{'r = ' + tn(r, 3)}</Tex>, isto é, <Tex>{'p(x) = (' + xMinus(aa) + ')\\cdot(' + ptex(q) + ')' + (near(r, 0) ? '' : r > 0 ? ' + ' + tn(r, 3) : ' - ' + tn(-r, 3))}</Tex>.<br />
          Conferência pelo Teorema do Resto: <Tex>{'p(' + tn(aa, 3) + ') = ' + tn(pa, 3)}</Tex>{near(pa, r, 1e-6) ? ', igual ao resto.' : '.'}
          {near(r, 0, 1e-9) && <> Como o resto é zero, <Tex>{tn(aa, 3)}</Tex> é raiz de p e <Tex>{'(' + xMinus(aa) + ')'}</Tex> divide p (Teorema de D’Alembert).</>}</Out>}
      </>}
    </Widget>
  );
}

function PolinomioRaizes() {
  const [a, setA] = useState(1); const [g, setG] = useState(3);
  const [rs, setRs] = useState([-2, 1, 3, 0]);
  const roots = rs.slice(0, g);
  let c = [a];
  roots.forEach((r) => { const nc = Array(c.length + 1).fill(0); c.forEach((v, i) => { nc[i] += v; nc[i + 1] -= r * v; }); c = nc; });
  const p = (x) => c.reduce((s, v) => s * x + v, 0);
  let Y = 1; for (let x = -5; x <= 5; x += 0.05) Y = Math.max(Y, Math.abs(p(x)));
  Y = clamp(Y * 1.1, 4, 40);
  const mult = {}; roots.forEach((r) => { mult[r] = (mult[r] || 0) + 1; });
  const sig = (k) => {
    let s = 0; const n = roots.length;
    const rec = (start, depth, prod) => { if (depth === k) { s += prod; return; } for (let i = start; i < n; i++) rec(i + 1, depth + 1, prod * roots[i]); };
    rec(0, 0, 1); return s;
  };
  const setR = (i, v) => { const nr = rs.slice(); nr[i] = v; setRs(nr); };
  return (
    <Widget wide title="Raízes, fatoração e relações de Girard" hint="Escolha o grau, o coeficiente líder e as raízes. O polinômio p(x) = a(x − r₁)(x − r₂)··· é montado e expandido.">
      <Slider label="grau" value={g} onChange={setG} min={1} max={4} />
      <Slider label="a" value={a} onChange={(v) => setA(v === 0 ? 0.5 : v)} min={-3} max={3} step={0.5} fmt={(v) => nf(v)} />
      {roots.map((r, i) => <Slider key={i} label={'r' + (i + 1)} value={r} onChange={(v) => setR(i, v)} min={-4} max={4} step={0.5} fmt={(v) => nf(v)} />)}
      <Plot xmin={-5} xmax={5} ymin={-Y} ymax={Y} height={340} grid={false}
        fns={[{ f: p, color: 'var(--accent)', width: 3 }]}
        points={Object.keys(mult).map((r) => ({ x: +r, y: 0, color: mult[r] % 2 ? 'var(--ok)' : PEN, label: mult[r] > 1 ? 'mult. ' + mult[r] : undefined }))} />
      <Out><Tex>{'p(x) = ' + (near(a, 1) ? '' : near(a, -1) ? '-' : tn(a)) + roots.map((r) => '(' + xMinus(r) + ')').join('') + ' = ' + ptex(c)}</Tex></Out>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ borderCollapse: 'collapse', margin: '0 auto', fontSize: '.92rem' }}><tbody>
          {Array.from({ length: g }, (_, i) => i + 1).map((k) => (
            <tr key={k} style={{ borderBottom: '1px solid var(--line)' }}><td style={{ padding: '4px 12px' }}><Tex>{'\\sigma_' + k}</Tex> (soma dos produtos {k} a {k} das raízes)</td>
              <td style={{ padding: '4px 12px' }}><Tex>{'= ' + tn(sig(k), 3)}</Tex></td>
              <td style={{ padding: '4px 12px' }}><Tex>{'(-1)^{' + k + '}\\frac{a_{' + (g - k) + '}}{a_{' + g + '}} = ' + tn(((k % 2 ? -1 : 1) * c[k]) / c[0], 3)}</Tex></td></tr>))}
        </tbody></table>
      </div>
      <Out tone="ok">As duas colunas coincidem: são as relações de Girard. Em particular, soma das raízes <Tex>{'= -\\frac{a_{n-1}}{a_n}'}</Tex> e produto <Tex>{'= (-1)^n\\frac{a_0}{a_n}'}</Tex>.
        {' '}Raiz de multiplicidade ímpar (verde): o gráfico atravessa o eixo; multiplicidade par (vermelho): o gráfico toca e volta.
        {' '}Para |x| grande, p(x) se comporta como <Tex>{tn(a) + 'x^{' + g + '}'}</Tex>: {a > 0 ? 'sobe à direita' : 'desce à direita'}{g % 2 === 0 ? ' e faz o mesmo à esquerda.' : ' e faz o oposto à esquerda.'}</Out>
    </Widget>
  );
}

// ============================================================ M8/M9 — Exponencial e logaritmo
function ExpLogEspelho({ modo = 'exp' }) {
  const [a, setA] = useState(2);
  const [rec, setRec] = useState(modo === 'exp');
  const [log, setLog] = useState(modo === 'log');
  const [p, setP] = useState(1);
  const um = near(a, 1, 1e-9);
  const ex = (x) => a ** x, lg = (x) => (x > 0 ? Math.log(x) / Math.log(a) : NaN);
  const ap = a ** p;
  const pts = [{ x: 0, y: 1, label: '(0, 1)', r: 4, color: 'var(--ink)' }];
  if (ap < 7) pts.push({ x: p, y: ap, label: '(' + nf(p) + '; ' + nf(ap) + ')' });
  if (log && !um) { pts.push({ x: 1, y: 0, label: '(1, 0)', r: 4, color: 'var(--ink)' }); if (ap < 7) pts.push({ x: ap, y: p, color: 'var(--ink-2)', label: '(' + nf(ap) + '; ' + nf(p) + ')' }); }
  return (
    <Widget wide title={modo === 'log' ? 'Exponencial e logaritmo: espelhos em y = x' : 'A família y = aˣ'} hint="Mova a base a. O ponto (p, aᵖ) está na exponencial; seu espelho (aᵖ, p) está na logarítmica.">
      <Slider label="a" value={a} onChange={setA} min={0.2} max={4} step={0.05} fmt={(v) => nf(v)} />
      <Slider label="p" value={p} onChange={setP} min={-3} max={3} step={0.25} fmt={(v) => nf(v)} />
      <Row>
        <Chip on={rec} onClick={() => setRec(!rec)}>mostrar (1/a)ˣ</Chip>
        <Chip on={log} onClick={() => setLog(!log)}>mostrar y = x e logₐ x</Chip>
      </Row>
      <Plot xmin={-4} xmax={6} ymin={-4} ymax={6} height={400}
        fns={[...(log ? [{ f: (x) => x, color: 'var(--muted)', dash: true, width: 1.4 }] : []), ...(rec ? [{ f: (x) => (1 / a) ** x, color: 'var(--muted)', width: 2 }] : []),
          { f: ex, color: 'var(--accent)', width: 3 }, ...(log && !um ? [{ f: lg, color: 'var(--ink-2)', width: 3 }] : [])]}
        segments={log && !um && ap < 7 ? [{ x1: p, y1: ap, x2: ap, y2: p, dash: true, color: 'var(--ink-2)', width: 1.2 }] : []}
        points={pts} />
      {um ? <Out tone="bad">Com a = 1, <Tex>{'1^x = 1'}</Tex> para todo x: a função é constante, não é injetiva e não tem inversa. Por isso a base do logaritmo deve ser positiva e diferente de 1.</Out> : <>
        <Out><Tex>{tn(a) + '^{' + tn(p) + '} = ' + tn(ap, 4)}</Tex> {log && <> &nbsp;⟺&nbsp; <Tex>{'\\log_{' + tn(a) + '} ' + tn(ap, 4) + ' = ' + tn(p)}</Tex></>}</Out>
        <Out tone="ok">{a > 1 ? 'a > 1: aˣ é crescente' : '0 < a < 1: aˣ é decrescente'}{log ? (a > 1 ? ', e logₐ x também é crescente.' : ', e logₐ x também é decrescente.') : '.'} A exponencial passa por (0, 1) e fica sempre acima do eixo x (imagem <Tex>{'(0, +\\infty)'}</Tex>).
          {log && <> A logarítmica passa por (1, 0), tem domínio <Tex>{'(0, +\\infty)'}</Tex> e imagem <Tex>{'\\mathbb{R}'}</Tex>: os papéis de domínio e imagem se trocam, como em toda inversa.</>}
          {rec && <> A curva cinza <Tex>{'(1/a)^x = a^{-x}'}</Tex> é o espelho de <Tex>{'a^x'}</Tex> em relação ao eixo y.</>}</Out>
      </>}
    </Widget>
  );
}

function CrescimentoExponencial() {
  const [P0, setP0] = useState(100); const [i, setI] = useState(10); const [r, setR] = useState(20); const [N, setN] = useState(20);
  const fe = (t) => P0 * (1 + i / 100) ** t, fl = (t) => P0 + r * t;
  const yM = Math.max(fe(N), fl(N));
  const mag = 10 ** Math.floor(Math.log10(yM)); const stp = yM / mag > 5 ? mag : yM / mag > 2 ? mag / 2 : mag / 5;
  let cross = null; for (let t = 1; t <= 300; t++) { if (fe(t) > fl(t) && fe(t - 1) <= fl(t - 1)) { cross = t; break; } }
  const Td = Math.log(2) / Math.log(1 + i / 100);
  const ticks = ({ sx, sy }) => {
    const out = [];
    for (let y = stp; y <= yM * 1.08; y += stp) out.push(<g key={'y' + y}><line x1={0} x2={sx(N)} y1={sy(y)} y2={sy(y)} stroke="var(--line)" /><text x={4} y={sy(y) - 3} fontSize="10" fill="var(--muted)">{nf(y, 0)}</text></g>);
    const s2 = N > 20 ? 5 : 2;
    for (let t = s2; t <= N; t += s2) out.push(<text key={'x' + t} x={sx(t)} y={sy(0) - 4} fontSize="10" textAnchor="middle" fill="var(--muted)">{t}</text>);
    return <g>{out}</g>;
  };
  const rows = [0, 1, 2, 5, 10, Math.round(N / 2), N].filter((v, k, arr) => v <= N && arr.indexOf(v) === k).sort((x, y) => x - y);
  return (
    <Widget wide title="Crescimento exponencial versus linear" hint="Exponencial: multiplica pelo mesmo fator a cada período. Linear: soma a mesma quantidade a cada período.">
      <Slider label="P₀" value={P0} onChange={setP0} min={10} max={500} step={10} />
      <Slider label="taxa i (%)" value={i} onChange={setI} min={1} max={40} />
      <Slider label="acréscimo linear r" value={r} onChange={setR} min={0} max={200} step={5} />
      <Slider label="períodos" value={N} onChange={setN} min={5} max={40} />
      <Plot xmin={0} xmax={N} ymin={0} ymax={yM * 1.08} height={320} grid={false}
        fns={[{ f: fl, color: 'var(--ink-2)', width: 2.5 }, { f: fe, color: 'var(--accent)', width: 3 }]}
        points={cross && cross <= N ? [{ x: cross, y: fe(cross), color: PEN, label: 't = ' + cross }] : []}>
        {ticks}
      </Plot>
      <Out>Exponencial (cor da disciplina): <Tex>{'P(t) = ' + P0 + '\\cdot ' + tn(1 + i / 100, 2) + '^t'}</Tex> &nbsp;·&nbsp; linear (cinza): <Tex>{'L(t) = ' + P0 + ' + ' + r + 't'}</Tex></Out>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ borderCollapse: 'collapse', margin: '0 auto', fontFamily: 'var(--f-mono)', fontSize: '.86rem' }}><tbody>
          <tr><th style={{ padding: '3px 10px' }}>t</th>{rows.map((t) => <td key={t} style={{ padding: '3px 10px' }}>{t}</td>)}</tr>
          <tr><th style={{ padding: '3px 10px', color: 'var(--accent)' }}>P(t)</th>{rows.map((t) => <td key={t} style={{ padding: '3px 10px' }}>{nf(fe(t), 1)}</td>)}</tr>
          <tr><th style={{ padding: '3px 10px' }}>L(t)</th>{rows.map((t) => <td key={t} style={{ padding: '3px 10px' }}>{nf(fl(t), 1)}</td>)}</tr>
        </tbody></table>
      </div>
      <Out tone="ok">{cross ? <>A exponencial ultrapassa a linear em t = {cross}{cross > N ? ' (fora da janela: aumente o número de períodos)' : ''} e nunca mais é alcançada. </> : null}
        Tempo de duplicação: <Tex>{'T = \\frac{\\ln 2}{\\ln(1 + i)} \\approx ' + tn(Td, 2)}</Tex> períodos, o mesmo a partir de qualquer instante, pois <Tex>{'P(t + T) = P(t)\\cdot(1+i)^T = 2P(t)'}</Tex>. (Regra prática: <Tex>{'T \\approx 70/i = ' + tn(70 / i, 1)}</Tex>, com i em %.)</Out>
    </Widget>
  );
}

function PropriedadesLog() {
  const [x, setX] = useState(4); const [y, setY] = useState(8); const [base, setBase] = useState('2'); const [k, setK] = useState(3);
  const B = base === 'e' ? Math.E : Number(base);
  const L = (v) => Math.log(v) / Math.log(B);
  const lgT = base === 'e' ? '\\ln' : '\\log_{' + base + '}';
  const W = 520, X = (v) => 20 + (Math.log10(v) / 4) * (W - 40);
  const marks = []; for (let d = 0; d < 4; d++) for (let m = 1; m <= 9; m++) marks.push(m * 10 ** d); marks.push(10000);
  const xy = Math.min(x * y, 10000);
  const rows = [
    [lgT + '(xy)', L(x * y), lgT + ' x + ' + lgT + ' y', L(x) + L(y)],
    [lgT + '\\frac{x}{y}', L(x / y), lgT + ' x - ' + lgT + ' y', L(x) - L(y)],
    [lgT + '(x^{' + k + '})', L(x ** k), k + '\\cdot ' + lgT + ' x', k * L(x)],
    [lgT + '(x + y)', L(x + y), lgT + ' x + ' + lgT + ' y', L(x) + L(y)],
  ];
  return (
    <Widget wide title="Propriedades do logaritmo e a régua de cálculo" hint="O logaritmo transforma produto em soma. Na régua (escala logarítmica), somar comprimentos é multiplicar números.">
      <Slider label="x" value={x} onChange={setX} min={1} max={100} step={0.5} fmt={(v) => nf(v)} />
      <Slider label="y" value={y} onChange={setY} min={1} max={100} step={0.5} fmt={(v) => nf(v)} />
      <Slider label="k" value={k} onChange={setK} min={-3} max={4} />
      <Row gap={6}><span>base:</span><Sel options={['2', 'e', '10'].map((b) => ({ v: b, label: b }))} value={base} onChange={setBase} /></Row>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ borderCollapse: 'collapse', margin: '0 auto' }}><tbody>
          {rows.map(([l, lv, r, rv], i) => { const eq = near(lv, rv, 1e-9); return (
            <tr key={i} style={{ borderBottom: '1px solid var(--line)' }}>
              <td style={{ padding: '6px 10px' }}><Tex>{l + ' = ' + tn(lv, 4)}</Tex></td>
              <td style={{ padding: '6px 10px', color: eq ? 'var(--ok)' : PEN, fontWeight: 700 }}>{eq ? '=' : '≠'}</td>
              <td style={{ padding: '6px 10px' }}><Tex>{r + ' = ' + tn(rv, 4)}</Tex></td>
              <td style={{ padding: '6px 10px', fontSize: '.85rem', color: 'var(--ink-2)' }}>{i === 3 ? (eq ? 'igual só porque x + y = xy aqui' : 'propriedade FALSA') : 'sempre vale'}</td></tr>); })}
        </tbody></table>
      </div>
      <div style={{ fontSize: '.85rem', color: 'var(--ink-2)' }}>Régua de cálculo (escala log₁₀, de 1 a 10 000): o segmento de comprimento log x, seguido do de comprimento log y, termina em xy.</div>
      <svg viewBox={`0 0 ${W} 100`} style={{ width: '100%', maxWidth: W, display: 'block', margin: '0 auto' }}>
        <line x1={20} x2={W - 20} y1={60} y2={60} stroke="var(--ink-2)" />
        {marks.map((v) => { const big = [1, 10, 100, 1000, 10000].includes(v); return <g key={v}>
          <line x1={X(v)} x2={X(v)} y1={big ? 52 : 56} y2={big ? 68 : 64} stroke="var(--ink-2)" />
          {(big || String(v)[0] === '2' || String(v)[0] === '5') && <text x={X(v)} y={80} fontSize="9" textAnchor="middle" fill="var(--muted)">{v}</text>}</g>; })}
        <line x1={X(1)} x2={X(x)} y1={30} y2={30} stroke="var(--accent)" strokeWidth="7" />
        <line x1={X(x)} x2={X(xy)} y1={30} y2={30} stroke="var(--ink-2)" strokeWidth="7" />
        <text x={(X(1) + X(x)) / 2} y={20} fontSize="11" textAnchor="middle" fill="var(--accent)">log x</text>
        <text x={(X(x) + X(xy)) / 2} y={20} fontSize="11" textAnchor="middle" fill="var(--ink-2)">log y</text>
        <line x1={X(xy)} x2={X(xy)} y1={24} y2={60} stroke={PEN} strokeDasharray="3 3" />
        <text x={clamp(X(xy), 40, W - 40)} y={96} fontSize="11" textAnchor="middle" fill={PEN} fontWeight="700">xy = {nf(x * y)}</text>
      </svg>
      <Out tone="ok">Por quê? Se <Tex>{'x = B^u'}</Tex> e <Tex>{'y = B^v'}</Tex>, então <Tex>{'xy = B^{u+v}'}</Tex>, logo <Tex>{'\\log_B(xy) = u + v = \\log_B x + \\log_B y'}</Tex>. Antes das calculadoras era assim que se multiplicava: somando comprimentos numa régua.</Out>
    </Widget>
  );
}

// ============================================================ M10 — Trigonométricas
function CirculoTrigonometrico() {
  const [deg, setDeg] = useState(30);
  const [play, setPlay] = useState(false);
  const [tg, setTg] = useState(false);
  useEffect(() => {
    if (!play) return undefined;
    const id = setInterval(() => setDeg((d) => (d >= 720 ? 0 : d + 1)), 30);
    return () => clearInterval(id);
  }, [play]);
  const t = (deg * Math.PI) / 180, c = Math.cos(t), s = Math.sin(t), tan = Math.abs(c) < 1e-9 ? NaN : s / c;
  const C = 120, R = 92, px = C + R * c, py = C - R * s;
  const d360 = ((deg % 360) + 360) % 360;
  const quad = d360 % 90 === 0 ? 'sobre um eixo' : d360 < 90 ? '1º quadrante' : d360 < 180 ? '2º quadrante' : d360 < 270 ? '3º quadrante' : '4º quadrante';
  const val = (v) => exactVal(v) || tn(v, 4);
  let arc = 'M' + (C + 26) + ' ' + C;
  const na = Math.max(2, Math.round(deg / 3));
  for (let j = 1; j <= na; j++) { const an = (t * j) / na, rr = 26 + (6 * an) / (2 * Math.PI); arc += ' L' + (C + rr * Math.cos(an)).toFixed(1) + ' ' + (C - rr * Math.sin(an)).toFixed(1); }
  return (
    <Widget wide title="Círculo trigonométrico e as ondas seno e cosseno" hint="O ponto P = (cos t, sen t) percorre o círculo de raio 1. A altura de P é o seno; a abscissa é o cosseno.">
      <Slider label="t (graus)" value={deg} onChange={(v) => { setPlay(false); setDeg(v); }} min={0} max={720} />
      <Row gap={6}>
        <Btn kind="primary" onClick={() => setPlay(!play)}>{play ? 'Pausar' : 'Animar'}</Btn>
        {[0, 30, 45, 60, 90, 120, 135, 150, 180, 210, 270, 300, 330].map((d) => <Chip key={d} on={d360 === d} onClick={() => { setPlay(false); setDeg(d); }}>{d}°</Chip>)}
        <Chip on={tg} onClick={() => setTg(!tg)}>mostrar tangente</Chip>
      </Row>
      <Row align="flex-start">
        <svg viewBox="0 0 240 240" style={{ width: 240, flex: '0 0 auto' }}>
          <line x1={10} x2={230} y1={C} y2={C} stroke="var(--ink-2)" /><line x1={C} x2={C} y1={10} y2={230} stroke="var(--ink-2)" />
          <circle cx={C} cy={C} r={R} fill="none" stroke="var(--ink)" strokeWidth="1.5" />
          <path d={arc} fill="none" stroke="var(--muted)" strokeWidth="1.5" />
          {tg && isFinite(tan) && Math.abs(tan) < 1.2 && <>
            <line x1={C + R} x2={C + R} y1={10} y2={230} stroke="var(--line)" />
            <line x1={C} y1={C} x2={C + R} y2={C - R * tan} stroke="var(--warn)" strokeDasharray="4 3" />
            <line x1={C + R} y1={C} x2={C + R} y2={C - R * tan} stroke="var(--warn)" strokeWidth="4" /></>}
          <line x1={C} y1={C} x2={px} y2={py} stroke="var(--ink)" strokeWidth="1.5" />
          <line x1={C} y1={C} x2={px} y2={C} stroke="var(--ink-2)" strokeWidth="4" />
          <line x1={px} y1={C} x2={px} y2={py} stroke="var(--accent)" strokeWidth="4" />
          <circle cx={px} cy={py} r={6} fill={PEN} stroke="var(--card)" strokeWidth="2" />
          <text x={px + (c >= 0 ? 8 : -8)} y={py - 8} fontSize="13" fontWeight="700" textAnchor={c >= 0 ? 'start' : 'end'} fill="currentColor">P</text>
          <text x={C + R + 4} y={C - 4} fontSize="10" fill="var(--muted)">1</text>
        </svg>
        <div style={{ flex: '1 1 300px' }}>
          <Plot xmin={0} xmax={4 * Math.PI} ymin={-1.4} ymax={1.4} height={220} grid={false}
            fns={[{ f: Math.sin, color: 'var(--accent)', width: 1, dash: true }, { f: Math.cos, color: 'var(--ink-2)', width: 1, dash: true },
              { f: (x) => (x <= t ? Math.sin(x) : NaN), color: 'var(--accent)', width: 3 }, { f: (x) => (x <= t ? Math.cos(x) : NaN), color: 'var(--ink-2)', width: 3 }]}
            segments={[{ x1: t, y1: -1.4, x2: t, y2: 1.4, color: 'var(--muted)', dash: true, width: 1 }]}
            points={[{ x: t, y: s, color: 'var(--accent)' }, { x: t, y: c, color: 'var(--ink-2)' }]}>
            {piTicks(4 * Math.PI, -1.4)}
          </Plot>
        </div>
      </Row>
      <Out><Tex>{'t = ' + deg + '^\\circ = ' + piTex(t) + '\\ \\text{rad}'}</Tex> ({quad}{deg >= 360 ? '; mais de uma volta: mesmo ponto que ' + d360 + '°' : ''})<br />
        <span style={{ color: 'var(--accent)' }}>sen t</span> <Tex>{'= ' + val(s)}</Tex> &nbsp;·&nbsp; <span style={{ color: 'var(--ink-2)' }}>cos t</span> <Tex>{'= ' + val(c)}</Tex> &nbsp;·&nbsp; tg t <Tex>{'= ' + (isFinite(tan) && Math.abs(tan) < 1e6 ? val(tan) : '\\text{não definida}')}</Tex></Out>
      <Out tone="ok"><Tex>{'\\mathrm{sen}^2 t + \\cos^2 t = ' + tn(s * s, 4) + ' + ' + tn(c * c, 4) + ' = 1'}</Tex> (Pitágoras no triângulo de hipotenusa 1). Depois de <Tex>{'2\\pi'}</Tex> o ponto volta ao início e as ondas se repetem: seno e cosseno são periódicas de período <Tex>{'2\\pi'}</Tex>.</Out>
    </Widget>
  );
}

function EquacaoTrigonometrica() {
  const [fn, setFn] = useState('sen'); const [rel, setRel] = useState('='); const [k, setK] = useState(0.5);
  const F = fn === 'sen' ? Math.sin : Math.cos;
  const TWO = 2 * Math.PI;
  let roots = [];
  if (Math.abs(k) <= 1 + 1e-12) {
    if (fn === 'sen') { const al = Math.asin(clamp(k, -1, 1)); roots = [al < 0 ? al + TWO : al, Math.PI - al]; }
    else { const be = Math.acos(clamp(k, -1, 1)); roots = [be, TWO - be]; }
    roots = roots.map((r) => (r >= TWO - 1e-12 ? r - TWO : r)).sort((u, v) => u - v).filter((r, i, arr) => i === 0 || !near(r, arr[i - 1], 1e-9));
  }
  const pred = (x) => (rel === '>' ? F(x) > k + 1e-12 : rel === '<' ? F(x) < k - 1e-12 : near(F(x), k, 1e-9));
  const intervals = [];
  if (rel !== '=') {
    const cuts = [0, ...roots.filter((r) => r > 1e-12), TWO];
    for (let i = 0; i < cuts.length - 1; i++) {
      if (cuts[i + 1] - cuts[i] < 1e-12) continue;
      if (pred((cuts[i] + cuts[i + 1]) / 2)) {
        const lo = cuts[i], hi = cuts[i + 1];
        const last = intervals[intervals.length - 1];
        if (last && near(last.hi, lo) && pred(lo)) last.hi = hi; else intervals.push({ lo, hi, loC: near(lo, 0) && pred(0) });
      }
    }
  }
  const C = 110, R = 85;
  let arcs = '';
  if (rel !== '=') { let pen = false; for (let j = 0; j <= 360; j++) { const an = (TWO * j) / 360; if (pred(an)) { arcs += (pen ? 'L' : 'M') + (C + R * Math.cos(an)).toFixed(1) + ' ' + (C - R * Math.sin(an)).toFixed(1) + ' '; pen = true; } else pen = false; } }
  const degs = (r) => nf((r * 180) / Math.PI, 1) + '°';
  const ivTex = (iv) => (iv.loC ? '[' : '(') + piTex(iv.lo) + ',\\ ' + piTex(iv.hi) + ')';
  const fT = '\\mathrm{' + fn + '}\\,x';
  return (
    <Widget wide title="Equações e inequações trigonométricas no círculo" hint="Para sen x = k, trace a reta horizontal y = k; para cos x = k, a vertical x = k. Os cortes com o círculo são as soluções em [0, 2π).">
      <Row gap={6}>
        <Sel options={[{ v: 'sen', label: 'sen x' }, { v: 'cos', label: 'cos x' }]} value={fn} onChange={setFn} />
        <Sel options={['=', '>', '<'].map((r) => ({ v: r, label: r }))} value={rel} onChange={setRel} />
      </Row>
      <Slider label="k" value={k} onChange={setK} min={-1.5} max={1.5} step={0.05} fmt={(v) => nf(v)} />
      <Row align="flex-start">
        <svg viewBox="0 0 220 220" style={{ width: 220, flex: '0 0 auto' }}>
          <line x1={10} x2={210} y1={C} y2={C} stroke="var(--ink-2)" /><line x1={C} x2={C} y1={10} y2={210} stroke="var(--ink-2)" />
          <circle cx={C} cy={C} r={R} fill="none" stroke="var(--ink)" strokeWidth="1.5" />
          {arcs && <path d={arcs} fill="none" stroke="var(--accent)" strokeWidth="6" />}
          {fn === 'sen'
            ? <line x1={10} x2={210} y1={C - R * k} y2={C - R * k} stroke={PEN} strokeDasharray="5 4" strokeWidth="1.5" />
            : <line y1={10} y2={210} x1={C + R * k} x2={C + R * k} stroke={PEN} strokeDasharray="5 4" strokeWidth="1.5" />}
          {roots.map((r, i) => <g key={i}><line x1={C} y1={C} x2={C + R * Math.cos(r)} y2={C - R * Math.sin(r)} stroke="var(--ink-2)" />
            <circle cx={C + R * Math.cos(r)} cy={C - R * Math.sin(r)} r={6} fill={PEN} stroke="var(--card)" strokeWidth="2" /></g>)}
        </svg>
        <div style={{ flex: '1 1 300px' }}>
          <Plot xmin={0} xmax={TWO} ymin={-1.6} ymax={1.6} height={220} grid={false}
            fns={[{ f: F, color: 'var(--accent)', width: 2.5 }, { f: () => k, color: PEN, dash: true, width: 1.5 }]}
            segments={intervals.map((iv) => ({ x1: iv.lo, y1: 0, x2: iv.hi, y2: 0, color: 'var(--accent)', width: 6 }))}
            points={roots.map((r) => ({ x: r, y: k, color: PEN }))}>
            {piTicks(TWO, -1.6)}
          </Plot>
        </div>
      </Row>
      {Math.abs(k) > 1 + 1e-12
        ? <Out tone="bad">|k| &gt; 1: a reta não corta o círculo. A equação <Tex>{fT + ' = ' + tn(k)}</Tex> não tem solução (seno e cosseno variam em [−1, 1]).{rel !== '=' && ' A inequação vale para todo x ou para nenhum x.'}</Out>
        : <Out>Soluções de <Tex>{fT + ' = ' + tn(k)}</Tex> em <Tex>{'[0, 2\\pi)'}</Tex>: {roots.map((r, i) => <span key={i}><Tex>{'x = ' + piTex(r)}</Tex> ({degs(r)}){i < roots.length - 1 ? ' e ' : '.'}</span>)}
          {roots.length === 1 && ' Uma só solução por volta: a reta tangencia o círculo.'}<br />
          Solução geral: <Tex>{fn === 'sen'
            ? (roots.length === 1 ? 'x = ' + piTex(roots[0]) + ' + 2k\\pi' : 'x = ' + piTex(Math.asin(k)) + ' + 2k\\pi\\ \\text{ ou }\\ x = ' + piTex(Math.PI - Math.asin(k)) + ' + 2k\\pi')
            : (roots.length === 1 ? 'x = ' + piTex(roots[0]) + ' + 2k\\pi' : 'x = \\pm ' + piTex(Math.acos(k)) + ' + 2k\\pi')}</Tex>, <Tex>{'k \\in \\mathbb{Z}'}</Tex>.</Out>}
      {rel !== '=' && <Out tone="ok">Inequação <Tex>{fT + ' ' + rel + ' ' + tn(k)}</Tex> em <Tex>{'[0, 2\\pi)'}</Tex>: <Tex>{intervals.length ? intervals.map(ivTex).join(' \\cup ') : '\\varnothing'}</Tex> (arcos grossos no círculo e trechos grossos no eixo).</Out>}
    </Widget>
  );
}

// ============================================================ M11 — Gráficos e transformações
const TBASE = [
  { v: 'q', label: 'x^2', f: (x) => x * x, k: [0, 0], of: (u) => '(' + u + ')^2' },
  { v: 'a', label: '|x|', f: Math.abs, k: [0, 0], of: (u) => '|' + u + '|' },
  { v: 'r', label: '\\sqrt{x}', f: (x) => (x >= 0 ? Math.sqrt(x) : NaN), k: [1, 1], of: (u) => '\\sqrt{' + u + '}' },
  { v: 'c', label: 'x^3', f: (x) => x ** 3, k: [1, 1], of: (u) => '(' + u + ')^3' },
  { v: 's', label: '\\mathrm{sen}\\,x', f: Math.sin, k: [Math.PI / 2, 1], of: (u) => '\\mathrm{sen}(' + u + ')' },
  { v: 'e', label: '2^x', f: (x) => 2 ** x, k: [0, 1], of: (u) => '2^{' + u + '}' },
  { v: 'h', label: '\\frac{1}{x}', f: (x) => (x === 0 ? NaN : 1 / x), k: [1, 1], of: (u) => '\\frac{1}{' + u + '}' },
];
function TransformacoesGrafico() {
  const [bk, setBk] = useState('q');
  const [a, setA] = useState(1); const [b, setB] = useState(1); const [c, setC] = useState(0); const [d, setD] = useState(0);
  const [st, setSt] = useState(4);
  const B = TBASE.find((o) => o.v === bk);
  const bb = b === 0 ? 1 : b;
  const stages = [(x) => B.f(x), (x) => B.f(x + c), (x) => B.f(bb * x + c), (x) => a * B.f(bb * x + c), (x) => a * B.f(bb * x + c) + d];
  const [x0, y0] = B.k;
  const kp = [[x0, y0], [x0 - c, y0], [(x0 - c) / bb, y0], [(x0 - c) / bb, a * y0], [(x0 - c) / bb, a * y0 + d]];
  const sgn = (v) => (v >= 0 ? ' + ' + tn(v) : ' - ' + tn(-v));
  const inner = (near(bb, 1) ? 'x' : near(bb, -1) ? '-x' : tn(bb) + 'x') + (c === 0 ? '' : sgn(c));
  const ap = near(a, 1) ? '' : near(a, -1) ? '-' : tn(a);
  const forms = ['y = f(x)', 'y = f(x' + (c === 0 ? '' : sgn(c)) + ')', 'y = f(' + inner + ')', 'y = ' + ap + 'f(' + inner + ')', 'y = ' + ap + 'f(' + inner + ')' + (d === 0 ? '' : sgn(d))];
  const desc = [
    'Gráfico original de f.',
    c === 0 ? 'c = 0: sem translação horizontal.' : 'Troque x por x ' + (c > 0 ? '+ ' + nf(c) : '− ' + nf(-c)) + ': o gráfico anda ' + nf(Math.abs(c)) + ' unidade(s) para a ' + (c > 0 ? 'ESQUERDA' : 'DIREITA') + ' (contra o sinal).',
    near(bb, 1) ? 'b = 1: sem mudança horizontal.' : 'Troque x por ' + nf(bb) + 'x: as abscissas são divididas por ' + nf(bb) + ' (' + (Math.abs(bb) > 1 ? 'compressão horizontal' : 'expansão horizontal') + (bb < 0 ? ', com reflexão no eixo y' : '') + ').',
    near(a, 1) ? 'a = 1: sem mudança vertical.' : 'Multiplique por ' + nf(a) + ': as ordenadas são multiplicadas por ' + nf(a) + (a < 0 ? ' (inclui reflexão no eixo x)' : '') + '.',
    d === 0 ? 'd = 0: sem translação vertical.' : 'Some ' + nf(d) + ': o gráfico se desloca ' + nf(Math.abs(d)) + ' unidade(s) ' + (d > 0 ? 'para cima' : 'para baixo') + '.',
  ];
  const kpv = kp[st];
  return (
    <Widget wide title="Transformações: y = a·f(bx + c) + d" hint="Escolha f e os parâmetros. Depois percorra as etapas para ver a ordem correta das transformações.">
      <Sel options={TBASE.map((o) => ({ ...o, label: 'f(x) = ' + o.label, tex: true }))} value={bk} onChange={setBk} />
      <Slider label="a" value={a} onChange={setA} min={-3} max={3} step={0.25} fmt={(v) => nf(v)} />
      <Slider label="b" value={b} onChange={setB} min={-3} max={3} step={0.25} fmt={(v) => nf(v)} />
      <Slider label="c" value={c} onChange={setC} min={-5} max={5} step={0.5} fmt={(v) => nf(v)} />
      <Slider label="d" value={d} onChange={setD} min={-5} max={5} step={0.5} fmt={(v) => nf(v)} />
      {b === 0 && <Out tone="bad">b = 0 tornaria f(bx + c) constante; o gráfico usa b = 1 até você mudar.</Out>}
      <Slider label="etapa" value={st} onChange={setSt} min={0} max={4} fmt={(v) => v + '/4'} />
      <Plot xmin={-8} xmax={8} ymin={-6} ymax={6} height={380}
        fns={[{ f: B.f, color: 'var(--muted)', dash: true, width: 1.6 }, ...(st > 0 && st < 4 ? [{ f: stages[st - 1], color: 'var(--line)', width: 1.5 }] : []), { f: stages[st], color: 'var(--accent)', width: 3 }]}
        points={[{ x: x0, y: y0, color: 'var(--muted)', r: 4 }, ...(Math.abs(kpv[0]) < 8 && Math.abs(kpv[1]) < 6 ? [{ x: kpv[0], y: kpv[1], color: PEN, label: '(' + nf(kpv[0]) + '; ' + nf(kpv[1]) + ')' }] : [])]} />
      <Out><b>Etapa {st}:</b> <Tex>{forms[st]}</Tex>. {desc[st]}</Out>
      <Out tone="ok">Resultado final: <Tex>{'y = ' + ap + B.of(inner) + (d === 0 ? '' : sgn(d))}</Tex>. O ponto marcado <Tex>{'(' + tn(x0) + ', ' + tn(y0) + ')'}</Tex> de f vai para <Tex>{'\\left(\\frac{' + tn(x0) + (c === 0 ? '' : c > 0 ? ' - ' + tn(c) : ' + ' + tn(-c)) + '}{' + tn(bb) + '},\\ ' + tn(a) + '\\cdot ' + tn(y0) + sgn(d) + '\\right) = (' + tn(kp[4][0]) + ';\\ ' + tn(kp[4][1]) + ')'}</Tex>. O que está DENTRO de f mexe em x (ao contrário); o que está FORA mexe em y (direto).</Out>
    </Widget>
  );
}

const MBASE = [
  { v: 'q', label: 'x^2 - 2x - 3', f: (x) => x * x - 2 * x - 3 },
  { v: 'l', label: 'x - 2', f: (x) => x - 2 },
  { v: 'c', label: '\\frac{x^3}{2} - 2x', f: (x) => x ** 3 / 2 - 2 * x },
  { v: 'e', label: '2^x - 3', f: (x) => 2 ** x - 3 },
  { v: 'n', label: '3 - x^2', f: (x) => 3 - x * x },
];
function rootsOf(h, a = -5, b = 5, N = 2000) {
  const out = []; const dx = (b - a) / N;
  const add = (x) => { if (!out.some((r) => Math.abs(r - x) < 1e-3)) out.push(x); };
  let prev = h(a);
  if (Math.abs(prev) < 1e-9) add(a);
  for (let i = 1; i <= N; i++) {
    const x = a + i * dx, v = h(x);
    if (Math.abs(v) < 1e-9) add(x);
    else if (prev * v < 0 && Math.abs(prev) > 1e-9) {
      let lo = x - dx, hi = x;
      for (let j = 0; j < 50; j++) { const m = (lo + hi) / 2; if (h(lo) * h(m) <= 0) hi = m; else lo = m; }
      add((lo + hi) / 2);
    } else if (i < N) {
      const nx = h(x + dx);
      if (Math.abs(v) < 1e-3 && Math.abs(v) <= Math.abs(prev) && Math.abs(v) <= Math.abs(nx) && prev * v > 0 && nx * v > 0) add(x);
    }
    prev = v;
  }
  return out.sort((u, w) => u - w);
}
function ModularPartes() {
  const [bk, setBk] = useState('q'); const [modo, setModo] = useState('lado'); const [k, setK] = useState(2);
  const B = MBASE.find((o) => o.v === bk);
  const f = B.f, af = (x) => Math.abs(f(x)), fa = (x) => f(Math.abs(x));
  const neg = (x) => (f(x) < 0 ? -f(x) : NaN);
  const sols = k < 0 ? [] : k === 0 ? rootsOf(f) : [...rootsOf((x) => f(x) - k), ...rootsOf((x) => f(x) + k)].sort((u, v) => u - v).filter((r, i, arr) => i === 0 || Math.abs(r - arr[i - 1]) > 1e-3);
  const small = { xmin: -5, xmax: 5, ymin: -5, ymax: 5, width: 260, height: 240 };
  return (
    <Widget wide title="Função modular: |f(x)| e f(|x|)" hint="|f(x)| reflete para cima as partes do gráfico abaixo do eixo x. f(|x|) descarta a parte x < 0 e a substitui pelo espelho da parte x ≥ 0.">
      <Sel options={MBASE.map((o) => ({ ...o, label: 'f(x) = ' + o.label, tex: true }))} value={bk} onChange={setBk} />
      <Sel options={[{ v: 'lado', label: 'comparar lado a lado' }, { v: 'eq', label: 'equação |f(x)| = k' }]} value={modo} onChange={setModo} />
      {modo === 'lado' ? <>
        <Row align="flex-start" gap={8}>
          <div style={{ flex: '1 1 240px', textAlign: 'center' }}><Tex>{'y = f(x)'}</Tex><Plot {...small} fns={[{ f, color: 'var(--accent)' }]} /></div>
          <div style={{ flex: '1 1 240px', textAlign: 'center' }}><Tex>{'y = |f(x)|'}</Tex><Plot {...small} fns={[{ f, color: 'var(--muted)', dash: true, width: 1.4 }, { f: af, color: 'var(--accent)' }, { f: neg, color: PEN, width: 3 }]} /></div>
          <div style={{ flex: '1 1 240px', textAlign: 'center' }}><Tex>{'y = f(|x|)'}</Tex><Plot {...small} fns={[{ f, color: 'var(--muted)', dash: true, width: 1.4 }, { f: fa, color: 'var(--accent)' }]} /></div>
        </Row>
        <Out><Tex>{'|f(x)| = \\begin{cases} f(x), & \\text{se } f(x) \\ge 0 \\\\ -f(x), & \\text{se } f(x) < 0 \\end{cases}'}</Tex> &nbsp; e &nbsp; <Tex>{'f(|x|) = \\begin{cases} f(x), & \\text{se } x \\ge 0 \\\\ f(-x), & \\text{se } x < 0 \\end{cases}'}</Tex></Out>
        <Out tone="ok">Em vermelho, os trechos refletidos em |f(x)|: esse gráfico nunca fica abaixo do eixo x. Já f(|x|) pode ficar negativa, mas é sempre uma função <b>par</b> (simétrica em relação ao eixo y). O tracejado é o gráfico de f, para comparação.</Out>
      </> : <>
        <Slider label="k" value={k} onChange={setK} min={-1} max={6} step={0.25} fmt={(v) => nf(v)} />
        <Row align="flex-start" gap={8}>
          <div style={{ flex: '1 1 300px', textAlign: 'center' }}><Tex>{'y = f(x)\\ \\text{e as retas}\\ y = \\pm k'}</Tex>
            <Plot xmin={-5} xmax={5} ymin={-7} ymax={7} width={340} height={300} fns={[{ f, color: 'var(--accent)' }, { f: () => k, color: PEN, dash: true, width: 1.4 }, ...(k > 0 ? [{ f: () => -k, color: PEN, dash: true, width: 1.4 }] : [])]}
              points={sols.map((x) => ({ x, y: f(x), r: 4, color: PEN }))} /></div>
          <div style={{ flex: '1 1 300px', textAlign: 'center' }}><Tex>{'y = |f(x)|\\ \\text{e a reta}\\ y = k'}</Tex>
            <Plot xmin={-5} xmax={5} ymin={-7} ymax={7} width={340} height={300} fns={[{ f: af, color: 'var(--accent)' }, { f: () => k, color: PEN, dash: true, width: 1.4 }]}
              points={sols.map((x) => ({ x, y: k, r: 4, color: PEN }))} /></div>
        </Row>
        <Out tone={sols.length ? 'ok' : 'bad'}>{k < 0 ? <>k &lt; 0: nenhuma solução, pois <Tex>{'|f(x)| \\ge 0'}</Tex>.</> : <>
          {k === 0 ? <Tex>{'|f(x)| = 0 \\iff f(x) = 0'}</Tex> : <Tex>{'|f(x)| = ' + tn(k) + ' \\iff f(x) = ' + tn(k) + '\\ \\text{ou}\\ f(x) = -' + tn(k)}</Tex>}.
          {' '}Número de soluções em [−5, 5]: <b>{sols.length}</b>{sols.length ? <> (<Tex>{sols.map((x) => 'x \\approx ' + tn(x, 3)).join(',\\ ')}</Tex>)</> : ''}.</>}</Out>
        <Out>Mova k e observe quando o número de soluções muda: isso acontece quando a reta y = k passa por um “bico” (zero de f) ou por um vértice refletido de |f(x)|.</Out>
      </>}
    </Widget>
  );
}

export default { VennOperacoes, TabelaVerdade, NegacaoQuantificadores, DizimaFracao, DensidadeRacionais, RetaIntervalos, ValorAbsoluto, AproximaRaiz, DiagramaFlechas, ComposicaoInversa, AfimInterativa, AcrescimosAfim, QuadraticaInterativa, OtimizacaoRetangulo, PolinomioRaizes, BriotRuffini, ExpLogEspelho, CrescimentoExponencial, PropriedadesLog, CirculoTrigonometrico, EquacaoTrigonometrica, TransformacoesGrafico, ModularPartes };
