// Widgets interativos da disciplina Aritmética (MA14).
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Widget, Slider, NumIn, Btn, Row, Out, Chip, Plot, Tex } from './kit.jsx';
import { gcd, lcm, mod, isPrime, factorize, divisors, sumDivisors, phi, modpow, egcd, modinv } from '../lib/math.js';

// ---------- utilidades locais ----------
const CORES = ['var(--accent)', 'var(--accent-2)', 'var(--ok)', 'var(--warn)', 'var(--pen)', 'var(--ink-2)'];
const fatTex = (n) => {
  if (n === 1) return '1';
  return factorize(n).map(([p, e]) => (e > 1 ? p + '^{' + e + '}' : String(p))).join(' \\cdot ');
};
const clampInt = (v, a, b, def) => {
  const x = Number(v);
  if (v === '' || !Number.isFinite(x)) return def;
  return Math.max(a, Math.min(b, Math.round(x)));
};
function useTimer(running, fn, ms) {
  const ref = useRef(fn);
  ref.current = fn;
  useEffect(() => {
    if (!running) return undefined;
    const id = setInterval(() => ref.current(), ms);
    return () => clearInterval(id);
  }, [running, ms]);
}
const Tabela = ({ head, rows, hi }) => (
  <div style={{ overflowX: 'auto', maxWidth: '100%' }}>
    <table style={{ borderCollapse: 'collapse', fontFamily: 'var(--f-mono)', fontSize: '.85rem' }}>
      <thead><tr>{head.map((h, i) => <th key={i} style={{ padding: '4px 10px', borderBottom: '2px solid var(--muted)', color: 'var(--ink-2)', textAlign: 'center' }}>{h}</th>)}</tr></thead>
      <tbody>{rows.map((r, i) => (
        <tr key={i} style={{ background: hi === i ? 'color-mix(in srgb, var(--accent) 16%, transparent)' : undefined }}>
          {r.map((c, j) => <td key={j} style={{ padding: '4px 10px', borderBottom: '1px solid color-mix(in srgb, var(--muted) 40%, transparent)', textAlign: 'center' }}>{c}</td>)}
        </tr>))}</tbody>
    </table>
  </div>
);

// =====================================================================
// 1. Indução: efeito dominó
// =====================================================================
const FORMULAS = {
  soma: { nome: '1 + 2 + ... + n', termo: (k) => k, f: (n) => (n * (n + 1)) / 2, tex: '1+2+\\cdots+n=\\frac{n(n+1)}{2}', termoTex: (k) => String(k) },
  impares: { nome: '1 + 3 + ... + (2n−1)', termo: (k) => 2 * k - 1, f: (n) => n * n, tex: '1+3+\\cdots+(2n-1)=n^2', termoTex: (k) => String(2 * k - 1) },
  quadrados: { nome: '1² + 2² + ... + n²', termo: (k) => k * k, f: (n) => (n * (n + 1) * (2 * n + 1)) / 6, tex: '1^2+2^2+\\cdots+n^2=\\frac{n(n+1)(2n+1)}{6}', termoTex: (k) => k + '^2' },
};
function InducaoDomino({ formula = 'soma' }) {
  const [fk, setFk] = useState(FORMULAS[formula] ? formula : 'soma');
  const [n, setN] = useState(8);
  const [caidas, setCaidas] = useState(0);
  const [auto, setAuto] = useState(false);
  const F = FORMULAS[fk];
  useTimer(auto, () => setCaidas((c) => { if (c >= n) { setAuto(false); return c; } return c + 1; }), 650);
  useEffect(() => { setCaidas(0); setAuto(false); }, [n, fk]);
  const W = 520, H = 150, gap = W / (n + 1);
  const k = caidas;
  let msg;
  if (k === 0) msg = <span>Nenhuma peça caiu ainda. Comece pela <b>base</b>: verifique <Tex>{'P(1)'}</Tex>.</span>;
  else if (k === 1) msg = <span><b>Base:</b> <Tex>{'P(1)'}</Tex>: lado esquerdo = {F.termo(1)}, lado direito = {F.f(1)}. Verdadeira! A primeira peça caiu.</span>;
  else msg = <span><b>Passo indutivo</b> (de <Tex>{'k=' + (k - 1)}</Tex> para <Tex>{'k+1=' + k}</Tex>): supondo <Tex>{'P(' + (k - 1) + ')'}</Tex>, a soma até {k - 1} vale {F.f(k - 1)}. Somando o próximo termo <Tex>{F.termoTex(k)}</Tex>: {F.f(k - 1)} + {F.termo(k)} = {F.f(k - 1) + F.termo(k)}, que é exatamente a fórmula em {k}: {F.f(k)}. Confere.</span>;
  return (
    <Widget title="Indução: o efeito dominó" hint="A base derruba a 1ª peça; o passo indutivo garante que cada peça derruba a seguinte. Avance passo a passo ou derrube todas.">
      <Row>{Object.entries(FORMULAS).map(([key, v]) => <Chip key={key} on={key === fk} onClick={() => setFk(key)}>{v.nome}</Chip>)}</Row>
      <div style={{ margin: '6px 0' }}><Tex display>{F.tex}</Tex></div>
      <Slider label="peças (n)" value={n} onChange={setN} min={3} max={12} />
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', maxWidth: W }}>
        <line x1="0" y1={H - 20} x2={W} y2={H - 20} stroke="var(--muted)" strokeWidth="2" />
        {Array.from({ length: n }, (_, i) => {
          const x = gap * (i + 1), fallen = i < k;
          return (
            <g key={i} transform={`rotate(${fallen ? 62 : 0} ${x + 9} ${H - 20})`} style={{ transition: 'transform .45s' }}>
              <rect x={x - 9} y={H - 100} width="18" height="80" rx="3"
                fill={fallen ? 'var(--accent)' : 'var(--card)'} stroke="var(--accent)" strokeWidth="2" />
              {!fallen && <text x={x} y={H - 55} textAnchor="middle" fontSize="12" fill="currentColor">{i + 1}</text>}
            </g>);
        })}
      </svg>
      <Row>
        <Btn kind="primary" onClick={() => setCaidas((c) => Math.min(n, c + 1))} disabled={k >= n}>{k === 0 ? 'Verificar a base P(1)' : 'Passo indutivo →'}</Btn>
        <Btn onClick={() => setAuto(true)} disabled={k >= n || auto}>Derrubar todas</Btn>
        <Btn onClick={() => { setAuto(false); setCaidas(0); }}>Reiniciar</Btn>
      </Row>
      <Out tone={k >= n ? 'ok' : 'info'}>{msg}{k >= n && <span> Todas as {n} peças caíram — e o mesmo argumento continua para sempre: vale para todo <Tex>{'n\\ge 1'}</Tex>.</span>}</Out>
    </Widget>
  );
}

// =====================================================================
// 2. Soma de Gauss visual
// =====================================================================
function SomaVisual({ inicial = 6 }) {
  const [n, setN] = useState(inicial);
  const [copia, setCopia] = useState(false);
  const cell = Math.min(34, Math.floor(300 / (n + 1)));
  const W = (n + 1) * cell + 2, H = n * cell + 2;
  const S = (n * (n + 1)) / 2;
  const quads = [];
  for (let c = 0; c <= n; c++) {
    for (let r = 0; r < n; r++) {
      // r = altura a partir de baixo (0..n-1). Coluna c (0..n-1) da escada original tem c+1 quadrados.
      const orig = c < n && r < c + 1;
      // a cópia girada ocupa o restante: coluna c tem n - c quadrados vindos de cima
      if (!orig && !copia) continue;
      quads.push(<rect key={c + '-' + r} x={1 + c * cell} y={1 + (n - 1 - r) * cell} width={cell - 2} height={cell - 2} rx="3"
        fill={orig ? 'var(--accent)' : 'var(--accent-2)'} opacity={orig ? 0.9 : 0.55} />);
    }
  }
  return (
    <Widget title="A soma 1 + 2 + ... + n em figura" hint="Cada coluna k tem k quadradinhos. Junte uma cópia girada e veja um retângulo n × (n+1).">
      <Slider label="n" value={n} onChange={setN} min={1} max={14} />
      <Row><Btn kind="primary" onClick={() => setCopia(!copia)}>{copia ? 'Esconder a cópia' : 'Encaixar uma cópia girada'}</Btn></Row>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', maxWidth: Math.max(W, 200) }}>{quads}</svg>
      <Out tone={copia ? 'ok' : 'info'}>
        {copia
          ? <span>Duas somas formam um retângulo {n} × {n + 1} = {n * (n + 1)} quadradinhos. Logo <Tex>{'2S=' + n + '\\cdot' + (n + 1) + '\\Rightarrow S=' + S}</Tex>, isto é, <Tex>{'S=\\frac{n(n+1)}{2}'}</Tex>.</span>
          : <span>1 + 2 + ... + {n} = {S} quadradinhos laranja. Como contar sem somar um por um?</span>}
      </Out>
    </Widget>
  );
}

// =====================================================================
// 3. Torre de Hanói
// =====================================================================
function hanoiMoves(n, a, b, c, out) { if (n === 0) return; hanoiMoves(n - 1, a, c, b, out); out.push([a, c]); hanoiMoves(n - 1, b, a, c, out); }
function Hanoi({ inicial = 3 }) {
  const [n, setN] = useState(inicial);
  const init = (k) => [Array.from({ length: k }, (_, i) => k - i), [], []];
  const [pegs, setPegs] = useState(init(inicial));
  const [sel, setSel] = useState(null);
  const [moves, setMoves] = useState(0);
  const [auto, setAuto] = useState(null); // { list, i }
  const [aviso, setAviso] = useState('');
  const reset = (k) => { setPegs(init(k)); setSel(null); setMoves(0); setAuto(null); setAviso(''); };
  useEffect(() => { reset(n); }, [n]); // eslint-disable-line react-hooks/exhaustive-deps
  const aplicar = (p, from, to) => {
    const d = p[from][p[from].length - 1];
    if (d === undefined) return null;
    const top = p[to][p[to].length - 1];
    if (top !== undefined && top < d) return null;
    const q = p.map((x) => x.slice()); q[from].pop(); q[to].push(d); return q;
  };
  const mover = (from, to) => {
    const q = aplicar(pegs, from, to);
    if (!q) { setAviso('Proibido: disco maior sobre disco menor!'); return; }
    setPegs(q); setMoves((m) => m + 1); setAviso('');
  };
  useTimer(!!auto, () => {
    if (!auto) return;
    if (auto.i >= auto.list.length) { setAuto(null); return; }
    const [f, t] = auto.list[auto.i];
    setPegs((p) => aplicar(p, f, t) || p);
    setMoves((m) => m + 1);
    setAuto({ ...auto, i: auto.i + 1 });
  }, Math.max(120, 900 / n));
  const clique = (i) => {
    if (auto) return;
    if (sel === null) { if (pegs[i].length) setSel(i); }
    else { if (sel !== i) mover(sel, i); setSel(null); }
  };
  const minimo = 2 ** n - 1;
  const W = 480, H = 170, pw = W / 3;
  const ok = pegs[2].length === n;
  return (
    <Widget title="Torre de Hanói" hint="Clique numa haste para pegar o disco do topo e noutra para soltá-lo. Leve tudo para a 3ª haste. Quantos movimentos, no mínimo?">
      <Slider label="discos" value={n} onChange={setN} min={1} max={7} />
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', maxWidth: W, cursor: 'pointer' }}>
        {pegs.map((peg, i) => (
          <g key={i} onClick={() => clique(i)}>
            <rect x={i * pw} y="0" width={pw} height={H} fill={sel === i ? 'color-mix(in srgb, var(--accent) 12%, transparent)' : 'transparent'} />
            <rect x={i * pw + pw / 2 - 4} y="30" width="8" height={H - 45} fill="var(--muted)" rx="3" />
            <rect x={i * pw + 10} y={H - 16} width={pw - 20} height="8" fill="var(--muted)" rx="3" />
            {peg.map((d, j) => {
              const w = 24 + (d / n) * (pw - 44);
              return <rect key={d} x={i * pw + pw / 2 - w / 2} y={H - 16 - (j + 1) * 16} width={w} height="14" rx="3"
                fill={CORES[(d - 1) % 5]} stroke={sel === i && j === peg.length - 1 ? 'var(--ink)' : 'none'} strokeWidth="2" />;
            })}
          </g>))}
      </svg>
      <Row>
        <Btn kind="primary" onClick={() => { reset(n); const l = []; hanoiMoves(n, 0, 1, 2, l); setAuto({ list: l, i: 0 }); }}>Resolver sozinho (mínimo)</Btn>
        <Btn onClick={() => reset(n)}>Reiniciar</Btn>
      </Row>
      {aviso && <Out tone="bad">{aviso}</Out>}
      <Out tone={ok ? 'ok' : 'info'}>
        Movimentos: <b>{moves}</b> · mínimo possível: <b>{minimo}</b> = <Tex>{'2^{' + n + '}-1'}</Tex>.
        {' '}Por quê? Para mover {n} discos, é preciso mover os {n - 1} de cima para a haste auxiliar (<Tex>{'T_{' + (n - 1) + '}'}</Tex>), o maior (1 movimento) e depois os {n - 1} por cima dele (<Tex>{'T_{' + (n - 1) + '}'}</Tex>): <Tex>{'T_n = 2T_{n-1}+1'}</Tex>. Por indução, <Tex>{'T_n = 2^n - 1'}</Tex>.
        {ok && moves === minimo && <b> Perfeito: você usou o mínimo!</b>}
      </Out>
    </Widget>
  );
}

// =====================================================================
// 4. Explorador de divisores
// =====================================================================
function Divisores({ inicial = 36 }) {
  const [n, setN] = useState(inicial);
  const [par, setPar] = useState(null);
  const ds = divisors(n);
  const s = sumDivisors(n);
  const raiz = Math.sqrt(n);
  const tipo = n === 1 ? 'nem primo nem composto' : ds.length === 2 ? 'primo' : 'composto';
  const clas = s - n === n ? 'perfeito' : s - n > n ? 'abundante' : 'deficiente';
  return (
    <Widget title="Explorador de divisores" hint="Mova o controle. Clique num divisor para ver seu 'par' d · (n/d) = n. Repare que os pares se espelham em torno de √n.">
      <Slider label="n" value={n} onChange={(v) => { setN(v); setPar(null); }} min={1} max={360} />
      <Row gap={6}>{ds.map((d) => (
        <Chip key={d} on={par === d || par === n / d} tone={d === raiz ? 'warn' : undefined} onClick={() => setPar(d)}>{d}</Chip>))}</Row>
      <Out>
        {par !== null
          ? <span><Tex>{par + ' \\cdot ' + n / par + ' = ' + n}</Tex> — cada divisor <Tex>{'d'}</Tex> tem um parceiro <Tex>{'n/d'}</Tex>, e um dos dois é <Tex>{'\\le \\sqrt{n} \\approx ' + raiz.toFixed(2)}</Tex>.</span>
          : <span>Clique num divisor para ver seu par.</span>}
      </Out>
      <Out tone="info">
        <Tex>{'n = ' + fatTex(n)}</Tex> · <Tex>{'\\tau(n) = ' + ds.length}</Tex> divisores · <Tex>{'\\sigma(n) = ' + s}</Tex> · {n} é <b>{tipo}</b>{n > 1 && <span> e <b>{clas}</b> (soma dos divisores próprios = {s - n})</span>}.
        {Number.isInteger(raiz) && <span> Como {n} é quadrado perfeito, {raiz} é o seu próprio par, e por isso τ(n) é ímpar.</span>}
      </Out>
    </Widget>
  );
}

// =====================================================================
// 5. Divisão euclidiana na reta
// =====================================================================
function DivisaoEuclidiana({ a: a0 = 47, b: b0 = 6 }) {
  const [a, setA] = useState(a0);
  const [b, setB] = useState(b0);
  const A = clampInt(a, -300, 300, 0), B = clampInt(b, 1, 40, 1);
  const q = Math.floor(A / B), r = A - B * q;
  const trunc = Math.trunc(A / B), rt = A - B * trunc;
  const lo = Math.min(0, q * B) - B, hi = Math.max(0, A) + B;
  const W = 540, H = 120, sx = (x) => 20 + ((x - lo) / (hi - lo)) * (W - 40);
  const jumps = [];
  const passo = q >= 0 ? 1 : -1;
  for (let i = 0; i !== q && jumps.length < 80; i += passo) jumps.push([i * B, (i + passo) * B]);
  const ticks = [];
  for (let m = Math.ceil(lo / B) * B; m <= hi; m += B) ticks.push(m);
  return (
    <Widget title="Divisão euclidiana na reta" hint="Partindo de 0, damos saltos de tamanho b até o maior múltiplo de b que não passa de a. O que sobra é o resto r, com 0 ≤ r < b. Teste também a negativo!">
      <Row><NumIn label="a" value={a} onChange={setA} /><NumIn label="b (> 0)" value={b} onChange={setB} min={1} /></Row>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', maxWidth: W }}>
        <line x1="10" y1="80" x2={W - 10} y2="80" stroke="var(--muted)" strokeWidth="2" />
        {ticks.map((m) => (
          <g key={m}><line x1={sx(m)} y1="74" x2={sx(m)} y2="86" stroke="var(--ink-2)" />
            {ticks.length < 26 && <text x={sx(m)} y="102" textAnchor="middle" fontSize="11" fill="currentColor">{m}</text>}</g>))}
        {jumps.map(([u, v], i) => {
          const x1 = sx(u), x2 = sx(v), mx = (x1 + x2) / 2;
          return <path key={i} d={`M${x1} 78 Q${mx} ${78 - Math.min(40, Math.abs(x2 - x1) * 0.6)} ${x2} 78`} fill="none" stroke="var(--accent)" strokeWidth="2" />;
        })}
        <line x1={sx(q * B)} y1="80" x2={sx(A)} y2="80" stroke="var(--ok)" strokeWidth="6" strokeLinecap="round" />
        <circle cx={sx(0)} cy="80" r="4" fill="var(--ink)" />
        <circle cx={sx(A)} cy="80" r="6" fill="var(--pen)" />
        <text x={sx(A)} y="54" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--pen)">a = {A}</text>
      </svg>
      <Out tone="ok">
        <Tex>{A + ' = ' + B + ' \\cdot (' + q + ') + ' + r}</Tex>, com <Tex>{'0 \\le ' + r + ' < ' + B}</Tex>. Quociente <b>q = {q}</b> ({Math.abs(q)} saltos {q < 0 ? 'para a esquerda' : 'para a direita'}), resto <b>r = {r}</b> (trecho verde).
      </Out>
      {A < 0 && rt !== r && (
        <Out tone="bad">Cuidado: a calculadora "trunca" e daria <Tex>{A + ' = ' + B + '\\cdot(' + trunc + ') + (' + rt + ')'}</Tex>, mas resto negativo não vale! O correto é descer até o múltiplo {q * B}, que fica à esquerda de a: <Tex>{'q = \\lfloor a/b \\rfloor = ' + q}</Tex>.</Out>
      )}
    </Widget>
  );
}

// =====================================================================
// 6. Conversor de bases (divisões sucessivas)
// =====================================================================
const DIG = '0123456789ABCDEF';
function ConversorBases({ inicial = 2024, base = 2 }) {
  const [n, setN] = useState(inicial);
  const [b, setB] = useState(base);
  const [txt, setTxt] = useState('11111101000');
  const [b2, setB2] = useState(2);
  const N = clampInt(n, 0, 1e9, 0);
  const passos = [];
  let x = N;
  if (x === 0) passos.push([0, 0, 0]);
  while (x > 0) { passos.push([x, Math.floor(x / b), x % b]); x = Math.floor(x / b); }
  const res = passos.map((p) => DIG[p[2]]).reverse().join('');
  const expansao = [...res].map((c, i) => (DIG.indexOf(c) === 0 ? null : DIG.indexOf(c) + '\\cdot ' + b + '^{' + (res.length - 1 - i) + '}')).filter(Boolean).join(' + ') || '0';
  const limpo = String(txt).toUpperCase().replace(/[^0-9A-F]/g, '');
  const invalido = [...limpo].find((c) => DIG.indexOf(c) >= b2);
  const horner = [];
  let acc = 0;
  if (!invalido) for (const c of limpo) { const d = DIG.indexOf(c); horner.push([acc, d, acc * b2 + d]); acc = acc * b2 + d; }
  return (
    <Widget title="Conversor de bases passo a passo" hint="Decimal → base b: divida sucessivamente por b e leia os restos de baixo para cima. Base b → decimal: método de Horner (multiplique pela base e some o próximo algarismo)." wide>
      <Row><NumIn label="n (decimal)" value={n} onChange={setN} min={0} width={120} /><Slider label="base b" value={b} onChange={setB} min={2} max={16} /></Row>
      <Tabela head={['dividendo', 'quociente (÷ ' + b + ')', 'resto']} rows={passos.map((p) => [p[0], p[1], <b style={{ color: 'var(--accent)' }}>{DIG[p[2]]}</b>])} />
      <Out tone="ok">
        Lendo os restos de baixo para cima: <Tex>{N + ' = (' + res + ')_{' + b + '}'}</Tex>
        <div style={{ marginTop: 6 }}><Tex>{'= ' + expansao}</Tex></div>
      </Out>
      <hr style={{ border: 0, borderTop: '1px dashed var(--muted)', width: '100%' }} />
      <Row>
        <label className="wg-num"><span>número na base</span>
          <input value={txt} onChange={(e) => setTxt(e.target.value.slice(0, 24))} style={{ width: 160, fontFamily: 'var(--f-mono)' }} /></label>
        <Slider label="base" value={b2} onChange={setB2} min={2} max={16} />
      </Row>
      {invalido
        ? <Out tone="bad">O algarismo "{invalido}" não existe na base {b2} (só vale de 0 a {DIG[b2 - 1]}).</Out>
        : <><Tabela head={['acumulado', 'próximo algarismo', 'acumulado × ' + b2 + ' + algarismo']} rows={horner.map((h) => [h[0], h[1], h[2]])} />
          <Out tone="ok"><Tex>{'(' + (limpo || '0') + ')_{' + b2 + '} = ' + acc}</Tex> em decimal.</Out></>}
    </Widget>
  );
}

// =====================================================================
// 7. Critérios de divisibilidade
// =====================================================================
function CriteriosDivisibilidade({ inicial = 123456 }) {
  const [s, setS] = useState(String(inicial));
  const dig = String(s).replace(/\D/g, '').replace(/^0+(?=\d)/, '') || '0';
  const N = BigInt(dig);
  const ds = [...dig].map(Number);
  const soma = ds.reduce((a, c) => a + c, 0);
  const rev = ds.slice().reverse();
  const alt = rev.reduce((a, c, i) => a + (i % 2 ? -c : c), 0);
  const ult = ds[ds.length - 1];
  const u2 = Number(dig.slice(-2)), u3 = Number(dig.slice(-3));
  const altTxt = rev.map((c, i) => (i === 0 ? String(c) : (i % 2 ? ' − ' : ' + ') + c)).join('');
  const linhas = [
    [2, 'último algarismo par', 'último = ' + ult],
    [3, 'soma dos algarismos divisível por 3', 'soma = ' + soma],
    [4, 'número formado pelos 2 últimos divisível por 4', '…' + dig.slice(-2) + ' → ' + u2],
    [5, 'termina em 0 ou 5', 'último = ' + ult],
    [6, 'divisível por 2 e por 3', 'par? ' + (ult % 2 === 0 ? 'sim' : 'não') + '; soma = ' + soma],
    [8, '3 últimos algarismos divisíveis por 8', '…' + dig.slice(-3) + ' → ' + u3],
    [9, 'soma dos algarismos divisível por 9', 'soma = ' + soma],
    [10, 'termina em 0', 'último = ' + ult],
    [11, 'soma alternada (da direita p/ esquerda) divisível por 11', altTxt.length > 40 ? 'soma alternada = ' + alt : altTxt + ' = ' + alt],
  ];
  const testa = (d) => {
    switch (d) {
      case 2: return ult % 2 === 0; case 3: return soma % 3 === 0; case 4: return u2 % 4 === 0; case 5: return ult % 5 === 0;
      case 6: return ult % 2 === 0 && soma % 3 === 0; case 8: return u3 % 8 === 0; case 9: return soma % 9 === 0;
      case 10: return ult === 0; default: return alt % 11 === 0;
    }
  };
  return (
    <Widget title="Laboratório de critérios de divisibilidade" hint="Digite um número (pode ser enorme). Para cada divisor, veja a conta que o critério manda fazer — e confira com a divisão de verdade." wide>
      <label className="wg-num"><span>n =</span>
        <input value={s} onChange={(e) => setS(e.target.value.replace(/\D/g, '').slice(0, 40))} style={{ width: 260, fontFamily: 'var(--f-mono)' }} /></label>
      <Tabela head={['d', 'critério', 'conta', 'veredito', 'resto real de n ÷ d']}
        rows={linhas.map(([d, crit, conta]) => {
          const ok = testa(d); const real = Number(N % BigInt(d));
          return [<b>{d}</b>, crit, conta, <span style={{ color: ok ? 'var(--ok)' : 'var(--pen)', fontWeight: 700 }}>{ok ? 'divide' : 'não divide'}</span>, real];
        })} />
      <Out>Por que funciona? <Tex>{'10 = 9 + 1'}</Tex>, então cada <Tex>{'10^k'}</Tex> deixa resto 1 na divisão por 3 e por 9: o número e a soma dos seus algarismos deixam o <b>mesmo resto</b> (aqui, {soma % 9} por 9). E <Tex>{'10 = 11 - 1'}</Tex>: as potências de 10 deixam restos <Tex>{'1, -1, 1, -1, \\ldots'}</Tex> por 11 — daí a soma alternada (aqui, resto {mod(alt, 11)} por 11).</Out>
    </Widget>
  );
}

// =====================================================================
// 8. Algoritmo de Euclides + Bézout
// =====================================================================
function EuclidesPassos({ a: a0 = 252, b: b0 = 198 }) {
  const [a, setA] = useState(a0);
  const [b, setB] = useState(b0);
  const [k, setK] = useState(1);
  const A = clampInt(a, 1, 1000000, 1), B = clampInt(b, 1, 1000000, 1);
  const rows = useMemo(() => {
    const out = [];
    let r0 = A, r1 = B, s0 = 1, s1 = 0, t0 = 0, t1 = 1;
    while (r1 !== 0) {
      const q = Math.floor(r0 / r1), r2 = r0 - q * r1;
      const s2 = s0 - q * s1, t2 = t0 - q * t1;
      out.push({ r0, r1, q, r2, s2, t2 });
      [r0, r1, s0, s1, t0, t1] = [r1, r2, s1, s2, t1, t2];
    }
    return { out, d: r0, x: s0, y: t0 };
  }, [A, B]);
  useEffect(() => setK(1), [A, B]);
  const vis = rows.out.slice(0, k);
  const fim = k >= rows.out.length;
  const { d, x, y } = rows;
  return (
    <Widget title="Algoritmo de Euclides e coeficientes de Bézout" hint="Cada linha divide o divisor anterior pelo resto anterior. O último resto não nulo é o mdc. A coluna da direita escreve cada resto como combinação de a e b (Euclides estendido)." wide>
      <Row><NumIn label="a" value={a} onChange={setA} min={1} /><NumIn label="b" value={b} onChange={setB} min={1} /></Row>
      <Tabela head={['passo', 'divisão', 'resto como combinação de a e b']}
        hi={fim && rows.out.length > 1 ? rows.out.length - 2 : undefined}
        rows={vis.map((r, i) => [i + 1, <Tex>{r.r0 + ' = ' + r.r1 + '\\cdot ' + r.q + ' + ' + r.r2}</Tex>,
          r.r2 === 0 ? <span style={{ color: 'var(--ink-2)' }}>resto 0: parou!</span> : <Tex>{r.r2 + ' = ' + A + '\\cdot(' + r.s2 + ') + ' + B + '\\cdot(' + r.t2 + ')'}</Tex>])} />
      <Row>
        <Btn kind="primary" onClick={() => setK(k + 1)} disabled={fim}>Próximo passo</Btn>
        <Btn onClick={() => setK(rows.out.length)} disabled={fim}>Mostrar tudo</Btn>
        <Btn onClick={() => setK(1)}>Recomeçar</Btn>
      </Row>
      {fim && (
        <Out tone="ok">
          <Tex>{'\\mathrm{mdc}(' + A + ',' + B + ') = ' + d}</Tex> (último resto não nulo). Bézout: <Tex>{A + '\\cdot(' + x + ') + ' + B + '\\cdot(' + y + ') = ' + d}</Tex>.
          {' '}E ainda: <Tex>{'\\mathrm{mmc}(' + A + ',' + B + ') = \\frac{' + A + '\\cdot ' + B + '}{' + d + '} = ' + lcm(A, B)}</Tex>.
        </Out>)}
    </Widget>
  );
}

// =====================================================================
// 9. MDC geométrico: retângulo ladrilhado por quadrados
// =====================================================================
function MdcRetangulo({ a: a0 = 21, b: b0 = 8 }) {
  const [a, setA] = useState(a0);
  const [b, setB] = useState(b0);
  const [k, setK] = useState(999);
  const quads = useMemo(() => {
    const out = []; let x = 0, y = 0, w = a, h = b, etapa = 0;
    while (w > 0 && h > 0) {
      if (w >= h) { const q = Math.floor(w / h); for (let i = 0; i < q; i++) out.push({ x: x + i * h, y, s: h, etapa }); x += q * h; w -= q * h; }
      else { const q = Math.floor(h / w); for (let i = 0; i < q; i++) out.push({ x, y: y + i * w, s: w, etapa }); y += q * w; h -= q * w; }
      etapa++;
    }
    return out;
  }, [a, b]);
  const etapas = useMemo(() => {
    const out = []; let r0 = Math.max(a, b), r1 = Math.min(a, b);
    while (r1) { out.push(r0 + ' = ' + Math.floor(r0 / r1) + '\\cdot ' + r1 + ' + ' + (r0 % r1)); [r0, r1] = [r1, r0 % r1]; }
    return out;
  }, [a, b]);
  useEffect(() => setK(999), [a, b]);
  const sc = Math.min(480 / a, 260 / b);
  const nEt = etapas.length;
  const kk = Math.min(k, nEt);
  return (
    <Widget title="MDC geométrico: ladrilhando um retângulo" hint="Corte do retângulo a × b o maior quadrado possível, quantas vezes couber; repita com o retângulo que sobrou. O lado do último quadrado é o mdc — e cada etapa é uma divisão do algoritmo de Euclides.">
      <Slider label="a" value={a} onChange={setA} min={1} max={60} />
      <Slider label="b" value={b} onChange={setB} min={1} max={40} />
      <svg viewBox={`-2 -2 ${a * sc + 4} ${b * sc + 4}`} style={{ width: '100%', maxWidth: a * sc + 4 }}>
        <rect x="0" y="0" width={a * sc} height={b * sc} fill="none" stroke="var(--ink-2)" strokeWidth="2" strokeDasharray="5 4" />
        {quads.filter((q) => q.etapa < kk).map((q, i) => (
          <g key={i}>
            <rect x={q.x * sc} y={q.y * sc} width={q.s * sc} height={q.s * sc} fill={CORES[q.etapa % CORES.length]} fillOpacity="0.35" stroke={CORES[q.etapa % CORES.length]} strokeWidth="2" />
            {q.s * sc > 22 && <text x={(q.x + q.s / 2) * sc} y={(q.y + q.s / 2) * sc + 5} textAnchor="middle" fontSize="13" fill="currentColor">{q.s}</text>}
          </g>))}
      </svg>
      <Row>
        <Btn onClick={() => setK(Math.max(0, kk - 1))}>← etapa</Btn>
        <Btn kind="primary" onClick={() => setK(Math.min(nEt, kk + 1))}>etapa →</Btn>
      </Row>
      <Out tone={kk >= nEt ? 'ok' : 'info'}>
        {kk === 0 && <span>Retângulo {a} × {b} vazio. Avance as etapas.</span>}
        {etapas.slice(0, kk).map((e, i) => <div key={i}><Tex>{e}</Tex></div>)}
        {kk >= nEt && <div>Quadrados de lado <b>{gcd(a, b)}</b> ladrilham tudo: <Tex>{'\\mathrm{mdc}(' + a + ',' + b + ') = ' + gcd(a, b)}</Tex>.</div>}
      </Out>
    </Widget>
  );
}

// =====================================================================
// 10. Equação diofantina: a reta e seus pontos inteiros
// =====================================================================
function DiofantinaReta({ a: a0 = 3, b: b0 = 5, c: c0 = 47 }) {
  const [a, setA] = useState(a0);
  const [b, setB] = useState(b0);
  const [c, setC] = useState(c0);
  const [t, setT] = useState(0);
  const d = gcd(a, b);
  const temSol = c % d === 0;
  const xmin = Math.min(-3, Math.floor(c / a) - 3), xmax = Math.max(12, Math.ceil(c / a) + 3);
  const ymin = Math.min(-3, Math.floor(c / b) - 3), ymax = Math.max(12, Math.ceil(c / b) + 3);
  let x0 = 0, y0 = 0;
  const pts = [];
  const p = b / d, q = a / d;
  if (temSol) {
    const [, u, v] = egcd(a, b);
    x0 = u * (c / d); y0 = v * (c / d);
    // normaliza para o menor x >= 0
    const s = Math.ceil(-x0 / p);
    x0 += p * s; y0 -= q * s;
    for (let k = Math.ceil((xmin - x0) / p); k <= Math.floor((xmax - x0) / p); k++) {
      const X = x0 + p * k, Y = y0 - q * k;
      if (Y >= ymin && Y <= ymax) pts.push({ k, X, Y });
    }
  }
  const tmin = pts.length ? pts[0].k : 0, tmax = pts.length ? pts[pts.length - 1].k : 0;
  useEffect(() => setT(0), [a, b, c]);
  const tt = Math.max(tmin, Math.min(tmax, t));
  const P = pts.find((o) => o.k === tt);
  const naturais = temSol ? pts.filter((o) => o.X >= 0 && o.Y >= 0).length : 0;
  const sinal = (v) => (v < 0 ? ' - ' + -v : ' + ' + v);
  return (
    <Widget title="A reta ax + by = c e seus pontos inteiros" hint="As soluções inteiras são os pontos da reta com coordenadas inteiras, igualmente espaçados. Mova t para pular de uma solução à próxima." wide>
      <Row>
        <Slider label="a" value={a} onChange={setA} min={1} max={12} />
        <Slider label="b" value={b} onChange={setB} min={1} max={12} />
        <Slider label="c" value={c} onChange={setC} min={-40} max={90} />
      </Row>
      <Plot xmin={xmin} xmax={xmax} ymin={ymin} ymax={ymax} width={520} height={340}
        fns={[{ f: (x) => (c - a * x) / b }]}
        points={pts.map((o) => ({ x: o.X, y: o.Y, r: o.k === tt ? 7 : 4, color: o.k === tt ? 'var(--pen)' : (o.X >= 0 && o.Y >= 0 ? 'var(--ok)' : 'var(--accent-2)'), label: o.k === tt ? '(' + o.X + ', ' + o.Y + ')' : undefined }))} />
      {temSol ? (
        <>
          {pts.length > 1 && <Slider label="t" value={tt} onChange={setT} min={tmin} max={tmax} />}
          <Out tone="ok">
            <Tex>{'\\mathrm{mdc}(' + a + ',' + b + ') = ' + d + ' \\mid ' + c}</Tex>: há infinitas soluções inteiras. Solução geral:
            {' '}<Tex>{'x = ' + x0 + ' + ' + p + 't,\\quad y = ' + y0 + ' - ' + q + 't\\quad (t \\in \\mathbb{Z})'}</Tex>.
            {P && <span> Em <Tex>{'t=' + tt}</Tex>: <Tex>{a + '\\cdot(' + P.X + ')' + sinal(b) + '\\cdot(' + P.Y + ') = ' + c}</Tex>.</span>}
            <div>Soluções com <Tex>{'x, y \\ge 0'}</Tex> (pontos verdes): <b>{naturais}</b>.</div>
          </Out>
        </>
      ) : (
        <Out tone="bad"><Tex>{'\\mathrm{mdc}(' + a + ',' + b + ') = ' + d}</Tex> não divide {c}: a reta não passa por <b>nenhum</b> ponto de coordenadas inteiras (o lado esquerdo é sempre múltiplo de {d}).</Out>
      )}
    </Widget>
  );
}

// =====================================================================
// 11. Problema das moedas (Frobenius)
// =====================================================================
function Frobenius({ a: a0 = 3, b: b0 = 5 }) {
  const [a, setA] = useState(a0);
  const [b, setB] = useState(b0);
  const [sel, setSel] = useState(null);
  const d = gcd(a, b);
  const N = Math.max(30, Math.min(120, a * b + Math.max(a, b) + 5));
  const rep = (n) => { for (let x = 0; a * x <= n; x++) if ((n - a * x) % b === 0) return [x, (n - a * x) / b]; return null; };
  const lista = Array.from({ length: N + 1 }, (_, n) => ({ n, r: rep(n) }));
  const nao = lista.filter((o) => !o.r).map((o) => o.n);
  const g = a * b - a - b;
  const rs = sel !== null ? rep(sel) : null;
  return (
    <Widget title="Moedas de a e b: que valores dá para pagar?" hint="Um valor n é pagável se n = a·x + b·y com x, y ≥ 0 (quantidades de moedas). Clique num número para ver como pagá-lo.">
      <Slider label="moeda a" value={a} onChange={(v) => { setA(v); setSel(null); }} min={1} max={12} />
      <Slider label="moeda b" value={b} onChange={(v) => { setB(v); setSel(null); }} min={1} max={12} />
      <Row gap={5}>{lista.map(({ n, r }) => <Chip key={n} tone={r ? 'ok' : 'bad'} on={sel === n} onClick={() => setSel(n)}>{n}</Chip>)}</Row>
      {sel !== null && <Out>{rs ? <Tex>{sel + ' = ' + a + '\\cdot ' + rs[0] + ' + ' + b + '\\cdot ' + rs[1]}</Tex> : <span>{sel} <b>não</b> pode ser pago com moedas de {a} e {b}.</span>}</Out>}
      {d > 1
        ? <Out tone="bad"><Tex>{'\\mathrm{mdc}(' + a + ',' + b + ')=' + d + ' > 1'}</Tex>: só múltiplos de {d} são pagáveis — infinitos valores ficam de fora.</Out>
        : a === 1 || b === 1
          ? <Out tone="ok">Com uma moeda de valor 1, todo valor é pagável.</Out>
          : <Out tone="ok">Como <Tex>{'\\mathrm{mdc}(a,b)=1'}</Tex>, a partir de certo ponto <b>tudo</b> é pagável. O maior valor impossível é <Tex>{'ab - a - b = ' + g}</Tex> e há <Tex>{'\\frac{(a-1)(b-1)}{2} = ' + ((a - 1) * (b - 1)) / 2}</Tex> valores impossíveis: {nao.join(', ')}.</Out>}
    </Widget>
  );
}

// =====================================================================
// 12. Crivo de Eratóstenes
// =====================================================================
function CrivoEratostenes({ limite = 100 }) {
  const [N, setN] = useState(limite);
  const [etapa, setEtapa] = useState(0);
  const [auto, setAuto] = useState(false);
  const primosBase = useMemo(() => { const r = []; for (let p = 2; p * p <= N; p++) if (isPrime(p)) r.push(p); return r; }, [N]);
  useEffect(() => { setEtapa(0); setAuto(false); }, [N]);
  useTimer(auto, () => setEtapa((e) => { if (e >= primosBase.length) { setAuto(false); return e; } return e + 1; }), 900);
  const riscadoPor = (n) => { for (let i = 0; i < etapa; i++) { const p = primosBase[i]; if (n % p === 0 && n >= p * p) return i; } return -1; };
  const fim = etapa >= primosBase.length;
  const atual = primosBase[etapa - 1];
  let nPrimos = 0;
  for (let i = 2; i <= N; i++) if (isPrime(i)) nPrimos++;
  return (
    <Widget title="Crivo de Eratóstenes" hint="Para cada primo p, risque seus múltiplos a partir de p². Basta usar primos até √N: quem sobra é primo." wide>
      <Slider label="N" value={N} onChange={setN} min={30} max={200} />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(10, minmax(0, 1fr))', gap: 4, maxWidth: 480 }}>
        {Array.from({ length: N }, (_, i) => i + 1).map((n) => {
          const rp = n === 1 ? -2 : riscadoPor(n);
          const ip = primosBase.indexOf(n);
          const marcado = ip !== -1 && ip < etapa;
          const sobra = fim && rp === -1 && n > 1;
          const destaque = marcado || sobra;
          return (
            <div key={n} style={{
              textAlign: 'center', padding: '3px 0', borderRadius: 4, fontFamily: 'var(--f-mono)', fontSize: '.8rem',
              background: destaque ? 'var(--accent)' : rp >= 0 ? 'transparent' : 'var(--bg-2)',
              color: destaque ? 'white' : rp >= 0 ? CORES[(rp + 1) % CORES.length] : 'var(--ink)',
              textDecoration: rp >= 0 ? 'line-through' : 'none', opacity: n === 1 ? 0.35 : rp >= 0 ? 0.6 : 1,
              outline: atual && n === atual * atual ? '2px solid var(--bad)' : 'none',
            }}>{n}</div>);
        })}
      </div>
      <Row>
        <Btn kind="primary" onClick={() => setEtapa(Math.min(primosBase.length, etapa + 1))} disabled={fim}>{etapa === 0 ? 'Começar pelo 2' : 'Próximo primo'}</Btn>
        <Btn onClick={() => setAuto(true)} disabled={fim || auto}>Automático</Btn>
        <Btn onClick={() => { setEtapa(0); setAuto(false); }}>Reiniciar</Btn>
      </Row>
      <Out tone={fim ? 'ok' : 'info'}>
        {etapa === 0 && <span>O 1 não é primo. O 2 é o primeiro primo: vamos riscar seus múltiplos.</span>}
        {etapa > 0 && !fim && <span>Primo <b>{atual}</b>: riscamos {atual * atual} (= {atual}², com borda), {atual * atual + atual}, {atual * atual + 2 * atual}, … Os múltiplos menores que {atual}² já tinham sido riscados por primos menores.</span>}
        {fim && <span>O próximo primo seria maior que <Tex>{'\\sqrt{' + N + '} \\approx ' + Math.sqrt(N).toFixed(2)}</Tex>. Todo composto <Tex>{'n \\le ' + N}</Tex> tem um fator primo <Tex>{'\\le \\sqrt{n}'}</Tex>, logo já foi riscado. Sobraram <b>{nPrimos}</b> primos até {N}.</span>}
      </Out>
    </Widget>
  );
}

// =====================================================================
// 13. Árvore de fatoração + τ e σ
// =====================================================================
function FatoracaoArvore({ inicial = 360 }) {
  const [n, setN] = useState(inicial);
  const N = clampInt(n, 2, 1000000, 2);
  const cadeia = [];
  let x = N;
  while (x > 1) { const p = factorize(x)[0][0]; cadeia.push([x, p]); x /= p; }
  const f = factorize(N);
  const tau = f.reduce((acc, [, e]) => acc * (e + 1), 1);
  const sigma = f.reduce((acc, [p, e]) => acc * ((p ** (e + 1) - 1) / (p - 1)), 1);
  const step = 44, W = 120 + cadeia.length * 46, H = 40 + cadeia.length * step;
  return (
    <Widget title="Árvore de fatoração e contagem de divisores" hint="Em cada nó, separamos o menor fator primo. As folhas coloridas são primos. Pelo Teorema Fundamental da Aritmética, qualquer árvore termina com as mesmas folhas.">
      <NumIn label="n" value={n} onChange={setN} min={2} width={120} />
      <div style={{ overflowX: 'auto' }}>
        <svg viewBox={`0 0 ${W} ${H}`} style={{ width: Math.min(W, 520), maxWidth: '100%' }}>
          {cadeia.map(([v, p], i) => {
            const cx = 40 + i * 46, cy = 20 + i * step;
            const filho = v / p;
            return (
              <g key={i}>
                <line x1={cx} y1={cy + 6} x2={cx - 22} y2={cy + step - 14} stroke="var(--muted)" strokeWidth="2" />
                {filho > 1 && <line x1={cx} y1={cy + 6} x2={cx + 46} y2={cy + step - 12} stroke="var(--muted)" strokeWidth="2" />}
                <text x={cx} y={cy + 4} textAnchor="middle" fontSize="13" fontWeight="700" fill="currentColor">{v}</text>
                <circle cx={cx - 22} cy={cy + step - 2} r="13" fill="var(--accent)" />
                <text x={cx - 22} y={cy + step + 2} textAnchor="middle" fontSize="12" fontWeight="700" fill="white">{p}</text>
              </g>);
          })}
        </svg>
      </div>
      <Out tone="ok">
        <div><Tex>{N + ' = ' + fatTex(N)}</Tex></div>
        <div><Tex>{'\\tau(' + N + ') = ' + f.map(([, e]) => '(' + e + '+1)').join('') + ' = ' + tau}</Tex> divisores — cada divisor escolhe, para cada primo, um expoente de 0 até o máximo.</div>
        <div><Tex>{'\\sigma(' + N + ') = ' + f.map(([p, e]) => '\\frac{' + p + '^{' + (e + 1) + '}-1}{' + p + '-1}').join('\\cdot ') + ' = ' + sigma}</Tex></div>
      </Out>
    </Widget>
  );
}

// =====================================================================
// 14. Relógio modular
// =====================================================================
function RelogioModular({ m: m0 = 12 }) {
  const [M, setM] = useState(m0);
  const [a, setA] = useState(17);
  const [k, setK] = useState(5);
  const [modo, setModo] = useState('soma');
  const [passos, setPassos] = useState(0);
  const A = clampInt(a, -99999, 99999, 0);
  useEffect(() => setPassos(0), [M, a, k, modo]);
  const seq = [mod(A, M)];
  for (let i = 0; i < passos; i++) seq.push(modo === 'soma' ? mod(seq[i] + k, M) : mod(seq[i] * k, M));
  const R = 110, C = 140;
  const pos = (j) => [C + R * Math.sin((2 * Math.PI * j) / M), C - R * Math.cos((2 * Math.PI * j) / M)];
  const visit = new Set(seq);
  const atual = seq[seq.length - 1];
  const g = gcd(k, M);
  return (
    <Widget title="Relógio modular" hint="Num relógio de m horas, só importa o resto por m. Digite qualquer inteiro (até negativo) e ande com passos de +k ou ×k.">
      <Row>
        <Slider label="m" value={M} onChange={setM} min={2} max={24} />
        <NumIn label="a" value={a} onChange={setA} />
      </Row>
      <Row>
        <Chip on={modo === 'soma'} onClick={() => setModo('soma')}>somar k</Chip>
        <Chip on={modo === 'mult'} onClick={() => setModo('mult')}>multiplicar por k</Chip>
        <Slider label="k" value={k} onChange={setK} min={0} max={M + 3} />
      </Row>
      <svg viewBox="0 0 280 280" style={{ width: '100%', maxWidth: 300 }}>
        <circle cx={C} cy={C} r={R} fill="none" stroke="var(--muted)" strokeWidth="2" />
        {seq.slice(1).map((v, i) => { const [x1, y1] = pos(seq[i]), [x2, y2] = pos(v); return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--accent-2)" strokeWidth="2" opacity="0.7" />; })}
        <line x1={C} y1={C} x2={pos(atual)[0]} y2={pos(atual)[1]} stroke="var(--pen)" strokeWidth="3" strokeLinecap="round" />
        {Array.from({ length: M }, (_, j) => { const [x, y] = pos(j); return (
          <g key={j}><circle cx={x} cy={y} r="14" fill={j === atual ? 'var(--pen)' : visit.has(j) ? 'var(--accent)' : 'var(--card)'} stroke="var(--accent)" strokeWidth="2" />
            <text x={x} y={y + 4} textAnchor="middle" fontSize="12" fontWeight="700" fill={visit.has(j) ? 'white' : 'currentColor'}>{j}</text></g>); })}
      </svg>
      <Row>
        <Btn kind="primary" onClick={() => setPassos(passos + 1)} disabled={passos > 3 * M}>{modo === 'soma' ? '+' + k : '×' + k}</Btn>
        <Btn onClick={() => setPassos(0)}>Voltar ao início</Btn>
      </Row>
      <Out>
        <div><Tex>{A + ' = ' + M + '\\cdot(' + Math.floor(A / M) + ') + ' + mod(A, M)}</Tex>, logo <Tex>{A + ' \\equiv ' + mod(A, M) + ' \\pmod{' + M + '}'}</Tex>.</div>
        <div>Sequência: {seq.join(' → ')}</div>
        {modo === 'soma' && k > 0 && <div>Somando {k} repetidamente, o ponteiro visita <b>{M / g}</b> posições, pois <Tex>{'\\mathrm{mdc}(' + k + ',' + M + ') = ' + g}</Tex>{g === 1 ? ' — todas! (k é invertível mod m)' : ''}.</div>}
        {modo === 'mult' && <div>Multiplicando por {k}: {gcd(k, M) === 1 ? 'como mdc(k, m) = 1, a sequência sempre volta ao ponto de partida (k é invertível).' : 'como mdc(k, m) > 1, informação se perde: a sequência pode cair num ciclo sem voltar ao início.'}</div>}
      </Out>
    </Widget>
  );
}

// =====================================================================
// 15. Tábua de operações em Z_m
// =====================================================================
function TabelaModular({ m: m0 = 12, op: op0 = 'mult' }) {
  const [m, setM] = useState(m0);
  const [op, setOp] = useState(op0);
  const [cel, setCel] = useState(null);
  const f = (i, j) => (op === 'soma' ? (i + j) % m : (i * j) % m);
  const inv = [];
  for (let i = 1; i < m; i++) for (let j = 1; j < m; j++) if ((i * j) % m === 1) { inv.push([i, j]); break; }
  if (m === 1) inv.push([0, 0]);
  const zd = [];
  for (let i = 1; i < m; i++) if (gcd(i, m) > 1) zd.push(i);
  const sz = m > 14 ? 22 : 28;
  return (
    <Widget title="Tábua de operações em ℤ_m" hint="Na multiplicação: células com 1 (verde) mostram pares de inversos; zeros fora da linha e da coluna do 0 (vermelho) denunciam divisores de zero. Clique numa célula." wide>
      <Row>
        <Slider label="m" value={m} onChange={(v) => { setM(v); setCel(null); }} min={2} max={18} />
        <Chip on={op === 'soma'} onClick={() => setOp('soma')}>+ adição</Chip>
        <Chip on={op === 'mult'} onClick={() => setOp('mult')}>× multiplicação</Chip>
      </Row>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ borderCollapse: 'collapse', fontFamily: 'var(--f-mono)', fontSize: m > 14 ? '.7rem' : '.8rem' }}>
          <tbody>
            <tr><td style={{ width: sz, textAlign: 'center', fontWeight: 700 }}>{op === 'soma' ? '+' : '×'}</td>
              {Array.from({ length: m }, (_, j) => <td key={j} style={{ width: sz, textAlign: 'center', fontWeight: 700, color: 'var(--accent)' }}>{j}</td>)}</tr>
            {Array.from({ length: m }, (_, i) => (
              <tr key={i}><td style={{ textAlign: 'center', fontWeight: 700, color: 'var(--accent)' }}>{i}</td>
                {Array.from({ length: m }, (_, j) => {
                  const v = f(i, j);
                  const verde = op === 'mult' && v === 1, vermelho = op === 'mult' && v === 0 && i > 0 && j > 0;
                  const marc = cel && (cel[0] === i || cel[1] === j);
                  return <td key={j} onClick={() => setCel([i, j])} style={{
                    width: sz, height: sz, textAlign: 'center', cursor: 'pointer', borderRadius: 4,
                    background: verde ? 'color-mix(in srgb, var(--ok) 35%, transparent)' : vermelho ? 'color-mix(in srgb, var(--pen) 30%, transparent)' : marc ? 'color-mix(in srgb, var(--accent) 12%, transparent)' : undefined,
                    outline: cel && cel[0] === i && cel[1] === j ? '2px solid var(--accent)' : 'none',
                  }}>{v}</td>;
                })}</tr>))}
          </tbody>
        </table>
      </div>
      {cel && <Out><Tex>{cel[0] + (op === 'soma' ? ' + ' : ' \\cdot ') + cel[1] + ' = ' + (op === 'soma' ? cel[0] + cel[1] : cel[0] * cel[1]) + ' \\equiv ' + f(cel[0], cel[1]) + ' \\pmod{' + m + '}'}</Tex></Out>}
      {op === 'mult'
        ? <Out tone="ok">
            Invertíveis ({inv.length} = <Tex>{'\\varphi(' + m + ')'}</Tex>): {inv.map(([i, j]) => i + '⁻¹ = ' + j).join(', ')}.
            {zd.length > 0 ? <span> Sem inverso (mdc com {m} maior que 1): {zd.join(', ')}.</span> : <span> Todo elemento não nulo é invertível: {m} é primo!</span>}
            {' '}Regra: <Tex>{'a'}</Tex> tem inverso mod {m} <b>se e só se</b> <Tex>{'\\mathrm{mdc}(a,' + m + ')=1'}</Tex>.
          </Out>
        : <Out tone="info">Na adição, cada linha é uma permutação de 0, 1, …, {m - 1}: todo elemento <Tex>{'a'}</Tex> tem um oposto, <Tex>{'m-a'}</Tex>.</Out>}
    </Widget>
  );
}

// =====================================================================
// 16. Ciclos de potências
// =====================================================================
function CiclosPotencias({ a: a0 = 3, m: m0 = 7 }) {
  const [a, setA] = useState(a0);
  const [m, setM] = useState(m0);
  const K = Math.min(Math.max(2 * m, 12), 40);
  const seq = Array.from({ length: K }, (_, i) => modpow(a, i + 1, m));
  const cop = gcd(a, m) === 1;
  let ord = null;
  if (cop) for (let k = 1; k <= m; k++) if (modpow(a, k, m) === 1) { ord = k; break; }
  const ph = phi(m);
  const primo = isPrime(m);
  return (
    <Widget title="Ciclos de potências mod m" hint="Calcule a¹, a², a³, … mod m. Se mdc(a, m) = 1, a sequência volta a 1 e passa a se repetir: o primeiro expoente que dá 1 é a ordem de a. Ela sempre divide φ(m)." wide>
      <Slider label="a" value={a} onChange={setA} min={1} max={30} />
      <Slider label="m" value={m} onChange={setM} min={2} max={40} />
      <Row gap={5}>{seq.map((v, i) => (
        <span key={i} style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center' }}>
          <small style={{ color: 'var(--ink-2)', fontSize: '.7rem' }}>{a}<sup>{i + 1}</sup></small>
          <Chip tone={v === 1 ? 'ok' : undefined} on={!!ord && (i + 1) % ord === 0}>{v}</Chip>
        </span>))}</Row>
      {cop ? (
        <Out tone="ok">
          <div>Ordem de {a} mod {m}: <b>{ord}</b> (a sequência tem período {ord}). <Tex>{'\\varphi(' + m + ') = ' + ph}</Tex> e, de fato, <Tex>{ord + ' \\mid ' + ph}</Tex>.</div>
          <div>Euler: <Tex>{a + '^{\\varphi(' + m + ')} = ' + a + '^{' + ph + '} \\equiv ' + modpow(a, ph, m) + ' \\pmod{' + m + '}'}</Tex>.
            {primo && <span> Como {m} é primo, isso é o Pequeno Teorema de Fermat: <Tex>{a + '^{' + (m - 1) + '} \\equiv 1 \\pmod{' + m + '}'}</Tex>.</span>}</div>
          {ord === ph && ph > 1 && <div>{a} é uma <b>raiz primitiva</b> mod {m}: suas potências percorrem todos os {ph} invertíveis.</div>}
          <div>Truque: para <Tex>{a + '^{N}'}</Tex>, basta o resto de N por {ord}.</div>
        </Out>
      ) : (
        <Out tone="bad"><Tex>{'\\mathrm{mdc}(' + a + ',' + m + ') = ' + gcd(a, m) + ' \\ne 1'}</Tex>: nenhuma potência de {a} dá 1 mod {m} (todas são múltiplas de {gcd(a, m)}). Fermat e Euler exigem <Tex>{'\\mathrm{mdc}(a,m)=1'}</Tex>.</Out>
      )}
    </Widget>
  );
}

// =====================================================================
// 17. Função φ de Euler
// =====================================================================
function PhiExplorer({ inicial = 36 }) {
  const [n, setN] = useState(inicial);
  const f = factorize(n);
  const ph = phi(n);
  const ds = divisors(n);
  return (
    <Widget title="Função φ de Euler" hint="φ(n) conta os números de 1 a n que são primos com n (destacados). Compare a contagem com a fórmula pela fatoração." wide>
      <Slider label="n" value={n} onChange={setN} min={1} max={150} />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(15, minmax(0, 1fr))', gap: 3, maxWidth: 520 }}>
        {Array.from({ length: n }, (_, i) => i + 1).map((k) => {
          const c = gcd(k, n) === 1;
          return <div key={k} title={'mdc(' + k + ', ' + n + ') = ' + gcd(k, n)} style={{ textAlign: 'center', borderRadius: 4, fontFamily: 'var(--f-mono)', fontSize: '.72rem', padding: '2px 0', background: c ? 'var(--accent)' : 'var(--bg-2)', color: c ? 'white' : 'var(--ink-2)' }}>{k}</div>;
        })}
      </div>
      <Out tone="ok">
        <div>Contando: <b>{ph}</b> números destacados. Fórmula: {n === 1 ? <Tex>{'\\varphi(1)=1'}</Tex> :
          <Tex>{'\\varphi(' + n + ') = ' + n + f.map(([p]) => '\\left(1-\\frac{1}{' + p + '}\\right)').join('') + ' = ' + ph}</Tex>}</div>
        {f.length === 1 && f[0][1] === 1 && <div>{n} é primo: <Tex>{'\\varphi(p) = p-1'}</Tex>.</div>}
        {ds.length <= 16 && <div>Curiosidade (Gauss): <Tex>{'\\sum_{d \\mid n} \\varphi(d) = ' + ds.map((d) => phi(d)).join('+') + ' = ' + n}</Tex>.</div>}
      </Out>
    </Widget>
  );
}

// =====================================================================
// 18. Teorema de Wilson: pareando inversos
// =====================================================================
function WilsonPares({ p: p0 = 13 }) {
  const [n, setN] = useState(p0);
  const primo = isPrime(n);
  let fat = 1;
  for (let i = 2; i < n; i++) fat = (fat * i) % n;
  const pares = [], usados = new Set();
  if (primo) for (let a = 2; a <= n - 2; a++) { if (usados.has(a)) continue; const b = modinv(a, n); usados.add(a); usados.add(b); pares.push([a, b]); }
  return (
    <Widget title="Teorema de Wilson: pareando inversos" hint="Em (p−1)! = 1·2·…·(p−1), agrupe cada fator com seu inverso mod p: cada par vale 1. Só sobram 1 e p−1, que são os próprios inversos. Teste também n composto.">
      <Slider label="n" value={n} onChange={setN} min={2} max={43} />
      {primo && n > 3 ? (
        <>
          <Row gap={8}>
            <Chip tone="warn">1</Chip>
            {pares.map(([a, b]) => <Chip key={a} tone="ok">{a}·{b} ≡ 1</Chip>)}
            <Chip tone="warn">{n - 1} ≡ −1</Chip>
          </Row>
          <Out tone="ok"><Tex>{'(' + (n - 1) + ')! \\equiv 1 \\cdot \\underbrace{1 \\cdots 1}_{' + pares.length + '\\text{ pares}} \\cdot (-1) \\equiv -1 \\equiv ' + fat + ' \\pmod{' + n + '}'}</Tex></Out>
        </>
      ) : primo ? (
        <Out tone="ok">Para p = {n}: <Tex>{'(' + (n - 1) + ')! = ' + (n === 2 ? 1 : 2) + ' \\equiv -1 \\pmod{' + n + '}'}</Tex> (não há pares para formar).</Out>
      ) : (
        <Out tone="bad">{n} é composto: <Tex>{'(' + (n - 1) + ')! \\equiv ' + fat + ' \\pmod{' + n + '}'}</Tex>, e não <Tex>{'-1 \\equiv ' + (n - 1)}</Tex>. Um divisor próprio de {n} aparece como fator em <Tex>{'(n-1)!'}</Tex>, então <Tex>{'(n-1)!'}</Tex> e <Tex>{'n'}</Tex> não são coprimos — por isso Wilson <b>caracteriza</b> os primos.{n === 4 && ' (n = 4 é o único composto em que o resto não é 0.)'}</Out>
      )}
    </Widget>
  );
}

// =====================================================================
// 19. Congruência linear ax ≡ b (mod m)
// =====================================================================
function CongruenciaLinear({ a: a0 = 6, b: b0 = 4, m: m0 = 10 }) {
  const [a, setA] = useState(a0);
  const [b, setB] = useState(b0);
  const [m, setM] = useState(m0);
  const A = mod(clampInt(a, -999, 999, 1), m), B = mod(clampInt(b, -999, 999, 0), m);
  const d = gcd(A, m);
  const ok = B % d === 0;
  const a1 = A / d, b1 = B / d, m1 = m / d;
  const inv = ok ? (m1 === 1 ? 0 : modinv(a1, m1)) : null;
  const x0 = ok ? mod(inv * b1, m1) : null;
  const sols = ok ? Array.from({ length: d }, (_, k) => x0 + k * m1) : [];
  return (
    <Widget title="Resolvendo ax ≡ b (mod m)" hint="Tem solução se e só se d = mdc(a, m) divide b; nesse caso há exatamente d soluções mod m. A fileira de baixo confirma por força bruta." wide>
      <Row><NumIn label="a" value={a} onChange={setA} /><NumIn label="b" value={b} onChange={setB} /><Slider label="m" value={m} onChange={setM} min={2} max={40} /></Row>
      <Out>
        <div><b>1.</b> Reduzindo: <Tex>{A + 'x \\equiv ' + B + ' \\pmod{' + m + '}'}</Tex>. <Tex>{'d = \\mathrm{mdc}(' + A + ', ' + m + ') = ' + d}</Tex>. {ok ? <span><Tex>{d + ' \\mid ' + B}</Tex>: há solução!</span> : <span><Tex>{d + ' \\nmid ' + B}</Tex>: <b>sem solução</b> (ax − b nunca é múltiplo de m, pois d divide ax e m mas não b).</span>}</div>
        {ok && d > 1 && <div><b>2.</b> Divida tudo por {d}: <Tex>{a1 + 'x \\equiv ' + b1 + ' \\pmod{' + m1 + '}'}</Tex>.</div>}
        {ok && <div><b>{d > 1 ? 3 : 2}.</b> Inverso de {a1} mod {m1}: <Tex>{a1 + '^{-1} \\equiv ' + inv}</Tex> (Euclides estendido). Então <Tex>{'x \\equiv ' + inv + '\\cdot ' + b1 + ' \\equiv ' + x0 + ' \\pmod{' + m1 + '}'}</Tex>.</div>}
        {ok && <div><b>{d > 1 ? 4 : 3}.</b> Soluções mod {m}: <Tex>{'x \\equiv ' + sols.join(', ') + ' \\pmod{' + m + '}'}</Tex> — {d === 1 ? 'uma única solução' : d + ' soluções, espaçadas de ' + m1}.</div>}
      </Out>
      <Row gap={4}>{Array.from({ length: m }, (_, x) => (
        <span key={x} style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center' }}>
          <small style={{ color: 'var(--ink-2)', fontSize: '.7rem' }}>x={x}</small>
          <Chip tone={(A * x) % m === B ? 'ok' : undefined} on={(A * x) % m === B}>{(A * x) % m}</Chip>
        </span>))}</Row>
      <small style={{ color: 'var(--ink-2)' }}>Valores de {A}x mod {m} para x = 0, …, {m - 1}; em destaque, os que dão {B}.</small>
    </Widget>
  );
}

// =====================================================================
// 20. Teorema Chinês dos Restos
// =====================================================================
function RestoChines() {
  const [eqs, setEqs] = useState([[2, 3], [3, 5], [2, 7]]);
  const [n3, setN3] = useState(true);
  const ativos = n3 ? eqs : eqs.slice(0, 2);
  const lista = ativos.map(([r, m]) => { const M = clampInt(m, 2, 60, 2); return [mod(clampInt(r, -999, 999, 0), M), M]; });
  const set = (i, j, v) => setEqs(eqs.map((e, k) => (k === i ? (j === 0 ? [v, e[1]] : [e[0], v]) : e)));
  const coprimos = lista.every(([, mi], i) => lista.every(([, mj], j) => i >= j || gcd(mi, mj) === 1));
  const L = lista.reduce((acc, [, m]) => lcm(acc, m), 1);
  let sol = null;
  for (let x = 0; x < L; x++) if (lista.every(([r, m]) => x % m === r)) { sol = x; break; }
  const incompat = [];
  lista.forEach(([ri, mi], i) => lista.forEach(([rj, mj], j) => { if (i < j && (ri - rj) % gcd(mi, mj) !== 0) incompat.push([i, j, gcd(mi, mj)]); }));
  const constr = coprimos ? lista.map(([r, m]) => { const Mi = L / m; const yi = modinv(Mi % m, m); return { r, m, Mi, yi }; }) : [];
  const [r1, m1] = lista[0];
  const m2 = lista[1][1], r2 = lista[1][0];
  const nCand = Math.min(40, Math.max(2, Math.ceil(L / m1)));
  const candidatos = Array.from({ length: nCand }, (_, k) => r1 + k * m1);
  return (
    <Widget title="Teorema Chinês dos Restos" hint="Edite as congruências. Veja a busca 'na mão' (andando de m₁ em m₁) e a construção do teorema, que funciona quando os módulos são dois a dois coprimos." wide>
      {ativos.map(([r, m], i) => (
        <Row key={i}><span style={{ fontFamily: 'var(--f-mono)' }}>x ≡</span><NumIn value={r} onChange={(v) => set(i, 0, v)} width={70} />
          <span style={{ fontFamily: 'var(--f-mono)' }}>(mod</span><NumIn value={m} onChange={(v) => set(i, 1, v)} min={2} width={70} /><span style={{ fontFamily: 'var(--f-mono)' }}>)</span></Row>))}
      <Row><Chip on={n3} onClick={() => setN3(!n3)}>{n3 ? '3 congruências (clique para usar 2)' : '2 congruências (clique para usar 3)'}</Chip></Row>
      <div>
        <small style={{ color: 'var(--ink-2)' }}>Candidatos x ≡ {r1} (mod {m1}); em verde, os que também deixam resto {r2} por {m2}{n3 ? '; preenchidos, os que satisfazem todas' : ''}:</small>
        <Row gap={4}>{candidatos.map((x) => {
          const s2 = x % m2 === r2, tudo = lista.every(([r, m]) => x % m === r);
          return <Chip key={x} tone={s2 ? 'ok' : undefined} on={tudo}>{x}</Chip>;
        })}</Row>
      </div>
      {sol === null ? (
        <Out tone="bad">Sistema <b>incompatível</b>: {incompat.map(([i, j, g]) => 'as congruências ' + (i + 1) + ' e ' + (j + 1) + ' deveriam ter restos iguais mod ' + g).join('; ')}. Condição geral: <Tex>{'r_i \\equiv r_j \\pmod{\\mathrm{mdc}(m_i,m_j)}'}</Tex>.</Out>
      ) : (
        <Out tone="ok">
          Solução: <Tex>{'x \\equiv ' + sol + ' \\pmod{' + L + '}'}</Tex>{!coprimos && <span> (módulos não coprimos, mas compatíveis: a solução é única módulo o mmc, {L})</span>}.
          {coprimos && (
            <div style={{ marginTop: 6 }}>
              Construção: <Tex>{'M = ' + lista.map(([, m]) => m).join('\\cdot ') + ' = ' + L}</Tex>, <Tex>{'M_i = M/m_i'}</Tex> e <Tex>{'y_i \\equiv M_i^{-1} \\pmod{m_i}'}</Tex>:
              <Tabela head={['i', 'rᵢ', 'mᵢ', 'Mᵢ', 'yᵢ', 'rᵢ·Mᵢ·yᵢ']} rows={constr.map((c, i) => [i + 1, c.r, c.m, c.Mi, c.yi, c.r * c.Mi * c.yi])} />
              <Tex>{'x \\equiv ' + constr.map((c) => c.r * c.Mi * c.yi).join(' + ') + ' = ' + constr.reduce((s, c) => s + c.r * c.Mi * c.yi, 0) + ' \\equiv ' + sol + ' \\pmod{' + L + '}'}</Tex>
              <div><small>Por quê? <Tex>{'M_j'}</Tex> é múltiplo de <Tex>{'m_i'}</Tex> para <Tex>{'j \\ne i'}</Tex>, então mod <Tex>{'m_i'}</Tex> só sobra <Tex>{'r_i M_i y_i \\equiv r_i'}</Tex>.</small></div>
            </div>)}
        </Out>
      )}
    </Widget>
  );
}

// =====================================================================
// 21. Últimos dígitos de potências
// =====================================================================
function UltimosDigitos({ base = 7, digitos = 1 }) {
  const [a, setA] = useState(base);
  const [dg, setDg] = useState(digitos === 2 ? 2 : 1);
  const [N, setN] = useState(2026);
  const M = dg === 1 ? 10 : 100;
  const visto = new Map(), seq = [];
  let v = mod(a, M), n = 1;
  while (!visto.has(v)) { visto.set(v, n); seq.push(v); v = (v * a) % M; n++; }
  const mu = visto.get(v), per = n - mu; // a^mu ≡ a^(mu+per)
  const E = clampInt(N, 1, 1e15, 1);
  const idx = E < mu ? E : mu + mod(E - mu, per);
  const resp = seq[idx - 1];
  const fmt = (x) => (dg === 2 ? String(x).padStart(2, '0') : String(x));
  return (
    <Widget title="Últimos algarismos de potências" hint="Os últimos algarismos de aⁿ são aⁿ mod 10 (ou mod 100). Eles entram num ciclo: descubra o período e reduza o expoente.">
      <Row>
        <Slider label="a" value={a} onChange={setA} min={2} max={99} />
        <Chip on={dg === 1} onClick={() => setDg(1)}>último algarismo</Chip>
        <Chip on={dg === 2} onClick={() => setDg(2)}>dois últimos</Chip>
      </Row>
      <Row gap={5}>{seq.map((x, i) => (
        <span key={i} style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center' }}>
          <small style={{ color: 'var(--ink-2)', fontSize: '.7rem' }}>n={i + 1}</small>
          <Chip on={i + 1 === idx} tone={i + 1 >= mu ? undefined : 'warn'}>{fmt(x)}</Chip>
        </span>))}<span style={{ color: 'var(--ink-2)' }}>(depois volta para n = {mu})</span></Row>
      <NumIn label="expoente N" value={N} onChange={setN} min={1} width={130} />
      <Out tone="ok">
        Período <b>{per}</b>{mu > 1 && <span> (a partir de n = {mu}; antes há um trecho que não se repete, em amarelo)</span>}.
        {' '}{E >= mu
          ? <span>Como <Tex>{E + ' - ' + mu + ' \\equiv ' + mod(E - mu, per) + ' \\pmod{' + per + '}'}</Tex>, a posição no ciclo é a de n = {idx}.</span>
          : <span>N está antes do ciclo: n = {E}.</span>}
        {' '}Logo <Tex>{a + '^{' + E + '}'}</Tex> termina em <b>{fmt(resp)}</b>. (Conferência direta: <Tex>{a + '^{' + E + '} \\bmod ' + M + ' = ' + modpow(a, E, M)}</Tex>.)
      </Out>
    </Widget>
  );
}

// =====================================================================
// 22. Números perfeitos
// =====================================================================
function NumerosPerfeitos({ inicial = 28 }) {
  const [n, setN] = useState(inicial);
  const N = clampInt(n, 1, 100000, 1);
  const ds = divisors(N).filter((d) => d < N);
  const s = ds.reduce((x, y) => x + y, 0);
  const tipo = s === N ? 'perfeito' : s > N ? 'abundante' : 'deficiente';
  const W = 460, mx = Math.max(s, N) || 1;
  const mers = [2, 3, 5, 7, 11, 13, 17, 19].map((p) => ({ p, M: 2 ** p - 1, primo: isPrime(2 ** p - 1) }));
  return (
    <Widget title="Números perfeitos e primos de Mersenne" hint="n é perfeito quando a soma dos divisores próprios é n, isto é, σ(n) = 2n. Compare as barras e veja a ligação com os primos de Mersenne.">
      <Row><NumIn label="n" value={n} onChange={setN} min={1} width={120} />
        {[6, 28, 12, 496, 945, 8128].map((x) => <Chip key={x} onClick={() => setN(x)}>{x}</Chip>)}</Row>
      <svg viewBox={`0 0 ${W} 70`} style={{ width: '100%', maxWidth: W }}>
        <rect x="0" y="6" width={Math.max(2, (N / mx) * (W - 10))} height="22" rx="3" fill="var(--accent-2)" />
        <text x="6" y="22" fontSize="12" fill="currentColor">n = {N}</text>
        <rect x="0" y="38" width={Math.max(2, (s / mx) * (W - 10))} height="22" rx="3" fill={tipo === 'perfeito' ? 'var(--ok)' : tipo === 'abundante' ? 'var(--warn)' : 'var(--accent)'} />
        <text x="6" y="54" fontSize="12" fill="currentColor">divisores próprios: {s}</text>
      </svg>
      <Out tone={tipo === 'perfeito' ? 'ok' : 'info'}>
        {ds.length === 0 ? 'Nenhum divisor próprio' : ds.length <= 30 ? ds.join(' + ') : ds.length + ' divisores próprios'} = {s} → {N} é <b>{tipo}</b>. <Tex>{'\\sigma(' + N + ') = ' + (s + N)}</Tex>{tipo === 'perfeito' && <span> = 2 · {N}</span>}.
      </Out>
      <Tabela head={['p', '2^p − 1', 'primo?', '2^(p−1)·(2^p − 1)']}
        rows={mers.map(({ p, M, primo }) => [p, M, primo ? 'sim' : 'não (' + factorize(M).map(([q]) => q).join(' · ') + ')', primo ? <b style={{ color: 'var(--ok)' }}>{2 ** (p - 1) * M} é perfeito</b> : '—'])} />
      <small style={{ color: 'var(--ink-2)' }}>Euclides: se 2^p − 1 é primo, então 2^(p−1)(2^p − 1) é perfeito. Euler: todo perfeito par é desse tipo. Atenção: p = 11 é primo, mas 2^11 − 1 = 2047 = 23 · 89 não é.</small>
    </Widget>
  );
}

export default { InducaoDomino, SomaVisual, Hanoi, Divisores, DivisaoEuclidiana, ConversorBases, CriteriosDivisibilidade, EuclidesPassos, MdcRetangulo, DiofantinaReta, Frobenius, CrivoEratostenes, FatoracaoArvore, RelogioModular, TabelaModular, CiclosPotencias, PhiExplorer, WilsonPares, CongruenciaLinear, RestoChines, UltimosDigitos, NumerosPerfeitos };
