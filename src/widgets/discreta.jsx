// Widgets interativos de Matemática Discreta (MA12).
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Widget, Slider, NumIn, Btn, Row, Out, Chip, Tex } from './kit.jsx';
import { binom, fact } from '../lib/math.js';

// ---------------------------------------------------------------- utilidades
const PEN = 'var(--pen, var(--bad))';
const fmt = (x, c = 4) => {
  if (typeof x !== 'number' || !isFinite(x)) return '—';
  const r = Math.round(x * 10 ** c) / 10 ** c;
  return r.toLocaleString('pt-BR', { maximumFractionDigits: c });
};
const money = (x) => 'R$ ' + (isFinite(x) ? x : 0).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const pct = (x, c = 2) => fmt(100 * x, c) + '%';
const texNum = (x, c = 4) => {
  const r = Math.round(x * 10 ** c) / 10 ** c;
  return String(r).replace('.', '{,}');
};
const th = { padding: '4px 8px', borderBottom: '1px solid var(--line, var(--muted))', textAlign: 'right', fontWeight: 600, whiteSpace: 'nowrap' };
const td = { padding: '3px 8px', textAlign: 'right', whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums' };
const tableWrap = { overflowX: 'auto', maxWidth: '100%' };
const svgText = { fill: 'currentColor', fontSize: 12 };

function Tabela({ cab, linhas, destaque }) {
  return (
    <div style={tableWrap}>
      <table style={{ borderCollapse: 'collapse', fontSize: 13 }}>
        <thead><tr>{cab.map((c, i) => <th key={i} style={th}>{c}</th>)}</tr></thead>
        <tbody>
          {linhas.map((l, i) => (
            <tr key={i} style={destaque && destaque(i) ? { background: 'color-mix(in srgb, var(--accent-2) 30%, transparent)' } : undefined}>
              {l.map((c, j) => <td key={j} style={td}>{c}</td>)}
            </tr>))}
        </tbody>
      </table>
    </div>
  );
}

function Sel({ label, value, onChange, opcoes }) {
  return (
    <label className="wg-num">
      {label && <span>{label}</span>}
      <select value={value} onChange={(e) => onChange(e.target.value)}
        style={{ padding: '4px 6px', borderRadius: 4, background: 'var(--card)', color: 'var(--ink)', border: '1px solid var(--line, var(--muted))' }}>
        {opcoes.map((o) => <option key={o.v} value={o.v}>{o.t}</option>)}
      </select>
    </label>
  );
}

function Toggle({ label, value, onChange }) {
  return (
    <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6, cursor: 'pointer', fontSize: 14 }}>
      <input type="checkbox" checked={value} onChange={(e) => onChange(e.target.checked)} /> {label}
    </label>
  );
}

function niceStep(span, target = 5) {
  if (!(span > 0)) return 1;
  const raw = span / target, p = 10 ** Math.floor(Math.log10(raw));
  for (const m of [1, 2, 2.5, 5, 10]) if (raw <= m * p + 1e-12) return m * p;
  return 10 * p;
}

// Gráfico simples: barras e linhas em coordenadas do problema.
function Chart({ width = 540, height = 260, xmin = 0, xmax = 10, ymin = 0, ymax = 10, lines = [], bars = [], hlines = [],
  dots = [], barW = 0.7, xstep, yfmt = (y) => fmt(y, 3), xfmt = (x) => fmt(x, 2) }) {
  if (!(ymax > ymin)) ymax = ymin + 1;
  if (!(xmax > xmin)) xmax = xmin + 1;
  const pad = { l: 52, r: 12, t: 12, b: 26 };
  const W = width - pad.l - pad.r, H = height - pad.t - pad.b;
  const sx = (x) => pad.l + ((x - xmin) / (xmax - xmin)) * W;
  const sy = (y) => pad.t + H - ((y - ymin) / (ymax - ymin)) * H;
  const ys = niceStep(ymax - ymin), yt = [];
  for (let y = Math.ceil(ymin / ys) * ys; y <= ymax + 1e-9 && yt.length < 30; y += ys) yt.push(+y.toFixed(10));
  const xs = xstep || Math.max(1, niceStep(xmax - xmin, 10)), xt = [];
  for (let x = Math.ceil(xmin / xs) * xs; x <= xmax + 1e-9 && xt.length < 40; x += xs) xt.push(+x.toFixed(10));
  const clampY = (y) => Math.max(ymin, Math.min(ymax, y));
  const y0 = clampY(0);
  return (
    <svg viewBox={`0 0 ${width} ${height}`} style={{ width: '100%', maxWidth: width, display: 'block' }}>
      {yt.map((y) => (
        <g key={'y' + y}>
          <line x1={pad.l} x2={width - pad.r} y1={sy(y)} y2={sy(y)} stroke="var(--line, var(--muted))" strokeOpacity="0.6" />
          <text x={pad.l - 6} y={sy(y) + 4} textAnchor="end" style={{ ...svgText, fontSize: 11 }}>{yfmt(y)}</text>
        </g>))}
      {xt.map((x) => <text key={'x' + x} x={sx(x)} y={height - 8} textAnchor="middle" style={{ ...svgText, fontSize: 11 }}>{xfmt(x)}</text>)}
      <line x1={pad.l} x2={width - pad.r} y1={sy(y0)} y2={sy(y0)} stroke="var(--ink-2)" />
      <line x1={pad.l} x2={pad.l} y1={pad.t} y2={pad.t + H} stroke="var(--ink-2)" />
      {bars.map((b, i) => {
        const w = (barW / (xmax - xmin)) * W, yy = clampY(b.y);
        return <rect key={'b' + i} x={sx(b.x) - w / 2} width={w} y={Math.min(sy(yy), sy(y0))} height={Math.abs(sy(yy) - sy(y0))}
          fill={b.color || 'var(--accent)'} opacity={b.opacity ?? 0.85}><title>{b.title || ''}</title></rect>;
      })}
      {hlines.map((h, i) => (
        <g key={'h' + i}>
          <line x1={pad.l} x2={width - pad.r} y1={sy(h.y)} y2={sy(h.y)} stroke={h.color || PEN} strokeDasharray="6 4" strokeWidth="1.6" />
          {h.label && <text x={width - pad.r - 4} y={sy(h.y) - 5} textAnchor="end" style={{ ...svgText, fill: h.color || PEN }}>{h.label}</text>}
        </g>))}
      {lines.map((l, i) => (
        <polyline key={'l' + i} fill="none" stroke={l.color || 'var(--accent)'} strokeWidth={l.width || 2.2}
          strokeDasharray={l.dash ? '6 4' : undefined} points={l.pts.filter((p) => isFinite(p[1])).map(([x, y]) => sx(x) + ',' + sy(clampY(y))).join(' ')} />))}
      {dots.map((d, i) => d.y >= ymin && d.y <= ymax && (
        <circle key={'d' + i} cx={sx(d.x)} cy={sy(d.y)} r={d.r || 3.5} fill={d.color || 'var(--accent)'} stroke="var(--card)" strokeWidth="1.5" />))}
    </svg>
  );
}

// ======================================================= M1 — INDUÇÃO
function DominoInducao({ n = 10 }) {
  const N = Math.max(4, Math.min(16, n));
  const [base, setBase] = useState(true);
  const [passo, setPasso] = useState(true);
  const [falha, setFalha] = useState(0); // 0 = passo vale sempre; k = passo falha de k para k+1
  const [caidos, setCaidos] = useState(0);
  const [rodando, setRodando] = useState(false);
  const alvo = !base ? 0 : !passo ? 1 : falha ? falha : N;
  useEffect(() => { setCaidos(0); setRodando(false); }, [base, passo, falha]);
  useEffect(() => {
    if (!rodando) return undefined;
    if (caidos >= alvo) { setRodando(false); return undefined; }
    const t = setTimeout(() => setCaidos((c) => c + 1), caidos === 0 ? 120 : 230);
    return () => clearTimeout(t);
  }, [rodando, caidos, alvo]);
  const gapX = (i) => 24 + i * 40 + (falha && i >= falha ? 34 : 0);
  const W = gapX(N - 1) + 60, top = 26, hgt = 74, wid = 12;
  let msg, tone = 'info';
  if (rodando) msg = 'Caindo...';
  else if (caidos === 0 && !base) { msg = 'Ninguém empurrou a primeira peça: sem a BASE, nada garante que alguma P(n) seja verdadeira.'; tone = 'bad'; }
  else if (caidos === 0) msg = 'Clique em "Empurrar a 1ª peça".';
  else if (!passo) { msg = 'Só a primeira caiu: sem o PASSO P(k) ⇒ P(k+1), a queda de uma peça não derruba a seguinte.'; tone = 'bad'; }
  else if (falha) { msg = `Caíram só P(1), …, P(${falha}). O passo falhou de ${falha} para ${falha + 1}: o passo precisa valer para TODO k ≥ 1.`; tone = 'bad'; }
  else { msg = `Todas as ${N} peças caíram (e cairiam infinitas): base + passo ⇒ P(n) vale para todo n ≥ 1.`; tone = 'ok'; }
  return (
    <Widget title="O efeito dominó da indução" hint="Ligue/desligue a base e o passo, ou crie uma falha no passo. Depois empurre a primeira peça." wide>
      <Row>
        <Toggle label="Base: P(1) é verdadeira" value={base} onChange={setBase} />
        <Toggle label="Passo: P(k) ⇒ P(k+1)" value={passo} onChange={setPasso} />
      </Row>
      {passo && <Slider label="Falha no passo após a peça" value={falha} onChange={setFalha} min={0} max={N - 1}
        fmt={(v) => (v === 0 ? 'nenhuma' : `k = ${v}`)} />}
      <div style={{ overflowX: 'auto' }}>
        <svg viewBox={`0 0 ${W} ${top + hgt + 30}`} style={{ width: '100%', minWidth: 420, display: 'block' }}>
          <line x1="0" x2={W} y1={top + hgt} y2={top + hgt} stroke="var(--ink-2)" strokeWidth="2" />
          {falha > 0 && passo && <text x={gapX(falha) - 26} y={top + 14} style={{ ...svgText, fill: PEN, fontSize: 18 }}>×</text>}
          {Array.from({ length: N }, (_, i) => {
            const x = gapX(i), down = i < caidos;
            return (
              <g key={i}>
                <rect x={x} y={top} width={wid} height={hgt} rx="1"
                  fill={down ? 'var(--accent)' : 'var(--card)'} stroke="var(--accent)" strokeWidth="1.5"
                  style={{ transformOrigin: `${x + wid}px ${top + hgt}px`, transform: down ? 'rotate(62deg)' : 'none', transition: 'transform .22s ease-in' }} />
                <text x={x + wid / 2} y={top + hgt + 18} textAnchor="middle" style={{ ...svgText, fontSize: 11 }}>{'P(' + (i + 1) + ')'}</text>
              </g>);
          })}
          <text x={W - 22} y={top + hgt / 2} style={{ ...svgText, fontSize: 18 }}>…</text>
        </svg>
      </div>
      <Row>
        <Btn kind="primary" onClick={() => { setCaidos(0); setRodando(true); }}>Empurrar a 1ª peça</Btn>
        <Btn onClick={() => { setCaidos(0); setRodando(false); }}>Levantar tudo</Btn>
      </Row>
      <Out tone={tone}>{msg}</Out>
    </Widget>
  );
}

const PROPOSICOES = [
  { id: 'impares', nome: 'Soma dos ímpares', n0: 1, enun: '1+3+5+\\cdots+(2n-1)=n^2', tipo: '=',
    lhs: (n) => n * n, rhs: (n) => n * n,
    passo: ['\\underbrace{1+3+\\cdots+(2k-1)}_{=\\,k^2\\ \\text{(hipótese)}}+(2k+1)', '=k^2+2k+1', '=(k+1)^2 \\checkmark'] },
  { id: 'gauss', nome: 'Soma 1 + 2 + … + n', n0: 1, enun: '1+2+\\cdots+n=\\frac{n(n+1)}{2}', tipo: '=',
    lhs: (n) => (n * (n + 1)) / 2, rhs: (n) => (n * (n + 1)) / 2,
    passo: ['\\underbrace{1+\\cdots+k}_{=\\,k(k+1)/2}+(k+1)', '=\\frac{k(k+1)+2(k+1)}{2}', '=\\frac{(k+1)(k+2)}{2} \\checkmark'] },
  { id: 'quadrados', nome: 'Soma dos quadrados', n0: 1, enun: '1^2+2^2+\\cdots+n^2=\\frac{n(n+1)(2n+1)}{6}', tipo: '=',
    lhs: (n) => (n * (n + 1) * (2 * n + 1)) / 6, rhs: (n) => (n * (n + 1) * (2 * n + 1)) / 6,
    passo: ['\\frac{k(k+1)(2k+1)}{6}+(k+1)^2', '=\\frac{(k+1)\\,[k(2k+1)+6(k+1)]}{6}=\\frac{(k+1)(2k^2+7k+6)}{6}', '=\\frac{(k+1)(k+2)(2k+3)}{6} \\checkmark'] },
  { id: 'pot2', nome: '2ⁿ > n² (n ≥ 5)', n0: 5, enun: '2^n>n^2 \\text{ para } n\\ge 5', tipo: '>',
    lhs: (n) => 2 ** n, rhs: (n) => n * n,
    passo: ['2^{k+1}=2\\cdot 2^k>2k^2 \\quad\\text{(hipótese)}', '=k^2+k^2>k^2+2k+1 \\quad(\\text{pois } k^2-2k-1>0 \\text{ para } k\\ge 3)', '=(k+1)^2 \\checkmark'] },
  { id: 'div6', nome: '6 divide n³ − n', n0: 1, enun: '6 \\mid n^3-n', tipo: 'div',
    lhs: (n) => n ** 3 - n, rhs: () => 6,
    passo: ['(k+1)^3-(k+1)=k^3+3k^2+2k', '=(k^3-k)+3k(k+1)', '6\\mid k^3-k \\text{ (hipótese) e } 6 \\mid 3k(k+1) \\text{ (}k(k+1)\\text{ é par)} \\checkmark'] },
  { id: 'fat', nome: 'n! > 2ⁿ (n ≥ 4)', n0: 4, enun: 'n!>2^n \\text{ para } n\\ge 4', tipo: '>',
    lhs: (n) => fact(n), rhs: (n) => 2 ** n,
    passo: ['(k+1)!=(k+1)\\cdot k!>(k+1)\\cdot 2^k \\quad\\text{(hipótese)}', '>2\\cdot 2^k \\quad(\\text{pois } k+1>2)', '=2^{k+1} \\checkmark'] },
];

function VerificadorInducao() {
  const [pid, setPid] = useState('impares');
  const [N, setN] = useState(8);
  const P = PROPOSICOES.find((p) => p.id === pid);
  const ok = (n) => (P.tipo === '=' ? P.lhs(n) === P.rhs(n) : P.tipo === '>' ? P.lhs(n) > P.rhs(n) : P.lhs(n) % 6 === 0);
  const linhas = Array.from({ length: N }, (_, i) => {
    const n = i + 1;
    return [n, fmt(P.lhs(n), 0), P.tipo === 'div' ? (P.lhs(n) % 6 === 0 ? `= 6 · ${P.lhs(n) / 6}` : 'não') : fmt(P.rhs(n), 0),
      ok(n) ? 'sim' : 'não', n < P.n0 ? '(antes de n₀)' : ''];
  });
  const cab = P.tipo === 'div' ? ['n', 'n³ − n', 'múltiplo de 6?', 'vale?', ''] : ['n', 'lado esquerdo', 'lado direito', 'vale?', ''];
  return (
    <Widget title="Laboratório de indução" hint="Escolha uma proposição, teste casos e veja o passo de indução escrito." wide>
      <Row>
        <Sel label="Proposição" value={pid} onChange={setPid} opcoes={PROPOSICOES.map((p) => ({ v: p.id, t: p.nome }))} />
        <Slider label="testar até n =" value={N} onChange={setN} min={3} max={14} />
      </Row>
      <Out><Tex>{'P(n):\\ ' + P.enun}</Tex></Out>
      <Tabela cab={cab} linhas={linhas} destaque={(i) => i + 1 === P.n0} />
      <div style={{ marginTop: 8 }}>
        <b>Base</b> (n = {P.n0}): {ok(P.n0) ? 'verdadeira.' : 'falsa.'}{P.n0 > 1 && ' Repare que para n < ' + P.n0 + ' a afirmação pode falhar; por isso a indução começa em n₀ = ' + P.n0 + '.'}
      </div>
      <div style={{ marginTop: 6 }}><b>Passo</b> (supondo P(k) verdadeira, mostrar P(k+1)):</div>
      <div style={{ overflowX: 'auto', padding: '4px 0' }}>
        {P.passo.map((l, i) => <div key={i} style={{ margin: '4px 0' }}><Tex>{l}</Tex></div>)}
      </div>
      <Out tone="ok">Testar casos convence, mas não prova: a tabela é finita. Quem garante todos os n é a base junto com o passo.</Out>
    </Widget>
  );
}

// ======================================================= M2 — PA
function PAVisual({ a1 = 2, r = 3, n = 8 }) {
  const [A, setA] = useState(a1);
  const [R, setR] = useState(r);
  const [N, setN] = useState(n);
  const [gauss, setGauss] = useState(false);
  const termos = Array.from({ length: N }, (_, i) => A + i * R);
  const an = termos[N - 1], S = (N * (A + an)) / 2;
  const temNeg = termos.some((t) => t < 0);
  const ymax = Math.max(1, ...(gauss && !temNeg ? [A + an] : termos.map(Math.abs)));
  const ymin = gauss && !temNeg ? 0 : Math.min(0, ...termos);
  const W = 540, H = 240, pl = 40, pb = 24, bw = (W - pl - 10) / N;
  const sy = (y) => 10 + (H - pb - 10) * (1 - (y - ymin) / (ymax - ymin || 1));
  return (
    <Widget title="PA: termos, termo geral e a soma de Gauss" hint="Mude a₁, r e n. Ative o truque de Gauss: uma cópia invertida completa um retângulo." wide>
      <Row>
        <Slider label="a₁" value={A} onChange={setA} min={-10} max={20} />
        <Slider label="r" value={R} onChange={setR} min={-6} max={10} />
        <Slider label="n" value={N} onChange={setN} min={1} max={20} />
        <Toggle label="Truque de Gauss" value={gauss} onChange={setGauss} />
      </Row>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', maxWidth: W, display: 'block' }}>
        <line x1={pl} x2={W - 10} y1={sy(0)} y2={sy(0)} stroke="var(--ink-2)" />
        {termos.map((t, i) => {
          const x = pl + i * bw + 2;
          const rev = termos[N - 1 - i];
          return (
            <g key={i}>
              <rect x={x} width={bw - 4} y={Math.min(sy(t), sy(0))} height={Math.abs(sy(t) - sy(0))} fill="var(--accent)" opacity="0.85" />
              {gauss && !temNeg && <rect x={x} width={bw - 4} y={sy(t + rev)} height={sy(t) - sy(t + rev)} fill="var(--accent-2)" opacity="0.7" />}
              {bw > 18 && <text x={x + (bw - 4) / 2} y={Math.min(sy(t), sy(0)) - 3} textAnchor="middle" style={{ ...svgText, fontSize: 10 }}>{t}</text>}
              {bw > 18 && <text x={x + (bw - 4) / 2} y={H - 6} textAnchor="middle" style={{ ...svgText, fontSize: 10 }}>{'a' + (i + 1)}</text>}
            </g>);
        })}
        {gauss && !temNeg && <line x1={pl} x2={W - 10} y1={sy(A + an)} y2={sy(A + an)} stroke={PEN} strokeDasharray="5 4" />}
      </svg>
      <Out>
        <Tex>{`a_n=a_1+(n-1)r \\Rightarrow a_{${N}}=${A}+${N - 1}\\cdot(${R})=${an}`}</Tex>
      </Out>
      {gauss && !temNeg && <Out tone="ok"><Tex>{`2S_{${N}}=\\underbrace{(a_1+a_n)+\\cdots+(a_n+a_1)}_{${N}\\text{ colunas de altura } ${A + an}} \\Rightarrow S_{${N}}=\\frac{${N}\\cdot ${A + an}}{2}=${texNum(S)}`}</Tex></Out>}
      {gauss && temNeg && <Out tone="bad">Há termos negativos: o desenho do retângulo fica confuso, mas a conta 2S = n(a₁ + aₙ) continua valendo.</Out>}
      {!gauss && <Out><Tex>{`S_{${N}}=\\frac{(a_1+a_n)\\,n}{2}=\\frac{(${A}+${an})\\cdot ${N}}{2}=${texNum(S)}`}</Tex></Out>}
    </Widget>
  );
}

const SEQ_PRESETS = {
  quad: { t: 'n²', f: (n) => n * n },
  cubo: { t: 'n³', f: (n) => n ** 3 },
  tri: { t: 'triangulares n(n+1)/2', f: (n) => (n * (n + 1)) / 2 },
  tetra: { t: 'tetraédricos n(n+1)(n+2)/6', f: (n) => (n * (n + 1) * (n + 2)) / 6 },
  pa: { t: 'PA 3n + 2', f: (n) => 3 * n + 2 },
  poly: { t: '2n² − 3n + 5', f: (n) => 2 * n * n - 3 * n + 5 },
  exp: { t: '2ⁿ (não é polinomial)', f: (n) => 2 ** n },
};

function TabelaDiferencas() {
  const [preset, setPreset] = useState('quad');
  const [texto, setTexto] = useState('');
  const [prever, setPrever] = useState(2);
  const seq = useMemo(() => {
    if (preset === 'custom') {
      const v = texto.split(/[;,\s]+/).filter((s) => s !== '').map(Number).filter((x) => Number.isFinite(x));
      return v.slice(0, 12);
    }
    return Array.from({ length: 8 }, (_, i) => SEQ_PRESETS[preset].f(i + 1));
  }, [preset, texto]);
  const linhas = useMemo(() => {
    const L = [seq];
    while (L[L.length - 1].length > 1 && L.length < 8) {
      const u = L[L.length - 1];
      const d = u.slice(1).map((x, i) => x - u[i]);
      L.push(d);
      if (d.every((x) => x === d[0]) && d.length >= 2) break;
    }
    return L;
  }, [seq]);
  const ult = linhas[linhas.length - 1];
  const constante = linhas.length > 1 && ult.length >= 2 && ult.every((x) => x === ult[0]);
  const grau = constante ? (ult[0] === 0 ? linhas.length - 2 : linhas.length - 1) : null;
  const estendida = useMemo(() => {
    if (!constante) return null;
    const L = linhas.map((l) => l.slice());
    for (let s = 0; s < prever; s++) {
      L[L.length - 1].push(L[L.length - 1][0]);
      for (let j = L.length - 2; j >= 0; j--) L[j].push(L[j][L[j].length - 1] + L[j + 1][L[j + 1].length - 1]);
    }
    return L;
  }, [linhas, constante, prever]);
  const mostrar = estendida || linhas;
  const cell = (v, novo, i) => (
    <span key={i} style={{ display: 'inline-block', minWidth: 44, textAlign: 'center', padding: '3px 4px', margin: '0 2px', borderRadius: 3,
      border: '1px solid var(--line, var(--muted))',
      background: novo ? 'color-mix(in srgb, var(--accent-2) 40%, transparent)' : 'var(--card)',
      fontVariantNumeric: 'tabular-nums' }}>{v}</span>);
  return (
    <Widget title="Tabela de diferenças" hint="Subtraia termos vizinhos repetidamente. Se a linha k fica constante, o termo geral é um polinômio de grau k." wide>
      <Row>
        <Sel label="Sequência" value={preset} onChange={setPreset}
          opcoes={[...Object.entries(SEQ_PRESETS).map(([v, o]) => ({ v, t: o.t })), { v: 'custom', t: 'digitar…' }]} />
        {preset === 'custom' && (
          <label className="wg-num"><span>termos</span>
            <input value={texto} onChange={(e) => setTexto(e.target.value)} placeholder="ex.: 1, 5, 14, 30, 55" style={{ width: 200 }} /></label>)}
        {constante && <Slider label="prever próximos" value={prever} onChange={setPrever} min={0} max={4} />}
      </Row>
      <div style={{ overflowX: 'auto', margin: '8px 0' }}>
        {mostrar.map((l, k) => (
          <div key={k} style={{ whiteSpace: 'nowrap', margin: '4px 0', paddingLeft: k * 24 }}>
            <span style={{ display: 'inline-block', width: 70, color: 'var(--ink-2)', fontSize: 12 }}>{k === 0 ? 'termos' : `Δ${k > 1 ? '^' + k : ''}`}</span>
            {l.map((v, i) => cell(v, i >= linhas[k].length, i))}
          </div>))}
      </div>
      {seq.length < 3 && <Out tone="bad">Digite pelo menos 3 termos.</Out>}
      {seq.length >= 3 && constante && (
        <Out tone="ok">A {linhas.length - 1}ª diferença é constante ({ult[0]}), logo o termo geral é um polinômio de grau {grau} em n
          (PA de ordem {grau}). {prever > 0 && 'Os números destacados foram previstos "subindo a escada": constante, depois diferenças, depois termos.'}</Out>)}
      {seq.length >= 3 && !constante && (
        <Out tone="bad">Nenhuma linha ficou constante com os termos disponíveis. Para 2ⁿ isso nunca acontece: as diferenças de 2ⁿ são o próprio 2ⁿ.</Out>)}
    </Widget>
  );
}

// ======================================================= M3 — PG
function PGVisual({ a1 = 1, q = 2, n = 8 }) {
  const [A, setA] = useState(a1);
  const [Q, setQ] = useState(q);
  const [N, setN] = useState(n);
  const Qr = Math.round(Q * 10) / 10;
  const termos = Array.from({ length: N }, (_, i) => A * Qr ** i);
  const parciais = termos.reduce((acc, t) => { acc.push((acc.length ? acc[acc.length - 1] : 0) + t); return acc; }, []);
  const S = Qr === 1 ? N * A : (A * (Qr ** N - 1)) / (Qr - 1);
  const converge = Math.abs(Qr) < 1;
  const lim = converge ? A / (1 - Qr) : null;
  const mx = Math.max(...termos.map(Math.abs), 1e-9);
  const mxS = Math.max(...parciais.map(Math.abs), lim !== null ? Math.abs(lim) : 0, 1e-9);
  const negS = parciais.some((s) => s < 0) || (lim !== null && lim < 0);
  return (
    <Widget title="PG: termos que se multiplicam" hint="Mude a₁, a razão q e n. Com |q| < 1 as somas parciais se aproximam de a₁/(1 − q)." wide>
      <Row>
        <Slider label="a₁" value={A} onChange={setA} min={-5} max={10} />
        <Slider label="q" value={Qr} onChange={setQ} min={-2} max={3} step={0.1} fmt={(v) => fmt(v, 1)} />
        <Slider label="n" value={N} onChange={setN} min={1} max={15} />
      </Row>
      <div style={{ fontSize: 13, color: 'var(--ink-2)' }}>Termos aₖ = a₁·q^(k−1)</div>
      <Chart xmin={0.3} xmax={N + 0.7} ymin={Math.min(0, -mx)} ymax={mx} height={200} xstep={N > 10 ? 2 : 1}
        bars={termos.map((t, i) => ({ x: i + 1, y: t, color: t < 0 ? PEN : 'var(--accent)', title: fmt(t) }))} />
      <div style={{ fontSize: 13, color: 'var(--ink-2)' }}>Somas parciais Sₖ = a₁ + … + aₖ</div>
      <Chart xmin={0.3} xmax={N + 0.7} ymin={negS ? -mxS * 1.05 : 0} ymax={mxS * 1.05} height={180}
        xstep={N > 10 ? 2 : 1}
        bars={parciais.map((s, i) => ({ x: i + 1, y: s, color: 'var(--accent-2)', title: fmt(s) }))}
        hlines={lim !== null ? [{ y: lim, label: 'limite a₁/(1−q) = ' + fmt(lim) }] : []} />
      <Out>
        <Tex>{`a_{${N}}=${A}\\cdot(${texNum(Qr, 1)})^{${N - 1}}\\approx ${texNum(termos[N - 1])}`}</Tex>{'  ·  '}
        <Tex>{Qr === 1 ? `S_{${N}}=n\\,a_1=${texNum(S)}` : `S_{${N}}=a_1\\frac{q^{n}-1}{q-1}\\approx ${texNum(S)}`}</Tex>
      </Out>
      {converge && A !== 0 && <Out tone="ok">Como |q| &lt; 1, qⁿ → 0 e a soma infinita vale a₁/(1 − q) = {fmt(lim)}. Faltam {fmt(Math.abs(lim - S))} para chegar lá.</Out>}
      {!converge && Qr !== 1 && Qr !== -1 && <Out tone="bad">Com |q| &gt; 1 os termos crescem em módulo: a soma infinita não existe (diverge).</Out>}
      {Qr === -1 && <Out tone="bad">Com q = −1 as somas parciais oscilam entre {fmt(A)} e 0: não convergem.</Out>}
    </Widget>
  );
}

function QuadradoInfinito() {
  const [k, setK] = useState(4);
  const L = 260;
  const pecas = [];
  let x = 0, y = 0, w = L, h = L;
  for (let i = 1; i <= 14; i++) {
    let p;
    if (i % 2 === 1) { p = { x, y, w: w / 2, h }; x += w / 2; w /= 2; }
    else { p = { x, y, w, h: h / 2 }; y += h / 2; h /= 2; }
    pecas.push(p);
  }
  const soma = 1 - 1 / 2 ** k;
  return (
    <Widget title="Somando metades: 1/2 + 1/4 + 1/8 + … = 1" hint="Cada nova peça tem metade da área da anterior. Quanto falta para encher o quadrado?">
      <Slider label="peças" value={k} onChange={setK} min={1} max={14} />
      <svg viewBox={`-4 -4 ${L + 8} ${L + 8}`} style={{ width: '100%', maxWidth: 300, display: 'block', margin: '0 auto' }}>
        <rect x="0" y="0" width={L} height={L} fill="none" stroke="currentColor" strokeWidth="2" />
        {pecas.slice(0, k).map((p, i) => (
          <g key={i}>
            <rect x={p.x} y={p.y} width={p.w} height={p.h} fill={i % 2 ? 'var(--accent-2)' : 'var(--accent)'} opacity={0.35 + 0.5 * (1 - i / 14)} stroke="var(--card)" strokeWidth="1.5" />
            {i < 5 && <text x={p.x + p.w / 2} y={p.y + p.h / 2 + 5} textAnchor="middle" style={{ ...svgText, fontSize: 15 - i * 1.5 }}>{'1/' + 2 ** (i + 1)}</text>}
          </g>))}
      </svg>
      <Out><Tex>{`S_{${k}}=\\frac{1}{2}+\\frac{1}{4}+\\cdots+\\frac{1}{2^{${k}}}=1-\\frac{1}{2^{${k}}}=\\frac{${2 ** k - 1}}{${2 ** k}}\\approx ${texNum(soma, 6)}`}</Tex></Out>
      <Out tone="ok">Falta sempre exatamente uma peça do tamanho da última (1/{2 ** k}). Como esse resto tende a 0, a soma infinita vale 1 = a₁/(1 − q) = (1/2)/(1 − 1/2).</Out>
    </Widget>
  );
}

// ======================================================= M4 — FINANCEIRA
function JurosComparador({ C = 1000, i = 10, n = 10 }) {
  const [cap, setCap] = useState(C);
  const [taxa, setTaxa] = useState(i);
  const [per, setPer] = useState(n);
  const r = taxa / 100;
  const simples = (t) => cap * (1 + r * t), comp = (t) => cap * (1 + r) ** t;
  const ymax = comp(per) * 1.05;
  const pts = (f) => Array.from({ length: 81 }, (_, k) => { const t = (per * k) / 80; return [t, f(t)]; });
  return (
    <Widget title="Juros simples × juros compostos" hint="Simples: juros sempre sobre o capital inicial (reta). Compostos: juros sobre o montante (exponencial)." wide>
      <Row>
        <Slider label="capital C" value={cap} onChange={setCap} min={100} max={10000} step={100} fmt={money} />
        <Slider label="taxa i (% por período)" value={taxa} onChange={setTaxa} min={1} max={30} />
        <Slider label="períodos" value={per} onChange={setPer} min={1} max={30} />
      </Row>
      <Chart xmin={0} xmax={per} ymin={0} ymax={ymax} height={240} yfmt={(y) => fmt(y, 0)}
        lines={[{ pts: pts(simples), color: 'var(--ink-2)', dash: true }, { pts: pts(comp), color: 'var(--accent)' }]}
        dots={Array.from({ length: per + 1 }, (_, t) => ({ x: t, y: comp(t), r: 3 }))} />
      <Row>
        <span style={{ fontSize: 13 }}>tracejado: simples, M = C(1 + i·n)</span>
        <span style={{ fontSize: 13, color: 'var(--accent)' }}>contínuo: compostos, M = C(1 + i)ⁿ</span>
      </Row>
      <Tabela cab={['n', 'simples', 'compostos', 'diferença']}
        linhas={Array.from({ length: Math.min(per, 12) + 1 }, (_, t) => {
          const tt = per <= 12 ? t : Math.round((t * per) / 12);
          return [tt, money(simples(tt)), money(comp(tt)), money(comp(tt) - simples(tt))];
        })} />
      <Out tone="ok">Em 1 período os dois regimes coincidem; depois disso os compostos rendem mais (para prazos menores que 1 período, os simples rendem mais).
        No fim: {money(comp(per))} contra {money(simples(per))}.</Out>
    </Widget>
  );
}

function LinhaDoTempo() {
  const [taxa, setTaxa] = useState(5);
  const [focal, setFocal] = useState(0);
  const [A, setA] = useState([1000, 0, 0, 0]);
  const [B, setB] = useState([0, 520, 540, 0]);
  const r = taxa / 100;
  const leva = (v, t) => v * (1 + r) ** (focal - t);
  const totA = A.reduce((s, v, t) => s + leva(v, t), 0), totB = B.reduce((s, v, t) => s + leva(v, t), 0);
  const W = 540, H = 150, x0 = 40, dx = (W - 80) / 3;
  const setVal = (arr, set, t) => (v) => { const c = arr.slice(); c[t] = v === '' ? 0 : v; set(c); };
  const fluxo = (arr, yBase, cor, dir) => arr.map((v, t) => v > 0 && (
    <g key={t}>
      <line x1={x0 + t * dx} x2={x0 + t * dx} y1={yBase} y2={yBase + dir * 34} stroke={cor} strokeWidth="2.5" markerEnd="url(#md-seta)" />
      <text x={x0 + t * dx + 4} y={yBase + dir * 44 + 4} style={{ ...svgText, fontSize: 11, fill: cor }}>{fmt(v, 0)}</text>
    </g>));
  return (
    <Widget title="Linha do tempo e equivalência de capitais" hint="Para comparar valores em datas diferentes, leve todos para a MESMA data focal: multiplique por (1+i) para avançar um período e divida para voltar." wide>
      <Row>
        <Slider label="taxa i (% por mês)" value={taxa} onChange={setTaxa} min={0} max={20} step={0.5} fmt={(v) => fmt(v, 1) + '%'} />
        <Slider label="data focal (mês)" value={focal} onChange={setFocal} min={0} max={3} />
      </Row>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', maxWidth: W, display: 'block' }}>
        <defs><marker id="md-seta" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="currentColor" /></marker></defs>
        <rect x={x0 + focal * dx - 14} y={6} width={28} height={H - 12} fill="var(--accent-2)" opacity="0.35" />
        <line x1={x0 - 10} x2={W - 20} y1={H / 2} y2={H / 2} stroke="currentColor" strokeWidth="2" />
        {[0, 1, 2, 3].map((t) => (
          <g key={t}>
            <line x1={x0 + t * dx} x2={x0 + t * dx} y1={H / 2 - 5} y2={H / 2 + 5} stroke="currentColor" strokeWidth="2" />
            <text x={x0 + t * dx - 4} y={H / 2 + 18} textAnchor="end" style={{ ...svgText, fontSize: 11 }}>{t}</text>
          </g>))}
        <text x={x0 + focal * dx} y={H - 2} textAnchor="middle" style={{ ...svgText, fontSize: 10 }}>focal</text>
        {fluxo(A, H / 2 - 4, 'var(--accent)', -1)}
        {fluxo(B, H / 2 + 4, PEN, 1)}
      </svg>
      <Row align="flex-start">
        <div>
          <b style={{ color: 'var(--accent)' }}>Plano A</b> (pagamentos por mês)
          <Row>{A.map((v, t) => <NumIn key={t} label={'m' + t} value={v} onChange={setVal(A, setA, t)} width={74} />)}</Row>
        </div>
        <div>
          <b style={{ color: PEN }}>Plano B</b>
          <Row>{B.map((v, t) => <NumIn key={t} label={'m' + t} value={v} onChange={setVal(B, setB, t)} width={74} />)}</Row>
        </div>
      </Row>
      <Tabela cab={['mês', 'A', `A levado ao mês ${focal}`, 'B', `B levado ao mês ${focal}`]}
        linhas={[0, 1, 2, 3].map((t) => [t, fmt(A[t], 2), fmt(leva(A[t], t), 2), fmt(B[t], 2), fmt(leva(B[t], t), 2)]).concat([['total', '', fmt(totA, 2), '', fmt(totB, 2)]])} />
      <Out tone={Math.abs(totA - totB) < 0.005 ? 'ok' : 'info'}>
        {Math.abs(totA - totB) < 0.005 ? 'Os planos são equivalentes a essa taxa.' : totA < totB ? 'Para quem paga, o plano A é mais barato (vale menos na data focal).' : 'Para quem paga, o plano B é mais barato (vale menos na data focal).'}
        {' '}Mude a data focal: os totais mudam, mas a razão A/B = {fmt(totB ? totA / totB : 0, 4)} não muda. A conclusão não depende da data escolhida.
      </Out>
    </Widget>
  );
}

function AmortizacaoPriceSAC() {
  const [pv, setPv] = useState(12000);
  const [taxa, setTaxa] = useState(2);
  const [n, setN] = useState(6);
  const [sist, setSist] = useState('price');
  const r = taxa / 100;
  const P = r === 0 ? pv / n : (pv * r) / (1 - (1 + r) ** -n);
  const linhas = [];
  let saldo = pv, totJ = 0, totP = 0;
  for (let k = 1; k <= n; k++) {
    const j = saldo * r;
    const amort = sist === 'price' ? P - j : pv / n;
    const parc = sist === 'price' ? P : amort + j;
    saldo -= amort; totJ += j; totP += parc;
    linhas.push([k, money(parc), money(j), money(amort), money(Math.abs(saldo) < 1e-6 ? 0 : saldo)]);
  }
  return (
    <Widget title="Sistemas de amortização: Price × SAC" hint="Em cada mês: juros = taxa × saldo devedor; amortização = prestação − juros; novo saldo = saldo − amortização." wide>
      <Row>
        <Slider label="valor financiado" value={pv} onChange={setPv} min={1000} max={100000} step={1000} fmt={money} />
        <Slider label="taxa (% a.m.)" value={taxa} onChange={setTaxa} min={0} max={10} step={0.5} fmt={(v) => fmt(v, 1) + '%'} />
        <Slider label="parcelas" value={n} onChange={setN} min={1} max={24} />
      </Row>
      <Row>
        <Chip on={sist === 'price'} onClick={() => setSist('price')}>Price (prestações iguais)</Chip>
        <Chip on={sist === 'sac'} onClick={() => setSist('sac')}>SAC (amortizações iguais)</Chip>
      </Row>
      {sist === 'price'
        ? <Out><Tex>{'P=PV\\cdot\\frac{i}{1-(1+i)^{-n}}'}</Tex> = {money(P)}</Out>
        : <Out>Amortização constante <Tex>{'A=PV/n'}</Tex> = {money(pv / n)}; a prestação cai {money((pv / n) * r)} a cada mês.</Out>}
      <Tabela cab={['mês', 'prestação', 'juros', 'amortização', 'saldo']} linhas={linhas} />
      <Out tone="ok">Total pago: {money(totP)}. Total de juros: {money(totJ)}.
        {sist === 'price' ? ' Compare com o SAC: no SAC paga-se menos juros no total, porque o saldo cai mais rápido no começo.' : ' No Price, as primeiras prestações são menores, mas o total de juros é maior.'}</Out>
    </Widget>
  );
}

// ======================================================= M5 — RECORRÊNCIAS 1ª ORDEM
function IteradorRecorrencia({ a = 2, b = 1, x0 = 0 }) {
  const [A, setA] = useState(a);
  const [B, setB] = useState(b);
  const [X0, setX0] = useState(x0);
  const [N, setN] = useState(10);
  const it = [X0];
  for (let k = 1; k <= N; k++) it.push(A * it[k - 1] + B);
  const L = A !== 1 ? B / (1 - A) : null;
  const formula = (k) => (A === 1 ? X0 + k * B : L + A ** k * (X0 - L));
  const formTex = A === 1
    ? `x_n=x_0+n\\,b=${X0}+(${B})\\,n`
    : `x_n=\\underbrace{${texNum(L)}}_{L=\\frac{b}{1-a}}+(${texNum(A, 1)})^n\\,(${X0}-(${texNum(L)}))`;
  const ys = it.filter(isFinite);
  const ymin = Math.min(0, ...ys), ymax = Math.max(1, ...ys);
  return (
    <Widget title="Iterando xₙ₊₁ = a·xₙ + b" hint="Veja a recorrência gerar os termos um a um e confira com a fórmula fechada xₙ = L + aⁿ(x₀ − L)." wide>
      <Row>
        <Slider label="a" value={A} onChange={setA} min={-3} max={3} step={0.5} fmt={(v) => fmt(v, 1)} />
        <Slider label="b" value={B} onChange={setB} min={-5} max={5} />
        <Slider label="x₀" value={X0} onChange={setX0} min={-5} max={5} />
        <Slider label="termos" value={N} onChange={setN} min={3} max={15} />
      </Row>
      <Out><Tex>{formTex}</Tex></Out>
      <Chart xmin={-0.5} xmax={N + 0.5} ymin={ymin} ymax={ymax * 1.05 + (ymax === ymin ? 1 : 0)} height={210}
        lines={[{ pts: it.map((y, k) => [k, y]), color: 'var(--accent)' }]}
        dots={it.map((y, k) => ({ x: k, y }))}
        hlines={L !== null && Math.abs(A) < 1 ? [{ y: L, label: 'ponto fixo L = ' + fmt(L) }] : []} />
      <Tabela cab={['n', 'pela recorrência', 'pela fórmula']}
        linhas={it.map((y, k) => [k, k === 0 ? fmt(y) : `${fmt(A, 1)}·(${fmt(it[k - 1])}) + (${B}) = ${fmt(y)}`, fmt(formula(k))])} />
      <Out tone="ok">
        {A === 1 ? 'Com a = 1 a recorrência é uma PA de razão b.'
          : B === 0 ? 'Com b = 0 a recorrência é uma PG de razão a.'
            : Math.abs(A) < 1 ? `Como |a| < 1, aⁿ → 0 e os termos se aproximam do ponto fixo L = ${fmt(L)} (a solução constante de x = ax + b).`
              : `Como |a| ≥ 1, o termo aⁿ(x₀ − L) domina${X0 === L ? '; mas aqui x₀ = L, então a sequência é constante.' : '.'}`}
      </Out>
    </Widget>
  );
}

function hanoiMoves(n, de, para, aux, out) {
  if (n === 0) return out;
  hanoiMoves(n - 1, de, aux, para, out);
  out.push([de, para]);
  hanoiMoves(n - 1, aux, para, de, out);
  return out;
}

function TorreHanoi({ discos = 3 }) {
  const [n, setN] = useState(Math.max(1, Math.min(7, discos)));
  const novo = (k) => [Array.from({ length: k }, (_, i) => k - i), [], []];
  const [pinos, setPinos] = useState(() => novo(n));
  const [sel, setSel] = useState(null);
  const [mov, setMov] = useState(0);
  const [auto, setAuto] = useState(null);
  const [aviso, setAviso] = useState('');
  const timer = useRef(null);
  const reset = (k = n) => { clearInterval(timer.current); setAuto(null); setPinos(novo(k)); setSel(null); setMov(0); setAviso(''); };
  useEffect(() => { reset(n); }, [n]); // eslint-disable-line
  useEffect(() => () => clearInterval(timer.current), []);
  const mover = (de, para) => {
    setPinos((p) => {
      const c = p.map((x) => x.slice());
      const d = c[de][c[de].length - 1];
      const topo = c[para][c[para].length - 1];
      if (d === undefined || (topo !== undefined && topo < d)) { setAviso('Movimento inválido: não se põe disco maior sobre menor.'); return p; }
      c[de].pop(); c[para].push(d); setMov((m) => m + 1); setAviso('');
      return c;
    });
  };
  const clicar = (i) => {
    if (auto) return;
    if (sel === null) { if (pinos[i].length) setSel(i); }
    else { if (sel !== i) mover(sel, i); setSel(null); }
  };
  const resolver = () => {
    reset(n);
    const lista = hanoiMoves(n, 0, 2, 1, []);
    let k = 0;
    setAuto(true);
    timer.current = setInterval(() => {
      if (k >= lista.length) { clearInterval(timer.current); setAuto(null); return; }
      const [de, para] = lista[k++];
      mover(de, para);
    }, Math.max(120, 700 - n * 80));
  };
  const W = 540, H = 200, base = 175, px = [100, 270, 440], maxW = 150;
  const fim = pinos[2].length === n;
  return (
    <Widget title="Torre de Hanói" hint="Clique num pino para pegar o disco do topo e noutro para soltá-lo. Leve tudo para o pino da direita." wide>
      <Row>
        <Slider label="discos" value={n} onChange={setN} min={1} max={7} />
        <Btn onClick={() => reset()}>Recomeçar</Btn>
        <Btn kind="primary" onClick={resolver} disabled={!!auto}>Resolver sozinho</Btn>
      </Row>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', maxWidth: W, display: 'block', cursor: auto ? 'default' : 'pointer' }}>
        <rect x="10" y={base} width={W - 20} height="8" rx="2" fill="var(--ink-2)" />
        {px.map((x, i) => (
          <g key={i} onClick={() => clicar(i)}>
            <rect x={x - 85} y="10" width="170" height={base} fill="transparent" />
            <rect x={x - 4} y="30" width="8" height={base - 30} rx="2" fill={sel === i ? PEN : 'var(--ink-2)'} />
            {pinos[i].map((d, h) => {
              const w = 30 + ((maxW - 30) * (d - 1)) / Math.max(1, 6);
              const lift = sel === i && h === pinos[i].length - 1 ? 14 : 0;
              return <rect key={d} x={x - w / 2} y={base - (h + 1) * 18 - lift} width={w} height="16" rx="3"
                fill={`color-mix(in srgb, var(--accent) ${30 + d * 10}%, var(--card))`} stroke="var(--accent)" />;
            })}
          </g>))}
      </svg>
      <Out tone={fim ? 'ok' : aviso ? 'bad' : 'info'}>
        {aviso || (fim ? `Concluído em ${mov} movimentos. O mínimo é 2^${n} − 1 = ${2 ** n - 1}.` : `Movimentos: ${mov}. Mínimo possível: 2^${n} − 1 = ${2 ** n - 1}.`)}
      </Out>
      <Out>Por que Hₙ = 2Hₙ₋₁ + 1? Para mover o maior disco, os {n - 1} de cima precisam estar no pino do meio (Hₙ₋₁ movimentos); depois vem 1 movimento do maior e mais Hₙ₋₁ para trazer os outros de volta por cima dele.</Out>
    </Widget>
  );
}

// ======================================================= M6 — RECORRÊNCIAS 2ª ORDEM
function Recorrencia2Ordem({ p = 1, q = 1, x0 = 0, x1 = 1 }) {
  const [P, setP] = useState(p);
  const [Q, setQ] = useState(q);
  const [X0, setX0] = useState(x0);
  const [X1, setX1] = useState(x1);
  const N = 12;
  const it = [X0, X1];
  for (let k = 2; k <= N; k++) it.push(P * it[k - 1] + Q * it[k - 2]);
  const D = P * P + 4 * Q;
  let formula, tex, caso;
  if (D > 0) {
    const r1 = (P + Math.sqrt(D)) / 2, r2 = (P - Math.sqrt(D)) / 2;
    const c2 = (X1 - r1 * X0) / (r2 - r1), c1 = X0 - c2;
    formula = (k) => c1 * r1 ** k + c2 * r2 ** k;
    caso = `Δ = p² + 4q = ${D} > 0: duas raízes reais distintas r₁ = ${fmt(r1)} e r₂ = ${fmt(r2)}.`;
    tex = `x_n=${texNum(c1)}\\cdot(${texNum(r1)})^n+(${texNum(c2)})\\cdot(${texNum(r2)})^n`;
  } else if (D === 0) {
    const r = P / 2;
    if (r === 0) { formula = (k) => (k === 0 ? X0 : k === 1 ? X1 : 0); tex = 'x_n=0 \\text{ para } n\\ge 2'; caso = 'p = q = 0: a sequência zera a partir de n = 2.'; }
    else {
      const c1 = X0, c2 = X1 / r - X0;
      formula = (k) => (c1 + c2 * k) * r ** k;
      caso = `Δ = 0: raiz dupla r = ${fmt(r)}. A segunda solução é n·rⁿ.`;
      tex = `x_n=(${texNum(c1)}+(${texNum(c2)})\\,n)\\cdot(${texNum(r)})^n`;
    }
  } else {
    const rho = Math.sqrt(-Q), th0 = Math.acos(P / (2 * rho));
    const A = X0, B = (X1 / rho - A * Math.cos(th0)) / Math.sin(th0);
    formula = (k) => rho ** k * (A * Math.cos(k * th0) + B * Math.sin(k * th0));
    caso = `Δ = ${D} < 0: raízes complexas ρ(cos θ ± i sen θ), com ρ = ${fmt(rho)} e θ ≈ ${fmt((th0 * 180) / Math.PI, 2)}°.`;
    tex = `x_n=(${texNum(rho)})^n\\,[${texNum(A)}\\cos(n\\theta)+(${texNum(B)})\\,\\mathrm{sen}(n\\theta)]`;
  }
  const ys = it.filter(isFinite);
  const big = Math.max(...ys.map(Math.abs));
  const sgn = (v) => (v < 0 ? '(' + v + ')' : String(v));
  return (
    <Widget title="Recorrência linear de 2ª ordem" hint="xₙ₊₂ = p·xₙ₊₁ + q·xₙ. Tente xₙ = rⁿ: aparece a equação característica r² = p·r + q." wide>
      <Row>
        <Slider label="p" value={P} onChange={setP} min={-6} max={6} />
        <Slider label="q" value={Q} onChange={setQ} min={-9} max={9} />
        <Slider label="x₀" value={X0} onChange={setX0} min={-5} max={5} />
        <Slider label="x₁" value={X1} onChange={setX1} min={-5} max={5} />
      </Row>
      <Out><Tex>{`x_{n+2}=${sgn(P)}\\,x_{n+1}+${sgn(Q)}\\,x_n \\quad\\leadsto\\quad r^2-${sgn(P)}\\,r-${sgn(Q)}=0`}</Tex></Out>
      <Out>{caso}</Out>
      <Out tone="ok"><Tex>{tex}</Tex></Out>
      {big < 1e6 && <Chart xmin={-0.5} xmax={N + 0.5} ymin={Math.min(0, ...ys)} ymax={Math.max(1, ...ys) * 1.05} height={190}
        lines={[{ pts: it.map((y, k) => [k, y]) }]} dots={it.map((y, k) => ({ x: k, y }))} />}
      <Tabela cab={['n', 'recorrência', 'fórmula fechada']} linhas={it.map((y, k) => [k, fmt(y, 4), fmt(formula(k), 4)])} />
      <Out>As constantes da fórmula saem das condições iniciais: impondo n = 0 e n = 1 obtém-se um sistema 2 × 2.</Out>
    </Widget>
  );
}

function FibonacciRetangulos() {
  const [n, setN] = useState(7);
  const F = [1, 1];
  for (let k = 2; k < 13; k++) F.push(F[k - 1] + F[k - 2]);
  const sq = [];
  let minx = 0, miny = 0, maxx = 1, maxy = 1;
  sq.push({ x: 0, y: 0, s: 1, d: 3 });
  for (let k = 1; k < n; k++) {
    const s = F[k], d = (k - 1) % 4;
    let x, y;
    if (d === 0) { x = maxx; y = miny; } else if (d === 1) { x = minx; y = miny - s; } else if (d === 2) { x = minx - s; y = miny; } else { x = minx; y = maxy; }
    sq.push({ x, y, s, d });
    minx = Math.min(minx, x); miny = Math.min(miny, y); maxx = Math.max(maxx, x + s); maxy = Math.max(maxy, y + s);
  }
  const arco = ({ x, y, s, d }) => {
    const pts = [[[x, y + s], [x + s, y]], [[x + s, y + s], [x, y]], [[x + s, y], [x, y + s]], [[x, y], [x + s, y + s]]][d];
    return `M ${pts[0][0]} ${pts[0][1]} A ${s} ${s} 0 0 0 ${pts[1][0]} ${pts[1][1]}`;
  };
  const w = maxx - minx, h = maxy - miny, somaQ = F.slice(0, n).reduce((a, b) => a + b * b, 0);
  const phi = (1 + Math.sqrt(5)) / 2;
  const M = Math.max(w, h);
  return (
    <Widget title="Retângulos de Fibonacci e a razão áurea" hint="Cada quadrado tem lado igual à soma dos lados dos dois anteriores. A área total revela uma identidade." wide>
      <Slider label="quadrados" value={n} onChange={setN} min={1} max={11} />
      <svg viewBox={`${minx - M * 0.02} ${miny - M * 0.02} ${w + M * 0.04} ${h + M * 0.04}`} style={{ width: '100%', maxWidth: 460, maxHeight: 320, display: 'block', margin: '0 auto' }}>
        {sq.map((q, i) => (
          <g key={i}>
            <rect x={q.x} y={q.y} width={q.s} height={q.s} fill={`color-mix(in srgb, var(--accent) ${8 + (i % 4) * 8}%, transparent)`}
              stroke="currentColor" strokeWidth={M / 300} />
            {q.s >= M / 14 && <text x={q.x + q.s / 2} y={q.y + q.s / 2} textAnchor="middle" dominantBaseline="middle"
              style={{ fill: 'currentColor', fontSize: M / 22 }}>{q.s}</text>}
          </g>))}
        {sq.map((q, i) => <path key={'a' + i} d={arco(q)} fill="none" stroke={PEN} strokeWidth={M / 160} />)}
      </svg>
      <Out>Retângulo {Math.min(w, h)} × {Math.max(w, h)} (Fₙ × Fₙ₊₁). Área = soma das áreas dos quadrados:</Out>
      <Out tone="ok"><Tex>{`${F.slice(0, n).map((x) => x + '^2').join('+')}=${somaQ}=${F[n - 1]}\\cdot ${F[n]}`}</Tex></Out>
      <Tabela cab={['k', 'Fₖ', 'Fₖ₊₁ / Fₖ', 'distância até φ']}
        linhas={F.slice(0, Math.max(n, 2)).map((f, k) => [k + 1, f, fmt(F[k + 1] / f, 6), fmt(Math.abs(F[k + 1] / f - phi), 6)])} />
      <Out>φ = (1 + √5)/2 ≈ 1,618034 é a raiz positiva de r² = r + 1, a equação característica de Fₙ₊₂ = Fₙ₊₁ + Fₙ.</Out>
    </Widget>
  );
}

// ======================================================= M7 — PRINCÍPIOS DE CONTAGEM
const ARV_PRESETS = {
  roupa: { nomes: ['Camisa', 'Calça', 'Sapato'], letras: ['C', 'P', 'S'], k: [3, 2, 2] },
  cardapio: { nomes: ['Entrada', 'Prato', 'Sobremesa'], letras: ['E', 'P', 'S'], k: [2, 3, 2] },
  moeda: { nomes: ['1ª moeda', '2ª moeda', '3ª moeda'], letras: ['', '', ''], k: [2, 2, 2], rot: ['K', 'C'] },
};
const CORES = ['Az', 'Vm', 'Vd', 'Am', 'Pr'];

function ArvoreDecisao() {
  const [modo, setModo] = useState('indep');
  const [preset, setPreset] = useState('roupa');
  const [ks, setKs] = useState(ARV_PRESETS.roupa.k);
  const [m, setM] = useState(4);
  const [etapas, setEtapas] = useState(3);
  useEffect(() => { setKs(ARV_PRESETS[preset].k.slice()); }, [preset]);
  const pr = ARV_PRESETS[preset];
  const contagens = modo === 'indep' ? ks : Array.from({ length: etapas }, (_, i) => m - i);
  const total = contagens.reduce((a, b) => a * b, 1);
  const folhas = [];
  const rec = (nivel, cam, usados) => {
    if (folhas.length > 400) return;
    if (nivel === contagens.length) { folhas.push(cam); return; }
    if (modo === 'indep') {
      for (let j = 0; j < contagens[nivel]; j++) rec(nivel + 1, [...cam, pr.rot ? pr.rot[j] : pr.letras[nivel] + (j + 1)], usados);
    } else {
      for (let j = 0; j < m; j++) if (!usados.includes(j)) rec(nivel + 1, [...cam, CORES[j]], [...usados, j]);
    }
  };
  rec(0, [], []);
  const desenhar = total <= 40;
  const L = contagens.length, rowH = 15, H = Math.max(80, folhas.length * rowH + 10), W = 540, colW = (W - 150) / L;
  const nos = [];
  if (desenhar) {
    for (let nivel = 1; nivel <= L; nivel++) {
      const grupos = new Map();
      folhas.forEach((f, i) => { const key = f.slice(0, nivel).join('|'); if (!grupos.has(key)) grupos.set(key, []); grupos.get(key).push(i); });
      for (const [key, idx] of grupos) {
        const y = 10 + ((idx[0] + idx[idx.length - 1]) / 2) * rowH + rowH / 2;
        const pai = nivel === 1 ? null : key.split('|').slice(0, -1).join('|');
        nos.push({ key, nivel, y, rot: key.split('|')[nivel - 1], pai });
      }
    }
  }
  const pos = new Map(nos.map((no) => [no.key, no]));
  const raizY = H / 2;
  return (
    <Widget title="Árvore de possibilidades" hint="Cada nível da árvore é uma etapa da decisão. O número de folhas é o produto das quantidades de opções." wide>
      <Row>
        <Chip on={modo === 'indep'} onClick={() => setModo('indep')}>Etapas independentes</Chip>
        <Chip on={modo === 'semrep'} onClick={() => setModo('semrep')}>Escolher cores sem repetir</Chip>
      </Row>
      {modo === 'indep' ? (
        <>
          <Row>
            <Sel label="Situação" value={preset} onChange={setPreset} opcoes={[{ v: 'roupa', t: 'Vestir-se' }, { v: 'cardapio', t: 'Cardápio' }, { v: 'moeda', t: 'Lançar moedas (K = cara, C = coroa)' }]} />
          </Row>
          {preset !== 'moeda' && <Row>{ks.map((k, i) => <Slider key={i} label={pr.nomes[i]} value={k} onChange={(v) => { const c = ks.slice(); c[i] = v; setKs(c); }} min={1} max={4} />)}</Row>}
        </>
      ) : (
        <Row>
          <Slider label="cores disponíveis" value={m} onChange={(v) => { setM(v); if (etapas > v) setEtapas(v); }} min={2} max={5} />
          <Slider label="faixas a pintar" value={etapas} onChange={setEtapas} min={1} max={Math.min(3, m)} />
        </Row>
      )}
      {desenhar ? (
        <div style={{ overflowX: 'auto' }}>
          <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', minWidth: 420, display: 'block' }}>
            <circle cx="16" cy={raizY} r="5" fill="var(--ink-2)" />
            {nos.map((no) => {
              const x = 16 + no.nivel * colW, px0 = 16 + (no.nivel - 1) * colW, py = no.pai ? pos.get(no.pai).y : raizY;
              return (
                <g key={no.key}>
                  <line x1={px0} y1={py} x2={x} y2={no.y} stroke="var(--accent)" strokeOpacity="0.7" />
                  <circle cx={x} cy={no.y} r="3.5" fill="var(--accent)" />
                  <text x={x + 5} y={no.y - 3} style={{ ...svgText, fontSize: 10 }}>{no.rot}</text>
                </g>);
            })}
            {folhas.map((f, i) => <text key={i} x={W - 4} y={10 + i * rowH + rowH / 2 + 4} textAnchor="end" style={{ ...svgText, fontSize: 10, fill: 'var(--ink-2)' }}>{(i + 1) + ': ' + f.join('-')}</text>)}
          </svg>
        </div>
      ) : <Out tone="bad">Árvore grande demais para desenhar ({total} folhas), mas a conta continua simples.</Out>}
      <Out tone="ok"><Tex>{contagens.join('\\times') + '=' + total}</Tex>{' '}possibilidades.
        {modo === 'semrep' && ' Repare: as cores disponíveis em cada etapa MUDAM conforme a escolha anterior, mas a QUANTIDADE de opções não muda. Por isso o princípio multiplicativo ainda vale.'}</Out>
    </Widget>
  );
}

function MontadorSenhas() {
  const [k, setK] = useState(4);
  const [alf, setAlf] = useState('dig');
  const [dist, setDist] = useState(false);
  const [nz, setNz] = useState(false);
  const [par, setPar] = useState(false);
  const tam = alf === 'dig' ? 10 : alf === 'let' ? 26 : 36;
  const isDig = alf === 'dig';
  const NZ = isDig && nz, PAR = isDig && par;
  let casos;
  if (!dist) {
    casos = [{ nome: '', caixas: Array.from({ length: k }, (_, i) => {
      if (k === 1 && NZ && PAR) return 4;
      if (i === 0 && NZ) return 9;
      if (i === k - 1 && PAR) return 5;
      return tam;
    }) }];
  } else if (NZ && PAR && k >= 2) {
    const meio = (base) => Array.from({ length: k - 2 }, (_, j) => base - j);
    casos = [
      { nome: 'Caso 1: último = 0', caixas: [9, ...meio(8), 1] },
      { nome: 'Caso 2: último ∈ {2, 4, 6, 8}', caixas: [8, ...meio(8), 4] },
    ];
  } else if (k === 1 && NZ && PAR) {
    casos = [{ nome: '', caixas: [4] }];
  } else if (NZ || PAR) {
    const restr = NZ ? 9 : 5;
    const outras = Array.from({ length: k - 1 }, (_, j) => tam - 1 - j);
    casos = [{ nome: NZ ? '' : 'Preenchemos primeiro a última casa (a mais exigente), depois as outras', caixas: NZ ? [restr, ...outras] : [...outras, restr] }];
  } else {
    casos = [{ nome: '', caixas: Array.from({ length: k }, (_, j) => tam - j) }];
  }
  const total = casos.reduce((s, c) => s + c.caixas.reduce((a, b) => a * b, 1), 0);
  const bruto = useMemo(() => {
    if (!isDig) return null;
    let cnt = 0;
    const lim = 10 ** k;
    for (let x = 0; x < lim; x++) {
      const s = String(x).padStart(k, '0');
      if (NZ && s[0] === '0') continue;
      if (PAR && Number(s[k - 1]) % 2) continue;
      if (dist && new Set(s).size !== k) continue;
      cnt++;
    }
    return cnt;
  }, [isDig, k, NZ, PAR, dist]);
  const caixa = (v, i) => (
    <span key={i} style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', margin: '0 3px' }}>
      <span style={{ width: 42, height: 38, border: '2px solid var(--accent)', borderRadius: 3, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 18 }}>{v}</span>
      <span style={{ fontSize: 10, color: 'var(--ink-2)' }}>{i + 1}ª</span>
    </span>);
  return (
    <Widget title="Montador de senhas (e de números)" hint="Cada caixa mostra quantas opções há para aquela posição. Havendo restrições, comece pela posição mais exigente." wide>
      <Row>
        <Slider label="tamanho" value={k} onChange={setK} min={1} max={6} />
        <Sel label="símbolos" value={alf} onChange={setAlf} opcoes={[{ v: 'dig', t: 'dígitos (10)' }, { v: 'let', t: 'letras (26)' }, { v: 'amb', t: 'letras e dígitos (36)' }]} />
      </Row>
      <Row>
        <Toggle label="sem repetir símbolos" value={dist} onChange={setDist} />
        {isDig && <Toggle label="1º dígito diferente de 0" value={nz} onChange={setNz} />}
        {isDig && <Toggle label="termina em par" value={par} onChange={setPar} />}
      </Row>
      {casos.map((c, i) => (
        <div key={i} style={{ margin: '8px 0' }}>
          {c.nome && <div style={{ fontSize: 13, fontWeight: 600 }}>{c.nome}</div>}
          <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap' }}>
            {c.caixas.map(caixa)}
            <span style={{ marginLeft: 8 }}>= {c.caixas.join(' × ')} = <b>{c.caixas.reduce((a, b) => a * b, 1).toLocaleString('pt-BR')}</b></span>
          </div>
        </div>))}
      <Out tone="ok">Total: <b>{total.toLocaleString('pt-BR')}</b>{casos.length > 1 && ' (somamos os casos: princípio aditivo)'}.
        {bruto !== null && ` Conferência listando todas as sequências por computador: ${bruto.toLocaleString('pt-BR')}.`}</Out>
      {dist && NZ && PAR && k >= 2 && <Out>Por que dividir em casos? O zero é ao mesmo tempo par (serve para o fim) e proibido no início. Se o último for 0, o primeiro tem 9 opções; se não for, só 8.</Out>}
    </Widget>
  );
}

// ======================================================= M8 — PERMUTAÇÕES E COMBINAÇÕES
function permsUnicas(letras, limite = 2000) {
  const a = letras.slice().sort();
  const out = [a.join('')];
  while (out.length < limite) {
    let i = a.length - 2;
    while (i >= 0 && a[i] >= a[i + 1]) i--;
    if (i < 0) break;
    let j = a.length - 1;
    while (a[j] <= a[i]) j--;
    [a[i], a[j]] = [a[j], a[i]];
    let l = i + 1, r = a.length - 1;
    while (l < r) { [a[l], a[r]] = [a[r], a[l]]; l++; r--; }
    out.push(a.join(''));
  }
  return out;
}

function Anagramas({ palavra = 'BANANA' }) {
  const [w, setW] = useState(palavra);
  const [fixa, setFixa] = useState('');
  const limpa = w.toUpperCase().normalize('NFD').replace(/[^A-Z]/g, '').slice(0, 10);
  const letras = limpa.split('').filter(Boolean);
  const n = letras.length;
  const mult = {};
  letras.forEach((c) => { mult[c] = (mult[c] || 0) + 1; });
  const reps = Object.entries(mult).filter(([, v]) => v > 1);
  const den = Object.values(mult).reduce((a, v) => a * fact(v), 1);
  const total = n ? fact(n) / den : 0;
  const fx = fixa && mult[fixa] ? fixa : '';
  let comFixa = null;
  if (fx) {
    const m2 = { ...mult, [fx]: mult[fx] - 1 };
    comFixa = fact(n - 1) / Object.values(m2).reduce((a, v) => a * fact(v), 1);
  }
  const lista = useMemo(() => (n && total <= 2000 ? permsUnicas(limpa.split(''), 2000) : []), [limpa]); // eslint-disable-line
  const mostrados = lista.filter((s) => !fx || s[0] === fx).slice(0, 180);
  const texDen = reps.length ? reps.map(([, v]) => v + '!').join('\\,') : '1';
  return (
    <Widget title="Fábrica de anagramas" hint="Digite uma palavra. Letras repetidas fazem cada anagrama aparecer várias vezes entre as n! ordens; por isso dividimos." wide>
      <Row>
        <label className="wg-num"><span>palavra</span><input value={w} onChange={(e) => setW(e.target.value)} style={{ width: 160, textTransform: 'uppercase' }} /></label>
        <Sel label="começando por" value={fx} onChange={setFixa} opcoes={[{ v: '', t: '(qualquer)' }, ...Object.keys(mult).sort().map((c) => ({ v: c, t: c }))]} />
      </Row>
      {n > 0 && (
        <>
          <Row>{Object.entries(mult).sort().map(([c, v]) => <Chip key={c} on={v > 1}>{c} × {v}</Chip>)}</Row>
          <Out><Tex>{`\\frac{${n}!}{${texDen}}=\\frac{${fact(n)}}{${den}}=${total}`}</Tex>{' '}anagramas.</Out>
          {reps.length > 0 && <Out>Se as letras repetidas fossem diferentes (A₁, A₂, …) teríamos {n}! = {fact(n).toLocaleString('pt-BR')} ordens. Cada anagrama aparece {den} vezes (permutando as cópias entre si), então {fact(n).toLocaleString('pt-BR')} ÷ {den} = {total.toLocaleString('pt-BR')}.</Out>}
          {comFixa !== null && <Out tone="ok">Começando por {fx}: sobram {n - 1} letras para permutar, o que dá {comFixa.toLocaleString('pt-BR')} anagramas.</Out>}
          {lista.length ? (
            <div style={{ maxHeight: 180, overflowY: 'auto', marginTop: 6 }}>
              <Row gap={6}>{mostrados.map((s) => <Chip key={s}>{s}</Chip>)}</Row>
              {(fx ? comFixa : total) > mostrados.length && <div style={{ fontSize: 12, color: 'var(--ink-2)' }}>… mostrando {mostrados.length} de {(fx ? comFixa : total).toLocaleString('pt-BR')}</div>}
            </div>) : <Out>São muitos para listar ({total.toLocaleString('pt-BR')}), mas a fórmula conta todos.</Out>}
        </>)}
    </Widget>
  );
}

function ArranjoVsCombinacao({ n = 5, k = 3 }) {
  const [N, setN] = useState(n);
  const [K, setK] = useState(Math.min(k, n));
  const kk = Math.min(K, N, 4);
  const els = 'ABCDEFG'.slice(0, N).split('');
  const subs = [];
  const rec = (start, cur) => { if (cur.length === kk) { subs.push(cur); return; } for (let i = start; i < N; i++) rec(i + 1, [...cur, els[i]]); };
  rec(0, []);
  const ordens = (arr) => (arr.length <= 1 ? [arr] : arr.flatMap((x, i) => ordens([...arr.slice(0, i), ...arr.slice(i + 1)]).map((r) => [x, ...r])));
  const A = fact(N) / fact(N - kk), C = binom(N, kk);
  return (
    <Widget title="Arranjo × combinação" hint="Cada linha é UM grupo (combinação). Ao lado estão as k! filas (arranjos) que usam exatamente esses elementos." wide>
      <Row>
        <Slider label="n (elementos)" value={N} onChange={(v) => { setN(v); if (K > v) setK(v); }} min={2} max={6} />
        <Slider label="k (escolhidos)" value={kk} onChange={setK} min={1} max={Math.min(N, 4)} />
      </Row>
      <div style={{ maxHeight: 260, overflowY: 'auto' }}>
        {subs.map((s) => (
          <div key={s.join('')} style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 4, margin: '3px 0' }}>
            <Chip on>{'{' + s.join(', ') + '}'}</Chip>
            <span style={{ color: 'var(--ink-2)' }}>→</span>
            {ordens(s).map((o) => <Chip key={o.join('')}>{o.join('')}</Chip>)}
          </div>))}
      </div>
      <Out><Tex>{`A_{${N},${kk}}=\\frac{${N}!}{${N - kk}!}=${A} \\text{ arranjos (filas)}\\qquad C_{${N},${kk}}=\\binom{${N}}{${kk}}=${C} \\text{ grupos}`}</Tex></Out>
      <Out tone="ok"><Tex>{`A_{${N},${kk}}=C_{${N},${kk}}\\cdot ${kk}! \\;\\Rightarrow\\; ${A}=${C}\\cdot ${fact(kk)}`}</Tex>{' '}A ordem importa no arranjo e não importa na combinação.</Out>
    </Widget>
  );
}

function BolasEBarras({ n = 7, k = 3 }) {
  const [N, setN] = useState(n);
  const [K, setK] = useState(k);
  const [pos, setPos] = useState(false);
  const minimo = pos ? 1 : 0;
  const inicial = (nn, kk, mn) => { const v = Array(kk).fill(mn); v[0] = Math.max(mn, nn - mn * (kk - 1)); return v; };
  const [x, setX] = useState(() => inicial(n, k, 0));
  const valido = N >= minimo * K;
  useEffect(() => { setX(inicial(N, K, minimo)); }, [N, K, minimo]); // eslint-disable-line
  const mover = (i, dir) => {
    const j = i + dir; if (j < 0 || j >= K) return;
    if (x[i] <= minimo) return;
    const c = x.slice(); c[i]--; c[j]++; setX(c);
  };
  const aleatoria = () => {
    const livre = N - minimo * K; const c = Array(K).fill(minimo);
    for (let b = 0; b < livre; b++) c[Math.floor(Math.random() * K)]++;
    setX(c);
  };
  const total = valido ? binom(N - minimo * K + K - 1, K - 1) : 0;
  const todas = [];
  if (valido && total <= 66) {
    const rec = (i, rest, cur) => { if (i === K - 1) { todas.push([...cur, rest]); return; } for (let v = minimo; v <= rest - minimo * (K - 1 - i); v++) rec(i + 1, rest - v, [...cur, v]); };
    rec(0, N, []);
  }
  const atual = x.join(',');
  const coerente = x.length === K && x.reduce((s, v) => s + v, 0) === N;
  return (
    <Widget title="Bolas e barras" hint="Cada solução de x₁ + … + xₖ = n vira uma fila de n bolas e k − 1 barras. Use as setas para passar bolas de uma variável para a vizinha." wide>
      <Row>
        <Slider label="n (total)" value={N} onChange={setN} min={0} max={12} />
        <Slider label="k (variáveis)" value={K} onChange={setK} min={2} max={5} />
        <Toggle label="exigir xᵢ ≥ 1" value={pos} onChange={setPos} />
      </Row>
      {!valido ? <Out tone="bad">Com xᵢ ≥ 1 é preciso n ≥ k.</Out> : coerente && (
        <>
          <div style={{ fontSize: 28, letterSpacing: 2, margin: '8px 0', overflowX: 'auto', whiteSpace: 'nowrap' }}>
            {x.map((v, i) => (
              <span key={i}>
                <span style={{ color: 'var(--accent)' }}>{'●'.repeat(v)}</span>
                {i < K - 1 && <span style={{ color: PEN, fontWeight: 700, margin: '0 4px' }}>|</span>}
              </span>))}
          </div>
          <Row>{x.map((v, i) => (
            <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: 2 }}>
              <Btn onClick={() => mover(i, -1)} disabled={i === 0 || v <= minimo}>←</Btn>
              <Chip on>{`x${i + 1} = ${v}`}</Chip>
              <Btn onClick={() => mover(i, 1)} disabled={i === K - 1 || v <= minimo}>→</Btn>
            </span>))}
            <Btn kind="primary" onClick={aleatoria}>Solução aleatória</Btn>
          </Row>
          <Out><Tex>{pos
            ? `y_i=x_i-1\\ge 0:\\ y_1+\\cdots+y_{${K}}=${N - K} \\Rightarrow \\binom{${N - K}+${K - 1}}{${K - 1}}=\\binom{${N - 1}}{${K - 1}}=${total}`
            : `\\binom{n+k-1}{k-1}=\\binom{${N + K - 1}}{${K - 1}}=${total}`}</Tex>{' '}soluções: basta escolher onde ficam as {K - 1} barras entre {N - minimo * K + K - 1} posições.</Out>
          {todas.length > 0 && (
            <div style={{ maxHeight: 150, overflowY: 'auto' }}>
              <Row gap={5}>{todas.map((s) => <Chip key={s.join(',')} on={s.join(',') === atual} onClick={() => setX(s)}>({s.join(', ')})</Chip>)}</Row>
            </div>)}
        </>)}
    </Widget>
  );
}

function Desarranjos() {
  const [n, setN] = useState(4);
  const [so, setSo] = useState(false);
  const D = [1, 0];
  for (let k = 2; k <= 12; k++) D.push((k - 1) * (D[k - 1] + D[k - 2]));
  const perms = useMemo(() => {
    const out = [];
    const rec = (cur, usados) => { if (cur.length === n) { out.push(cur); return; } for (let i = 1; i <= n; i++) if (!usados[i]) { usados[i] = 1; rec([...cur, i], usados); usados[i] = 0; } };
    rec([], []);
    return out;
  }, [n]);
  const lista = perms.filter((p) => !so || p.every((v, i) => v !== i + 1));
  return (
    <Widget title="Permutações caóticas (desarranjos)" hint="Cartas 1..n em envelopes 1..n. Em vermelho, as cartas que caíram no próprio envelope (pontos fixos)." wide>
      <Row>
        <Slider label="n" value={n} onChange={setN} min={1} max={5} />
        <Toggle label="mostrar só os desarranjos" value={so} onChange={setSo} />
      </Row>
      <div style={{ maxHeight: 200, overflowY: 'auto' }}>
        <Row gap={6}>
          {lista.map((p) => {
            const ok = p.every((v, i) => v !== i + 1);
            return (
              <span key={p.join('')} style={{ padding: '2px 6px', borderRadius: 3, border: `1.5px solid ${ok ? 'var(--accent)' : 'var(--line, var(--muted))'}`, fontVariantNumeric: 'tabular-nums' }}>
                {p.map((v, i) => <span key={i} style={{ color: v === i + 1 ? PEN : 'inherit', fontWeight: v === i + 1 ? 700 : 400 }}>{v}</span>)}
              </span>);
          })}
        </Row>
      </div>
      <Out tone="ok">D<sub>{n}</sub> = {D[n]}: das {fact(n)} permutações, essas não deixam nenhum elemento no lugar.</Out>
      <Out><Tex>{`D_n=n!\\left(1-\\frac{1}{1!}+\\frac{1}{2!}-\\cdots+\\frac{(-1)^n}{n!}\\right),\\qquad D_n=(n-1)(D_{n-1}+D_{n-2})`}</Tex></Out>
      <Tabela cab={['n', 'Dₙ', 'n!', 'Dₙ / n!']} linhas={D.slice(1, 11).map((d, i) => [i + 1, d.toLocaleString('pt-BR'), fact(i + 1).toLocaleString('pt-BR'), fmt(d / fact(i + 1), 6)])}
        destaque={(i) => i + 1 === n} />
      <Out>Dₙ/n! se aproxima de 1/e ≈ 0,367879: a chance de ninguém tirar o próprio nome no amigo secreto quase não depende de n.</Out>
    </Widget>
  );
}

// ======================================================= M9 — BINÔMIO E PASCAL
function TrianguloPascal({ linhas = 10 }) {
  const [L, setL] = useState(Math.max(4, Math.min(16, linhas)));
  const [modo, setModo] = useState('stifel');
  const [sel, setSel] = useState([5, 2]);
  const cw = 38, ch = 26, W = L * cw + 20, H = L * ch + 16;
  const [sn, sk] = sel;
  const marca = (n, k) => {
    if (modo === 'stifel') return (n === sn && k === sk) ? 'alvo' : (n === sn - 1 && (k === sk || k === sk - 1)) ? 'parte' : null;
    if (modo === 'linha') return n === sn ? 'parte' : null;
    if (modo === 'coluna') return (k === sk && n >= sk && n <= sn) ? 'parte' : (n === sn + 1 && k === sk + 1) ? 'alvo' : null;
    if (modo === 'diagonal') { const d = sn - sk; if (n - k === d && n <= sn) return 'parte'; if (n === sn + 1 && k === sk) return 'alvo'; return null; }
    if (modo === 'simetria') return (n === sn && (k === sk || k === n - sk)) ? 'parte' : null;
    if (modo === 'paridade') return binom(n, k) % 2 ? 'parte' : null;
    return null;
  };
  let info = null;
  if (modo === 'stifel') info = sn >= 1 && sk >= 1 && sk <= sn - 1
    ? `\\binom{${sn - 1}}{${sk - 1}}+\\binom{${sn - 1}}{${sk}}=${binom(sn - 1, sk - 1)}+${binom(sn - 1, sk)}=${binom(sn, sk)}=\\binom{${sn}}{${sk}}`
    : '\\text{Clique num número do interior (fora das bordas).}';
  if (modo === 'linha') info = `\\sum_{k=0}^{${sn}}\\binom{${sn}}{k}=${Array.from({ length: sn + 1 }, (_, k) => binom(sn, k)).join('+')}=2^{${sn}}=${2 ** sn}`;
  if (modo === 'coluna') info = sn + 1 < L ? `\\binom{${sk}}{${sk}}+\\cdots+\\binom{${sn}}{${sk}}=${Array.from({ length: sn - sk + 1 }, (_, i) => binom(sk + i, sk)).join('+')}=${binom(sn + 1, sk + 1)}=\\binom{${sn + 1}}{${sk + 1}}` : '\\text{Escolha uma linha mais acima (o resultado fica na linha de baixo).}';
  if (modo === 'diagonal') { const d = sn - sk; info = sn + 1 < L ? `\\binom{${d}}{0}+\\binom{${d + 1}}{1}+\\cdots+\\binom{${sn}}{${sk}}=${Array.from({ length: sk + 1 }, (_, i) => binom(d + i, i)).join('+')}=${binom(sn + 1, sk)}=\\binom{${sn + 1}}{${sk}}` : '\\text{Escolha uma linha mais acima.}'; }
  if (modo === 'simetria') info = `\\binom{${sn}}{${sk}}=\\binom{${sn}}{${sn - sk}}=${binom(sn, sk)}`;
  if (modo === 'paridade') info = '\\text{Ímpares destacados: aparece o triângulo de Sierpiński.}';
  return (
    <Widget title="Triângulo de Pascal interativo" hint="Escolha uma propriedade e clique num número do triângulo." wide>
      <Row>
        {[['stifel', 'Stifel'], ['linha', 'Soma da linha'], ['coluna', 'Coluna (taco de hóquei)'], ['diagonal', 'Diagonal'], ['simetria', 'Simetria'], ['paridade', 'Paridade']].map(([v, t]) => (
          <Chip key={v} on={modo === v} onClick={() => setModo(v)}>{t}</Chip>))}
      </Row>
      <Slider label="linhas" value={L} onChange={(v) => { setL(v); if (sn >= v) setSel([v - 1, Math.min(sk, v - 1)]); }} min={4} max={16} />
      <div style={{ overflowX: 'auto' }}>
        <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', minWidth: Math.min(W, 520), display: 'block' }}>
          {Array.from({ length: L }, (_, n) => Array.from({ length: n + 1 }, (_, k) => {
            const x = W / 2 + (k - n / 2) * cw, y = 14 + n * ch;
            const m = marca(n, k), v = binom(n, k);
            return (
              <g key={n + '-' + k} onClick={() => setSel([n, k])} style={{ cursor: 'pointer' }}>
                <rect x={x - cw / 2 + 2} y={y - ch / 2 + 2} width={cw - 4} height={ch - 4} rx="3"
                  fill={m === 'alvo' ? PEN : m === 'parte' ? 'var(--accent)' : 'var(--card)'}
                  opacity={m ? 0.85 : 1} stroke={n === sn && k === sk ? 'var(--ink)' : 'var(--line, var(--muted))'} strokeWidth={n === sn && k === sk ? 2 : 1} />
                <text x={x} y={y + 4} textAnchor="middle" style={{ ...svgText, fontSize: v > 999 ? 9 : 11, fill: m ? 'var(--card)' : 'currentColor', fontWeight: m ? 700 : 400 }}>{v}</text>
              </g>);
          }))}
        </svg>
      </div>
      <Out>Selecionado: <Tex>{`\\binom{${sn}}{${sk}}=${binom(sn, sk)}`}</Tex> (linha {sn}, coluna {sk}; contamos a partir de 0).</Out>
      {info && <Out tone="ok"><Tex>{info}</Tex></Out>}
    </Widget>
  );
}

function BinomioExpansao() {
  const [a, setA] = useState(1);
  const [b, setB] = useState(1);
  const [n, setN] = useState(5);
  const [k, setK] = useState(2);
  const kk = Math.min(k, n);
  const coef = (j) => binom(n, j) * a ** (n - j) * b ** j;
  const mon = (c, e) => {
    if (c === 0) return null;
    const cs = e === 0 ? String(Math.abs(c)) : Math.abs(c) === 1 ? '' : String(Math.abs(c));
    const xs = e === 0 ? '' : e === 1 ? 'x' : `x^{${e}}`;
    return { sinal: c < 0 ? '-' : '+', corpo: cs + xs };
  };
  const termos = Array.from({ length: n + 1 }, (_, j) => mon(coef(j), n - j)).filter(Boolean);
  const poli = termos.map((t, i) => (i === 0 ? (t.sinal === '-' ? '-' : '') : t.sinal) + t.corpo).join('') || '0';
  const ax = a === 1 ? 'x' : a === -1 ? '-x' : a + 'x';
  const somaCoef = (a + b) ** n;
  return (
    <Widget title="Expandindo (ax + b)ⁿ" hint="Cada termo vem de escolher b em k dos n fatores e ax nos outros n − k: há C(n,k) maneiras de fazer isso." wide>
      <Row>
        <Slider label="a" value={a} onChange={(v) => setA(v === 0 ? 1 : v)} min={-3} max={3} />
        <Slider label="b" value={b} onChange={setB} min={-3} max={3} />
        <Slider label="n" value={n} onChange={setN} min={0} max={10} />
        <Slider label="termo k" value={kk} onChange={setK} min={0} max={n} />
      </Row>
      <div style={{ overflowX: 'auto', padding: '6px 0' }}><Tex display>{`(${ax}${b >= 0 ? '+' : ''}${b})^{${n}}=${poli}`}</Tex></div>
      <Out><Tex>{`T_{k+1}=\\binom{n}{k}(ax)^{n-k}\\,b^k \\Rightarrow T_{${kk + 1}}=\\binom{${n}}{${kk}}(${ax})^{${n - kk}}\\,(${b})^{${kk}}=${binom(n, kk)}\\cdot (${a ** (n - kk)})\\cdot (${b ** kk})\\;x^{${n - kk}}=${coef(kk)}\\,x^{${n - kk}}`}</Tex></Out>
      <Row gap={6}>{Array.from({ length: n + 1 }, (_, j) => (
        <Chip key={j} on={j === kk} onClick={() => setK(j)} title={'k = ' + j}>{`C(${n},${j}) = ${binom(n, j)}`}</Chip>))}</Row>
      <Out tone="ok">Soma dos coeficientes = valor do polinômio em x = 1: (a + b)ⁿ = ({a} + ({b}))<sup>{n}</sup> = {somaCoef}. O termo independente é o de k = n: bⁿ = {b ** n}.</Out>
    </Widget>
  );
}

// ======================================================= M10 — INCLUSÃO-EXCLUSÃO E POMBOS
function VennTres() {
  const nomes = ['só A', 'só B', 'só C', 'A∩B (sem C)', 'A∩C (sem B)', 'B∩C (sem A)', 'A∩B∩C'];
  const [r, setR] = useState([12, 9, 7, 4, 3, 5, 2]);
  const [etapa, setEtapa] = useState(3);
  const [a, b, c, ab, ac, bc, abc] = r;
  const A = a + ab + ac + abc, B = b + ab + bc + abc, C = c + ac + bc + abc;
  const AB = ab + abc, AC = ac + abc, BC = bc + abc;
  const uni = r.reduce((s, v) => s + v, 0);
  const mult = [[1, 1, 1, 2, 2, 2, 3], [1, 1, 1, 1, 1, 1, 0], [1, 1, 1, 1, 1, 1, 1]][etapa - 1];
  const posTxt = [[120, 105], [280, 105], [200, 230], [200, 92], [148, 175], [252, 175], [200, 145]];
  const W = 400, H = 300;
  return (
    <Widget title="Inclusão-exclusão com três conjuntos" hint="Ajuste quantos elementos há em cada uma das 7 regiões. Avance as etapas e veja quantas vezes cada região foi contada." wide>
      <Row>{r.map((v, i) => <Slider key={i} label={nomes[i]} value={v} onChange={(x) => { const cc = r.slice(); cc[i] = x; setR(cc); }} min={0} max={20} />)}</Row>
      <Row>
        <Chip on={etapa === 1} onClick={() => setEtapa(1)}>1) somar |A|+|B|+|C|</Chip>
        <Chip on={etapa === 2} onClick={() => setEtapa(2)}>2) subtrair as interseções duplas</Chip>
        <Chip on={etapa === 3} onClick={() => setEtapa(3)}>3) somar a tripla</Chip>
      </Row>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', maxWidth: 420, display: 'block', margin: '0 auto' }}>
        <circle cx="160" cy="125" r="90" fill="var(--accent)" fillOpacity="0.1" stroke="var(--accent)" strokeWidth="2" />
        <circle cx="240" cy="125" r="90" fill="var(--accent-2)" fillOpacity="0.25" stroke="var(--ink-2)" strokeWidth="2" />
        <circle cx="200" cy="195" r="90" fill="none" stroke="var(--ink)" strokeWidth="2" strokeDasharray="6 4" />
        <text x="72" y="40" style={{ ...svgText, fontSize: 16, fontWeight: 700 }}>A</text>
        <text x="318" y="40" style={{ ...svgText, fontSize: 16, fontWeight: 700 }}>B</text>
        <text x="300" y="290" style={{ ...svgText, fontSize: 16, fontWeight: 700 }}>C</text>
        {posTxt.map(([x, y], i) => (
          <g key={i}>
            <text x={x} y={y} textAnchor="middle" style={{ ...svgText, fontSize: 15, fontWeight: 700 }}>{r[i]}</text>
            <text x={x} y={y + 15} textAnchor="middle" style={{ ...svgText, fontSize: 11, fill: mult[i] === 1 ? 'var(--ink-2)' : PEN }}>{'contado ' + mult[i] + '×'}</text>
          </g>))}
      </svg>
      <Out>
        <Tex>{`|A|=${A},\\ |B|=${B},\\ |C|=${C},\\ |A\\cap B|=${AB},\\ |A\\cap C|=${AC},\\ |B\\cap C|=${BC},\\ |A\\cap B\\cap C|=${abc}`}</Tex>
      </Out>
      <Out tone={etapa === 3 ? 'ok' : 'info'}>
        <Tex>{etapa === 1 ? `|A|+|B|+|C|=${A + B + C}` : etapa === 2 ? `${A + B + C}-(${AB}+${AC}+${BC})=${A + B + C - AB - AC - BC}`
          : `|A\\cup B\\cup C|=${A + B + C}-${AB + AC + BC}+${abc}=${uni}`}</Tex>
        {etapa === 1 && ' As regiões duplas foram contadas 2 vezes e o centro, 3 vezes.'}
        {etapa === 2 && ' Agora o centro foi somado 3 vezes e subtraído 3 vezes: ficou de fora.'}
        {etapa === 3 && ` Cada região foi contada exatamente uma vez. Conferência direta: soma das 7 regiões = ${uni}.`}
      </Out>
    </Widget>
  );
}

function CasaDosPombos() {
  const [n, setN] = useState(5);
  const [m, setM] = useState(11);
  const [caixas, setCaixas] = useState(() => Array(5).fill(0));
  useEffect(() => { setCaixas(Array(n).fill(0)); }, [n, m]);
  const cx = caixas.length === n ? caixas : Array(n).fill(0);
  const colocados = cx.reduce((s, v) => s + v, 0);
  const garantido = Math.ceil(m / n);
  const aleatorio = () => { const c = Array(n).fill(0); for (let i = 0; i < m; i++) c[Math.floor(Math.random() * n)]++; setCaixas(c); };
  const equilibrado = () => { const c = Array(n).fill(0); for (let i = 0; i < m; i++) c[i % n]++; setCaixas(c); };
  const por = (i) => { if (colocados >= m) return; const c = cx.slice(); c[i]++; setCaixas(c); };
  const mx = Math.max(...cx);
  const W = 540, bw = Math.min(90, (W - 20) / n), H = Math.max(140, 40 + Math.max(mx, garantido) * 18 + 30);
  return (
    <Widget title="Princípio da Casa dos Pombos" hint="Distribua m pombos em n casas como quiser (clique nas casas, ou use os botões). Alguma casa sempre fica com pelo menos ⌈m/n⌉." wide>
      <Row>
        <Slider label="casas n" value={n} onChange={setN} min={1} max={10} />
        <Slider label="pombos m" value={m} onChange={setM} min={1} max={40} />
      </Row>
      <Row>
        <Btn kind="primary" onClick={aleatorio}>Distribuir ao acaso</Btn>
        <Btn onClick={equilibrado}>O mais equilibrado possível</Btn>
        <Btn onClick={() => setCaixas(Array(n).fill(0))}>Esvaziar</Btn>
      </Row>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', maxWidth: W, display: 'block' }}>
        {cx.map((v, i) => {
          const x = 10 + i * bw, cheia = v === mx && colocados === m && v >= garantido;
          return (
            <g key={i} onClick={() => por(i)} style={{ cursor: colocados < m ? 'pointer' : 'default' }}>
              <rect x={x + 4} y={20} width={bw - 8} height={H - 40} rx="2" fill="var(--card)"
                stroke={cheia ? PEN : 'var(--accent)'} strokeWidth={cheia ? 2.5 : 1.5} />
              {Array.from({ length: v }, (_, j) => (
                <circle key={j} cx={x + bw / 2} cy={H - 32 - j * 18} r="7" fill="var(--accent)" stroke="var(--card)" />))}
              <text x={x + bw / 2} y={14} textAnchor="middle" style={{ ...svgText, fontSize: 12, fontWeight: 700 }}>{v}</text>
              <text x={x + bw / 2} y={H - 6} textAnchor="middle" style={{ ...svgText, fontSize: 10 }}>{'casa ' + (i + 1)}</text>
            </g>);
        })}
        <line x1="10" x2={10 + n * bw} y1={H - 32 - (garantido - 1) * 18} y2={H - 32 - (garantido - 1) * 18} stroke={PEN} strokeDasharray="5 4" />
      </svg>
      <Out>Pombos colocados: {colocados} de {m}. {colocados < m && 'Clique nas casas para colocar os restantes.'}</Out>
      <Out tone="ok">
        <Tex>{`\\left\\lceil \\frac{m}{n} \\right\\rceil=\\left\\lceil \\frac{${m}}{${n}} \\right\\rceil=${garantido}`}</Tex>
        {colocados === m ? `; de fato, a casa mais cheia tem ${mx} ≥ ${garantido}.` : '.'} Se todas tivessem no máximo {garantido - 1}, caberiam só {n * (garantido - 1)} &lt; {m} pombos.
      </Out>
    </Widget>
  );
}

// ======================================================= M11 — PROBABILIDADE
const EXPERIMENTOS = {
  moeda: { t: '1 moeda', vals: ['cara', 'coroa'], probs: [1 / 2, 1 / 2], sortear: () => (Math.random() < 0.5 ? 0 : 1) },
  dado: { t: '1 dado', vals: [1, 2, 3, 4, 5, 6], probs: Array(6).fill(1 / 6), sortear: () => Math.floor(Math.random() * 6) },
  soma: { t: 'soma de 2 dados', vals: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], probs: [1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1].map((x) => x / 36),
    sortear: () => Math.floor(Math.random() * 6) + Math.floor(Math.random() * 6) },
  caras: { t: 'nº de caras em 3 moedas', vals: [0, 1, 2, 3], probs: [1, 3, 3, 1].map((x) => x / 8),
    sortear: () => (Math.random() < 0.5 ? 1 : 0) + (Math.random() < 0.5 ? 1 : 0) + (Math.random() < 0.5 ? 1 : 0) },
};

function SimuladorDados() {
  const [exp, setExp] = useState('soma');
  const E = EXPERIMENTOS[exp];
  const [cont, setCont] = useState(() => Array(E.vals.length).fill(0));
  useEffect(() => { setCont(Array(EXPERIMENTOS[exp].vals.length).fill(0)); }, [exp]);
  const cc = cont.length === E.vals.length ? cont : Array(E.vals.length).fill(0);
  const total = cc.reduce((s, v) => s + v, 0);
  const rodar = (k) => { const c = cc.slice(); for (let i = 0; i < k; i++) c[E.sortear()]++; setCont(c); };
  const ymax = Math.max(...E.probs, ...(total ? cc.map((c) => c / total) : [0])) * 1.15;
  const desvio = total ? Math.max(...cc.map((c, i) => Math.abs(c / total - E.probs[i]))) : null;
  return (
    <Widget title="Simulador de dados e moedas" hint="Repita o experimento muitas vezes: as frequências relativas (barras) se aproximam das probabilidades teóricas (pontos)." wide>
      <Row>
        <Sel label="Experimento" value={exp} onChange={setExp} opcoes={Object.entries(EXPERIMENTOS).map(([v, o]) => ({ v, t: o.t }))} />
        <Btn onClick={() => rodar(1)}>+1</Btn>
        <Btn onClick={() => rodar(10)}>+10</Btn>
        <Btn onClick={() => rodar(100)}>+100</Btn>
        <Btn kind="primary" onClick={() => rodar(1000)}>+1000</Btn>
        <Btn onClick={() => setCont(Array(E.vals.length).fill(0))}>Zerar</Btn>
      </Row>
      <Chart xmin={-0.6} xmax={E.vals.length - 0.4} ymin={0} ymax={ymax} height={220} xstep={1}
        xfmt={(x) => String(E.vals[Math.round(x)] ?? '')} yfmt={(y) => fmt(y, 3)}
        bars={cc.map((c, i) => ({ x: i, y: total ? c / total : 0, title: `${c} vezes` }))}
        dots={E.probs.map((p, i) => ({ x: i, y: p, color: PEN, r: 5 }))} />
      <Tabela cab={['resultado', 'vezes', 'freq. relativa', 'probabilidade']}
        linhas={E.vals.map((v, i) => [v, cc[i], total ? fmt(cc[i] / total, 4) : '—', fmt(E.probs[i], 4)])} />
      <Out tone={total >= 1000 ? 'ok' : 'info'}>{total} repetições.{desvio !== null && ` Maior diferença entre frequência e probabilidade: ${fmt(desvio, 4)}.`} Lei dos grandes números: com mais repetições essa diferença tende a diminuir (mas o acaso não "compensa" resultados passados).</Out>
    </Widget>
  );
}

function ArvoreBayes() {
  const [prev, setPrev] = useState(1);
  const [sens, setSens] = useState(95);
  const [esp, setEsp] = useState(90);
  const p = prev / 100, s = sens / 100, e = esp / 100;
  const VP = p * s, FN = p * (1 - s), FP = (1 - p) * (1 - e), VN = (1 - p) * e;
  const post = VP / (VP + FP), npv = VN / (VN + FN);
  const pop = 10000;
  const W = 540, H = 230;
  const no = (x, y, t, sub) => (
    <g>
      <rect x={x - 62} y={y - 17} width="124" height="34" rx="3" fill="var(--card)" stroke="var(--accent)" />
      <text x={x} y={y - 2} textAnchor="middle" style={{ ...svgText, fontSize: 12, fontWeight: 600 }}>{t}</text>
      <text x={x} y={y + 12} textAnchor="middle" style={{ ...svgText, fontSize: 10, fill: 'var(--ink-2)' }}>{sub}</text>
    </g>);
  const ramo = (x1, y1, x2, y2, t) => (
    <g>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--ink-2)" />
      <text x={(x1 + x2) / 2} y={(y1 + y2) / 2 - 4} textAnchor="middle" style={{ ...svgText, fontSize: 11, fill: 'var(--accent)' }}>{t}</text>
    </g>);
  return (
    <Widget title="Árvore de probabilidades e o Teorema de Bayes" hint="Um teste bom pode errar muito quando a doença é rara. Mude a prevalência e veja P(doente | positivo)." wide>
      <Row>
        <Slider label="prevalência" value={prev} onChange={setPrev} min={0.1} max={50} step={0.1} fmt={(v) => fmt(v, 1) + '%'} />
        <Slider label="sensibilidade P(+|D)" value={sens} onChange={setSens} min={50} max={100} step={0.5} fmt={(v) => fmt(v, 1) + '%'} />
        <Slider label="especificidade P(−|não D)" value={esp} onChange={setEsp} min={50} max={100} step={0.5} fmt={(v) => fmt(v, 1) + '%'} />
      </Row>
      <div style={{ overflowX: 'auto' }}>
        <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', minWidth: 460, display: 'block' }}>
          {ramo(50, 115, 190, 60, pct(p, 1))}
          {ramo(50, 115, 190, 170, pct(1 - p, 1))}
          {ramo(250, 60, 400, 25, pct(s, 1))}
          {ramo(250, 60, 400, 90, pct(1 - s, 1))}
          {ramo(250, 170, 400, 140, pct(1 - e, 1))}
          {ramo(250, 170, 400, 205, pct(e, 1))}
          <circle cx="50" cy="115" r="6" fill="var(--ink-2)" />
          {no(190, 60, 'Doente', fmt(pop * p, 0) + ' pessoas')}
          {no(190, 170, 'Não doente', fmt(pop * (1 - p), 0) + ' pessoas')}
          {no(460, 25, 'Positivo (VP)', fmt(pop * VP, 1) + ' pessoas')}
          {no(460, 90, 'Negativo (FN)', fmt(pop * FN, 1) + ' pessoas')}
          {no(460, 140, 'Positivo (FP)', fmt(pop * FP, 1) + ' pessoas')}
          {no(460, 205, 'Negativo (VN)', fmt(pop * VN, 1) + ' pessoas')}
        </svg>
      </div>
      <Out>Em {pop.toLocaleString('pt-BR')} pessoas: {fmt(pop * VP, 1)} positivos verdadeiros e {fmt(pop * FP, 1)} falsos positivos.</Out>
      <Out tone="ok"><Tex>{`P(D\\mid +)=\\frac{P(D)P(+\\mid D)}{P(D)P(+\\mid D)+P(\\bar D)P(+\\mid \\bar D)}=\\frac{${texNum(VP, 5)}}{${texNum(VP, 5)}+${texNum(FP, 5)}}\\approx ${texNum(post, 4)}`}</Tex></Out>
      <Out>Um resultado positivo indica doença com probabilidade {pct(post, 1)}; um negativo indica ausência com probabilidade {pct(npv, 2)}.
        {post < 0.5 && ' Mesmo com um teste bom, a maioria dos positivos é falso positivo, porque há muito mais pessoas saudáveis do que doentes.'}</Out>
    </Widget>
  );
}

function BinomialGrafico({ n = 10, p = 0.5 }) {
  const [N, setN] = useState(n);
  const [P, setP] = useState(p);
  const [a, setA] = useState(0);
  const [b, setB] = useState(Math.round(n / 2));
  const lo = Math.min(a, b, N), hi = Math.min(Math.max(a, b), N);
  const Pr = Math.round(P * 100) / 100;
  const pk = (k) => binom(N, k) * Pr ** k * (1 - Pr) ** (N - k);
  const probs = Array.from({ length: N + 1 }, (_, k) => pk(k));
  const soma = probs.slice(lo, hi + 1).reduce((s, x) => s + x, 0);
  const mu = N * Pr;
  return (
    <Widget title="Distribuição binomial" hint="n ensaios independentes, cada um com sucesso de probabilidade p. Barras: P(X = k). Destaque um intervalo para somar." wide>
      <Row>
        <Slider label="n" value={N} onChange={(v) => { setN(v); if (b > v) setB(v); if (a > v) setA(v); }} min={1} max={30} />
        <Slider label="p" value={Pr} onChange={setP} min={0} max={1} step={0.05} fmt={(v) => fmt(v, 2)} />
      </Row>
      <Row>
        <Slider label="de k =" value={Math.min(a, N)} onChange={setA} min={0} max={N} />
        <Slider label="até k =" value={Math.min(b, N)} onChange={setB} min={0} max={N} />
      </Row>
      <Chart xmin={-0.6} xmax={N + 0.6} ymin={0} ymax={Math.max(...probs) * 1.12 || 1} height={220} xstep={N > 20 ? 5 : N > 10 ? 2 : 1}
        bars={probs.map((q, k) => ({ x: k, y: q, color: k >= lo && k <= hi ? 'var(--accent)' : 'var(--line, var(--muted))', title: fmt(q, 5) }))} />
      <Out><Tex>{`P(X=k)=\\binom{${N}}{k}(${texNum(Pr, 2)})^k(${texNum(1 - Pr, 2)})^{${N}-k}`}</Tex></Out>
      <Out tone="ok"><Tex>{`P(${lo}\\le X\\le ${hi})=\\sum_{k=${lo}}^{${hi}}P(X=k)\\approx ${texNum(soma, 5)}`}</Tex></Out>
      <Out>Média E[X] = np = {fmt(mu, 2)}; variância np(1 − p) = {fmt(mu * (1 - Pr), 3)}. O pico das barras fica perto de np.</Out>
    </Widget>
  );
}

export default {
  DominoInducao, VerificadorInducao, PAVisual, TabelaDiferencas, PGVisual, QuadradoInfinito, JurosComparador, LinhaDoTempo, AmortizacaoPriceSAC, IteradorRecorrencia, TorreHanoi, Recorrencia2Ordem, FibonacciRetangulos, ArvoreDecisao, MontadorSenhas, Anagramas, ArranjoVsCombinacao, BolasEBarras, Desarranjos, TrianguloPascal, BinomioExpansao, VennTres, CasaDosPombos, SimuladorDados, ArvoreBayes, BinomialGrafico,
};
