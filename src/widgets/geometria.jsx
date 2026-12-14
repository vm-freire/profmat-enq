// Widgets interativos de Geometria (MA13).
// Desenho livre em SVG com pontos arrastáveis (pointer events), sem CSS global.
import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Widget, Slider, Btn, Row, Out, Chip } from './kit.jsx';

/* ============================== utilitários ============================== */
const DEG = Math.PI / 180;
const fmt = (x, k = 1) => (Number.isFinite(x) ? x.toFixed(k).replace('.', ',') : '—');
const dist = (p, q) => Math.hypot(q[0] - p[0], q[1] - p[1]);
const add = (p, q) => [p[0] + q[0], p[1] + q[1]];
const sub = (p, q) => [p[0] - q[0], p[1] - q[1]];
const mul = (p, k) => [p[0] * k, p[1] * k];
const mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
const unit = (v) => { const n = Math.hypot(v[0], v[1]) || 1; return [v[0] / n, v[1] / n]; };
const cross = (a, b) => a[0] * b[1] - a[1] * b[0];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1];
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
// ângulo (graus) no vértice V entre os raios VP e VQ
const ang = (V, P, Q) => {
  const a = sub(P, V), b = sub(Q, V);
  const c = dot(a, b) / ((Math.hypot(a[0], a[1]) * Math.hypot(b[0], b[1])) || 1);
  return Math.acos(clamp(c, -1, 1)) / DEG;
};
// interseção das retas P1 + t d1 e P2 + s d2
const lineInter = (P1, d1, P2, d2) => {
  const den = cross(d1, d2);
  if (Math.abs(den) < 1e-9) return null;
  const t = cross(sub(P2, P1), d2) / den;
  return add(P1, mul(d1, t));
};
const foot = (P, A, B) => { const d = sub(B, A); const t = dot(sub(P, A), d) / (dot(d, d) || 1); return add(A, mul(d, t)); };
const areaPoly = (pts) => { let s = 0; for (let i = 0; i < pts.length; i++) { const p = pts[i], q = pts[(i + 1) % pts.length]; s += p[0] * q[1] - q[0] * p[1]; } return Math.abs(s) / 2; };
const circum = (A, B, C) => {
  const d = 2 * (A[0] * (B[1] - C[1]) + B[0] * (C[1] - A[1]) + C[0] * (A[1] - B[1]));
  if (Math.abs(d) < 1e-9) return null;
  const a2 = dot(A, A), b2 = dot(B, B), c2 = dot(C, C);
  return [(a2 * (B[1] - C[1]) + b2 * (C[1] - A[1]) + c2 * (A[1] - B[1])) / d,
    (a2 * (C[0] - B[0]) + b2 * (A[0] - C[0]) + c2 * (B[0] - A[0])) / d];
};
const ptsStr = (pts) => pts.map((p) => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ');
const soft = (c, k = 22) => `color-mix(in srgb, ${c} ${k}%, transparent)`;
const PEN = 'var(--pen)';
const COLORS = ['var(--accent)', 'var(--accent-2)', 'var(--warn)', 'var(--ok)', PEN];

// setor do ângulo (< 180°) em V entre os raios VP e VQ
function arcPath(V, P, Q, r) {
  const u1 = unit(sub(P, V)), u2 = unit(sub(Q, V));
  const s = add(V, mul(u1, r)), e = add(V, mul(u2, r));
  const sweep = cross(u1, u2) > 0 ? 1 : 0;
  return `M${V[0].toFixed(1)},${V[1].toFixed(1)} L${s[0].toFixed(1)},${s[1].toFixed(1)} A${r},${r} 0 0 ${sweep} ${e[0].toFixed(1)},${e[1].toFixed(1)} Z`;
}
function bisDir(V, P, Q) {
  const u1 = unit(sub(P, V)), u2 = unit(sub(Q, V));
  const s = add(u1, u2);
  if (Math.hypot(s[0], s[1]) < 1e-6) return [-u1[1], u1[0]];
  return unit(s);
}
function AngleMark({ V, P, Q, r = 26, color = 'var(--accent)', label, lr, right }) {
  if (right) {
    const u1 = unit(sub(P, V)), u2 = unit(sub(Q, V)); const k = 12;
    const a = add(V, mul(u1, k)), b = add(add(V, mul(u1, k)), mul(u2, k)), c = add(V, mul(u2, k));
    return <polyline points={ptsStr([a, b, c])} fill="none" stroke={color} strokeWidth="1.5" />;
  }
  const d = bisDir(V, P, Q); const L = add(V, mul(d, lr || r + 16));
  return (
    <g>
      <path d={arcPath(V, P, Q, r)} fill={soft(color, 28)} stroke={color} strokeWidth="1.5" />
      {label && <text x={L[0]} y={L[1] + 4} textAnchor="middle" fontSize="12" fill={color} fontWeight="600">{label}</text>}
    </g>
  );
}
// arco de circunferência (ângulos matemáticos em graus, anti-horário)
function circArc(O, r, start, span) {
  const s = [O[0] + r * Math.cos(start * DEG), O[1] - r * Math.sin(start * DEG)];
  const e = [O[0] + r * Math.cos((start + span) * DEG), O[1] - r * Math.sin((start + span) * DEG)];
  return { s, e, d: `M${s[0].toFixed(1)},${s[1].toFixed(1)} A${r},${r} 0 ${span > 180 ? 1 : 0} 0 ${e[0].toFixed(1)},${e[1].toFixed(1)}` };
}
const onCircle = (O, r, t) => [O[0] + r * Math.cos(t * DEG), O[1] - r * Math.sin(t * DEG)];
const angleOf = (O, p) => { const t = Math.atan2(-(p[1] - O[1]), p[0] - O[0]) / DEG; return (t + 360) % 360; };
const mod360 = (x) => ((x % 360) + 360) % 360;

// Arraste de pontos no SVG. constrain(i, p, pts) devolve o novo valor do ponto i.
function useDrag(initial, constrain, W = 520, H = 340) {
  const [pts, setPts] = useState(initial);
  const ref = useRef(null); const drag = useRef(-1);
  const toSvg = (e) => {
    const svg = ref.current; if (!svg || !svg.getScreenCTM) return null;
    const m = svg.getScreenCTM(); if (!m) return null;
    const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
    const q = pt.matrixTransform(m.inverse());
    return [clamp(q.x, 8, W - 8), clamp(q.y, 8, H - 8)];
  };
  const onDown = (i) => (e) => {
    drag.current = i; e.preventDefault();
    try { ref.current && ref.current.setPointerCapture(e.pointerId); } catch (_) { /* ok */ }
  };
  const onMove = (e) => {
    const i = drag.current; if (i < 0) return;
    const p = toSvg(e); if (!p) return;
    setPts((ps) => { const n = ps.slice(); n[i] = constrain ? constrain(i, p, ps) : p; return n; });
  };
  const onUp = () => { drag.current = -1; };
  const svgProps = {
    ref, viewBox: `0 0 ${W} ${H}`, className: 'wg-plot', onPointerMove: onMove, onPointerUp: onUp, onPointerCancel: onUp,
    style: { width: '100%', maxWidth: W, touchAction: 'none', userSelect: 'none', display: 'block' },
  };
  return { pts, setPts, svgProps, onDown };
}
// SVG cujos pontos deslizam sobre uma circunferência (estado = ângulos em graus)
function useCircleDrag(O, initial) {
  const [ts, setTs] = useState(initial);
  const ref = useRef(null); const drag = useRef(-1);
  const onMove = (e) => {
    const i = drag.current; if (i < 0 || !ref.current) return;
    const m = ref.current.getScreenCTM(); if (!m) return;
    const pt = ref.current.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY; const q = pt.matrixTransform(m.inverse());
    const t = angleOf(O, [q.x, q.y]);
    setTs((o) => { const n = o.slice(); n[i] = t; return n; });
  };
  const onDown = (i) => (e) => { drag.current = i; e.preventDefault(); try { ref.current.setPointerCapture(e.pointerId); } catch (_) { /* ok */ } };
  const stop = () => { drag.current = -1; };
  const svgProps = {
    ref, viewBox: '0 0 520 340', className: 'wg-plot', onPointerMove: onMove, onPointerUp: stop, onPointerCancel: stop,
    style: { width: '100%', maxWidth: 520, touchAction: 'none', userSelect: 'none', display: 'block' },
  };
  return { ts, svgProps, onDown };
}
function Handle({ p, onDown, label, color = 'var(--accent)', dx = 10, dy = -10 }) {
  return (
    <g style={{ cursor: 'grab' }} onPointerDown={onDown}>
      <circle cx={p[0]} cy={p[1]} r="14" fill="transparent" />
      <circle cx={p[0]} cy={p[1]} r="7" fill={color} stroke="var(--card)" strokeWidth="2" />
      {label && <text x={p[0] + dx} y={p[1] + dy} fontSize="14" fontWeight="700" fill="currentColor">{label}</text>}
    </g>
  );
}
const Bg = ({ W = 520, H = 340 }) => <rect x="0" y="0" width={W} height={H} className="plot-bg" />;
const Lbl = ({ p, children, dx = 0, dy = 0, color = 'currentColor', size = 13, anchor = 'middle', w }) => (
  <text x={p[0] + dx} y={p[1] + dy} fontSize={size} fill={color} textAnchor={anchor} fontWeight={w}>{children}</text>
);
const Seg = ({ a, b, color = 'currentColor', w = 2, dash }) => (
  <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={color} strokeWidth={w} strokeDasharray={dash ? '6 5' : undefined} />
);
function Toggle({ on, onClick, children }) { return <Chip on={on} onClick={onClick}>{children}</Chip>; }
const svgStatic = (W, H) => ({ viewBox: `0 0 ${W} ${H}`, className: 'wg-plot', style: { width: '100%', maxWidth: W, display: 'block' } });

/* ===================== M01 — Paralelas cortadas por transversal ===================== */
const PAIRS = {
  'correspondentes': { pares: [[1, 5], [2, 6], [3, 7], [4, 8]], rel: 'iguais' },
  'alternos internos': { pares: [[3, 5], [4, 6]], rel: 'iguais' },
  'alternos externos': { pares: [[1, 7], [2, 8]], rel: 'iguais' },
  'colaterais internos': { pares: [[4, 5], [3, 6]], rel: 'suplementares' },
  'colaterais externos': { pares: [[1, 8], [2, 7]], rel: 'suplementares' },
  'opostos pelo vértice': { pares: [[1, 3], [2, 4], [5, 7], [6, 8]], rel: 'iguais' },
};
function ParalelasTransversal() {
  const [theta, setTheta] = useState(62);
  const [delta, setDelta] = useState(0);
  const [tipo, setTipo] = useState('correspondentes');
  const W = 520, H = 330;
  const M = [260, 165];
  const v = [Math.cos(theta * DEG), -Math.sin(theta * DEG)];
  const ur = [1, 0];
  const us = [Math.cos(delta * DEG), -Math.sin(delta * DEG)];
  const R0 = [0, 95], S0 = [260, 235];
  const P = lineInter(M, v, R0, ur) || [260, 95];
  const Q = lineInter(M, v, S0, us) || [260, 235];
  const k = 50;
  const rays = (X, u) => ({ pu: add(X, mul(u, k)), mu: sub(X, mul(u, k)), pv: add(X, mul(v, k)), mv: sub(X, mul(v, k)) });
  const rp = rays(P, ur), rq = rays(Q, us);
  const def = {
    1: [P, rp.pu, rp.pv], 2: [P, rp.pv, rp.mu], 3: [P, rp.mu, rp.mv], 4: [P, rp.mv, rp.pu],
    5: [Q, rq.pu, rq.pv], 6: [Q, rq.pv, rq.mu], 7: [Q, rq.mu, rq.mv], 8: [Q, rq.mv, rq.pu],
  };
  const val = {}; Object.keys(def).forEach((i) => { const [V, A, B] = def[i]; val[i] = ang(V, A, B); });
  const info = PAIRS[tipo];
  const colorOf = {}; info.pares.forEach((pr, j) => pr.forEach((i) => { colorOf[i] = COLORS[j % 4]; }));
  const far = (X, u) => [add(X, mul(u, 600)), sub(X, mul(u, 600))];
  const [r1, r2] = far(R0, ur), [s1, s2] = far(S0, us), [t1, t2] = far(M, v);
  const ok = info.pares.map(([i, j]) => (info.rel === 'iguais' ? Math.abs(val[i] - val[j]) < 0.05 : Math.abs(val[i] + val[j] - 180) < 0.05));
  return (
    <Widget title="Paralelas cortadas por uma transversal" hint="Gire a transversal, escolha um tipo de par e veja as medidas. Depois incline a reta s: o que acontece quando as retas deixam de ser paralelas?">
      <Slider label="inclinação da transversal" value={theta} onChange={setTheta} min={25} max={155} fmt={(x) => x + '°'} />
      <Slider label="desvio da reta s (0 = paralelas)" value={delta} onChange={setDelta} min={-20} max={20} fmt={(x) => x + '°'} />
      <Row>{Object.keys(PAIRS).map((t) => <Chip key={t} on={t === tipo} onClick={() => setTipo(t)}>{t}</Chip>)}</Row>
      <svg {...svgStatic(W, H)}>
        <Bg W={W} H={H} />
        <Seg a={r1} b={r2} w={2.5} /><Seg a={s1} b={s2} w={2.5} color={delta ? PEN : 'currentColor'} />
        <Seg a={t1} b={t2} color="var(--ink-2)" />
        <Lbl p={[500, 88]} size={15} w="700">r</Lbl>
        <Lbl p={[500, 235 - 240 * Math.tan(delta * DEG) - 8]} size={15} w="700">s</Lbl>
        <Lbl p={add(M, mul(v, 150))} dx={14} size={15} w="700">t</Lbl>
        {Object.keys(def).map((i) => {
          const [V, A, B] = def[i]; const c = colorOf[i];
          const d = bisDir(V, A, B); const L = add(V, mul(d, 38));
          return (
            <g key={i}>
              {c && <path d={arcPath(V, A, B, 24)} fill={soft(c, 35)} stroke={c} strokeWidth="1.5" />}
              <text x={L[0]} y={L[1] + 4} textAnchor="middle" fontSize="11" fill={c || 'var(--ink-2)'} fontWeight={c ? 700 : 400}>
                {'∠' + i + (c ? ' = ' + fmt(val[i]) + '°' : '')}
              </text>
            </g>
          );
        })}
        <circle cx={P[0]} cy={P[1]} r="3.5" fill="currentColor" /><circle cx={Q[0]} cy={Q[1]} r="3.5" fill="currentColor" />
      </svg>
      <Out tone={ok.every(Boolean) ? 'ok' : 'bad'}>
        Ângulos {tipo}: {info.pares.map(([i, j], n) => (
          <span key={n}>{n ? '; ' : ''}∠{i} = {fmt(val[i])}° e ∠{j} = {fmt(val[j])}°{info.rel === 'suplementares' ? ' (soma ' + fmt(val[i] + val[j]) + '°)' : ''}</span>
        ))}.
        {' '}{delta === 0
          ? (info.rel === 'iguais' ? 'Com r ∥ s, eles são sempre iguais.' : 'Com r ∥ s, eles são sempre suplementares (somam 180°).')
          : (tipo === 'opostos pelo vértice' ? 'Opostos pelo vértice continuam iguais: isso não depende de paralelismo.' : 'Como r e s não são paralelas, a relação falha: a diferença é exatamente o desvio de ' + Math.abs(delta) + '°.')}
      </Out>
    </Widget>
  );
}

/* ===================== M01 — Soma dos ângulos do triângulo ===================== */
function SomaAngulosTriangulo() {
  const { pts, svgProps, onDown } = useDrag([[110, 270], [420, 280], [250, 90]], null, 520, 340);
  const [prova, setProva] = useState(true);
  const [ext, setExt] = useState(false);
  const [A, B, C] = pts;
  const a = ang(A, B, C), b = ang(B, A, C), c = ang(C, A, B);
  const dAB = unit(sub(B, A));
  const PL = sub(C, mul(dAB, 180)), PR = add(C, mul(dAB, 180));
  const E = add(B, mul(dAB, 120));
  return (
    <Widget title="A soma dos ângulos internos é sempre 180°" hint="Arraste os vértices A, B e C. Ligue a prova: a paralela a AB por C copia os ângulos α e β (alternos internos), e os três juntos formam um ângulo raso.">
      <Row>
        <Toggle on={prova} onClick={() => setProva(!prova)}>mostrar a prova (paralela por C)</Toggle>
        <Toggle on={ext} onClick={() => setExt(!ext)}>ângulo externo em B</Toggle>
      </Row>
      <svg {...svgProps}>
        <Bg />
        <polygon points={ptsStr(pts)} fill={soft('var(--accent)', 8)} stroke="currentColor" strokeWidth="2" />
        <AngleMark V={A} P={B} Q={C} color="var(--accent)" label="α" />
        <AngleMark V={B} P={A} Q={C} color="var(--accent-2)" label="β" />
        <AngleMark V={C} P={A} Q={B} color="var(--warn)" label="γ" r={22} />
        {prova && (<g>
          <Seg a={PL} b={PR} color="var(--ink-2)" dash />
          <AngleMark V={C} P={PL} Q={A} color="var(--accent)" label="α" r={30} />
          <AngleMark V={C} P={B} Q={PR} color="var(--accent-2)" label="β" r={30} />
        </g>)}
        {ext && (<g>
          <Seg a={B} b={E} color="var(--ink-2)" dash />
          <AngleMark V={B} P={E} Q={C} color={PEN} r={40} lr={60} label="ext" />
        </g>)}
        <Handle p={A} onDown={onDown(0)} label="A" dx={-22} dy={18} />
        <Handle p={B} onDown={onDown(1)} label="B" dx={10} dy={18} />
        <Handle p={C} onDown={onDown(2)} label="C" dx={10} dy={-10} />
      </svg>
      <Out tone="ok">α = {fmt(a)}° · β = {fmt(b)}° · γ = {fmt(c)}° → α + β + γ = {fmt(a + b + c)}°
        {ext && <> · ângulo externo em B = {fmt(180 - b)}° = α + γ = {fmt(a + c)}°</>}</Out>
    </Widget>
  );
}

/* ===================== M02 — Casos de congruência ===================== */
const CASOS = {
  LLL: { desc: 'três lados', sliders: ['a', 'b', 'c'] },
  LAL: { desc: 'dois lados e o ângulo entre eles', sliders: ['b', 'A', 'c'] },
  ALA: { desc: 'um lado e os dois ângulos adjacentes a ele', sliders: ['B', 'c', 'A'] },
  LAAo: { desc: 'um lado, um ângulo adjacente e o ângulo oposto ao lado', sliders: ['a', 'B', 'A'] },
  LLA: { desc: 'dois lados e um ângulo não compreendido entre eles (não é caso de congruência)', sliders: ['b', 'a', 'A'] },
  AAA: { desc: 'três ângulos (não é caso de congruência)', sliders: ['A', 'B'] },
};
function CasosCongruencia() {
  const [caso, setCaso] = useState('LLA');
  const [v, setV] = useState({ a: 4.5, b: 6, c: 7, A: 40, B: 60 });
  const set = (k) => (x) => setV((o) => ({ ...o, [k]: x }));
  const tri = useMemo(() => {
    const { a, b, c, A, B } = v; const out = [];
    const mk = (bb, AA, cc) => [[0, 0], [cc, 0], [bb * Math.cos(AA * DEG), bb * Math.sin(AA * DEG)]];
    if (caso === 'LLL') {
      if (a < b + c && b < a + c && c < a + b) { const cosA = (b * b + c * c - a * a) / (2 * b * c); out.push(mk(b, Math.acos(cosA) / DEG, c)); }
    } else if (caso === 'LAL') out.push(mk(b, A, c));
    else if (caso === 'ALA') { const C = 180 - A - B; if (C > 0) out.push(mk(c * Math.sin(B * DEG) / Math.sin(C * DEG), A, c)); }
    else if (caso === 'LAAo') { const C = 180 - A - B; if (C > 0) out.push(mk(a * Math.sin(B * DEG) / Math.sin(A * DEG), A, a * Math.sin(C * DEG) / Math.sin(A * DEG))); }
    else if (caso === 'LLA') {
      const h = b * Math.sin(A * DEG), disc = a * a - h * h;
      if (disc >= -1e-9) {
        const r = Math.sqrt(Math.max(0, disc)), base = b * Math.cos(A * DEG);
        const xs = disc < 1e-6 ? [base] : [base + r, base - r];
        xs.filter((x) => x > 1e-6).forEach((x) => out.push(mk(b, A, x)));
      }
    } else if (caso === 'AAA') {
      const C = 180 - A - B;
      if (C > 0) [4, 7].forEach((cc) => out.push(mk(cc * Math.sin(B * DEG) / Math.sin(C * DEG), A, cc)));
    }
    return out;
  }, [caso, v]);
  const W = 520, H = 300;
  const all = tri.flat();
  const xs = all.map((p) => p[0]), ys = all.map((p) => p[1]);
  const minx = Math.min(0, ...xs), maxx = Math.max(1, ...xs), maxy = Math.max(1, ...ys);
  const sc = Math.min((W - 80) / (maxx - minx || 1), (H - 60) / (maxy || 1));
  const T = (p) => [40 + (p[0] - minx) * sc, H - 30 - p[1] * sc];
  const rangeOf = { a: [1, 10, 0.5], b: [1, 10, 0.5], c: [1, 10, 0.5], A: [10, 150, 1], B: [10, 150, 1] };
  const nomes = { a: 'lado a = BC', b: 'lado b = AC', c: 'lado c = AB', A: 'ângulo Â', B: 'ângulo B̂' };
  let msg, tone = 'ok';
  if (!tri.length) { msg = 'Com esses dados não existe triângulo.'; tone = 'bad'; }
  else if (caso === 'AAA') { msg = 'Os mesmos ângulos servem para triângulos de tamanhos diferentes: eles são semelhantes, mas não congruentes. AAA não é caso de congruência.'; tone = 'bad'; }
  else if (caso === 'LLA') {
    if (tri.length === 2) { msg = 'Ambiguidade: os mesmos dados (b, a e Â) produzem dois triângulos não congruentes. Por isso LLA não é caso de congruência.'; tone = 'bad'; }
    else msg = 'Aqui saiu um só triângulo (a ≥ b, ou a = b·sen Â). Mas basta mudar os dados para surgirem dois: LLA não garante congruência em geral.';
  } else msg = 'Exatamente um triângulo (a menos de posição): os dados ' + caso + ' determinam o triângulo. É caso de congruência.';
  return (
    <Widget title="Casos de congruência: quando os dados determinam o triângulo?" hint="Escolha um caso, mexa nos dados e veja quantos triângulos diferentes cabem nessas informações.">
      <Row>{Object.keys(CASOS).map((k) => <Chip key={k} on={k === caso} onClick={() => setCaso(k)} tone={k === 'LLA' || k === 'AAA' ? 'warn' : undefined}>{k}</Chip>)}</Row>
      <div style={{ fontSize: 13, opacity: 0.8, margin: '4px 0' }}>{caso}: {CASOS[caso].desc}</div>
      {CASOS[caso].sliders.map((k) => (
        <Slider key={k} label={nomes[k]} value={v[k]} onChange={set(k)} min={rangeOf[k][0]} max={rangeOf[k][1]} step={rangeOf[k][2]} fmt={(x) => (k === 'A' || k === 'B' ? x + '°' : fmt(x))} />
      ))}
      <svg {...svgStatic(W, H)}>
        <Bg W={W} H={H} />
        {tri.map((t, i) => {
          const P = t.map(T);
          return (<g key={i}>
            <polygon points={ptsStr(P)} fill={soft(COLORS[i], 14)} stroke={COLORS[i]} strokeWidth="2.5" />
            <Lbl p={P[1]} dy={18} color={COLORS[i]} w="700">{tri.length > 1 ? 'B' + (i + 1) : 'B'}</Lbl>
          </g>);
        })}
        {tri.length > 0 && (<g>
          <Lbl p={T(tri[0][0])} dx={-12} dy={16} w="700">A</Lbl>
          <Lbl p={T(tri[0][2])} dy={-10} w="700">C</Lbl>
          {caso === 'LLA' && <circle cx={T(tri[0][2])[0]} cy={T(tri[0][2])[1]} r={v.a * sc} fill="none" stroke="var(--ink-2)" strokeDasharray="5 5" />}
          {caso === 'LLA' && <Seg a={T([minx, 0])} b={T([maxx, 0])} color="var(--ink-2)" w={1} dash />}
        </g>)}
      </svg>
      <Out tone={tone}>{msg}</Out>
    </Widget>
  );
}

/* ===================== M02 — Desigualdade triangular ===================== */
function DesigualdadeTriangular() {
  const [a, setA] = useState(5), [b, setB] = useState(7), [c, setC] = useState(9);
  const W = 520, H = 320, s = 12; const A = [260 - (c * s) / 2, 250], B = [260 + (c * s) / 2, 250];
  const fecha = a < b + c && b < a + c && c < a + b;
  let C = null;
  if (fecha) { const x = (b * b + c * c - a * a) / (2 * c); const y = Math.sqrt(Math.max(0, b * b - x * x)); C = [A[0] + x * s, A[1] - y * s]; }
  const armA = add(A, mul(unit(sub(B, A)), b * s)), armB = add(B, mul(unit(sub(A, B)), a * s));
  const conds = [[a < b + c, `a < b + c  (${a} < ${b + c})`], [b < a + c, `b < a + c  (${b} < ${a + c})`], [c < a + b, `c < a + b  (${c} < ${a + b})`]];
  return (
    <Widget title="Desigualdade triangular: os lados fecham?" hint="A base é c. De A sai um braço de comprimento b e de B um braço de comprimento a (as circunferências tracejadas mostram onde a ponta de cada braço pode estar). Só há triângulo se as circunferências se cortam.">
      <Slider label="a" value={a} onChange={setA} min={1} max={15} />
      <Slider label="b" value={b} onChange={setB} min={1} max={15} />
      <Slider label="c (base)" value={c} onChange={setC} min={1} max={15} />
      <svg {...svgStatic(W, H)}>
        <Bg W={W} H={H} />
        <circle cx={A[0]} cy={A[1]} r={b * s} fill="none" stroke="var(--accent-2)" strokeDasharray="5 5" />
        <circle cx={B[0]} cy={B[1]} r={a * s} fill="none" stroke="var(--accent)" strokeDasharray="5 5" />
        <Seg a={A} b={B} w={3} />
        <Lbl p={mid(A, B)} dy={20}>c = {c}</Lbl>
        {fecha ? (<g>
          <polygon points={ptsStr([A, B, C])} fill={soft('var(--ok)', 18)} stroke="none" />
          <Seg a={A} b={C} color="var(--accent-2)" w={3} /><Seg a={B} b={C} color="var(--accent)" w={3} />
          <Lbl p={mid(A, C)} dx={-18} color="var(--accent-2)">b = {b}</Lbl>
          <Lbl p={mid(B, C)} dx={20} color="var(--accent)">a = {a}</Lbl>
          <circle cx={C[0]} cy={C[1]} r="4" fill="currentColor" /><Lbl p={C} dy={-10} w="700">C</Lbl>
        </g>) : (<g>
          <Seg a={A} b={armA} color="var(--accent-2)" w={5} /><Seg a={B} b={armB} color="var(--accent)" w={5} />
          <Lbl p={[260, 290]} color={PEN}>{c >= a + b ? `os braços somam ${a + b} e não alcançam a base ${c}` : `um lado é longo demais: ${Math.max(a, b, c)} ≥ soma dos outros dois`}</Lbl>
        </g>)}
        <Lbl p={A} dx={-12} dy={4} w="700">A</Lbl><Lbl p={B} dx={12} dy={4} w="700">B</Lbl>
      </svg>
      <Row>{conds.map(([ok, t], i) => <Chip key={i} tone={ok ? 'ok' : 'bad'}>{t} {ok ? '— vale' : '— falha'}</Chip>)}</Row>
      <Out tone={fecha ? 'ok' : 'bad'}>{fecha
        ? `Existe triângulo: |a − b| = ${Math.abs(a - b)} < c = ${c} < a + b = ${a + b}.`
        : 'Não existe triângulo. Lembre: basta testar o maior lado contra a soma dos outros dois.'}</Out>
    </Widget>
  );
}

/* ===================== M03 — Polígono regular ===================== */
function PoligonoRegular() {
  const [n, setN] = useState(6);
  const [modo, setModo] = useState('tri');
  const W = 520, H = 330, O = [260, 168], R = 135;
  const V = Array.from({ length: n }, (_, k) => onCircle(O, R, 90 + (360 * k) / n));
  const diags = [];
  if (modo === 'todas') for (let i = 0; i < n; i++) for (let j = i + 2; j < n; j++) if (!(i === 0 && j === n - 1)) diags.push([i, j]);
  const interior = ((n - 2) * 180) / n;
  const ladrilha = Number.isInteger(360 / interior);
  return (
    <Widget title="Polígonos: ângulos e diagonais" hint="Escolha n. Na triangulação, as diagonais de um vértice dividem o polígono em n − 2 triângulos; cada um contribui com 180°.">
      <Slider label="número de lados n" value={n} onChange={setN} min={3} max={16} />
      <Row>
        <Chip on={modo === 'tri'} onClick={() => setModo('tri')}>triangulação a partir de um vértice</Chip>
        <Chip on={modo === 'todas'} onClick={() => setModo('todas')}>todas as diagonais</Chip>
        <Chip on={modo === 'ext'} onClick={() => setModo('ext')}>ângulos externos</Chip>
      </Row>
      <svg {...svgStatic(W, H)}>
        <Bg W={W} H={H} />
        {modo === 'tri' && V.slice(1, n - 1).map((_, k) => (
          <polygon key={k} points={ptsStr([V[0], V[k + 1], V[k + 2]])} fill={soft(k % 2 ? 'var(--accent-2)' : 'var(--accent)', 26)} stroke="var(--ink-2)" strokeWidth="1" />
        ))}
        {modo === 'todas' && diags.map(([i, j]) => <Seg key={i + '-' + j} a={V[i]} b={V[j]} color="var(--accent)" w={1} />)}
        <polygon points={ptsStr(V)} fill="none" stroke="currentColor" strokeWidth="2.5" />
        {modo === 'ext' && V.map((P, k) => {
          const prev = V[(k - 1 + n) % n], next = V[(k + 1) % n];
          const E = add(P, mul(unit(sub(P, prev)), 45));
          return (<g key={k}><Seg a={P} b={E} color="var(--ink-2)" w={1.2} dash />
            <path d={arcPath(P, E, next, 18)} fill={soft('var(--warn)', 45)} stroke="var(--warn)" /></g>);
        })}
        {V.map((P, k) => <circle key={k} cx={P[0]} cy={P[1]} r="3.5" fill="currentColor" />)}
      </svg>
      <Out tone="info">
        Soma dos internos: (n − 2)·180° = {n - 2}·180° = <b>{(n - 2) * 180}°</b> · cada interno (regular): <b>{fmt(interior, 2)}°</b><br />
        Soma dos externos: <b>360°</b> (sempre) · cada externo: 360°/{n} = <b>{fmt(360 / n, 2)}°</b><br />
        Diagonais: n(n − 3)/2 = {n}·{n - 3}/2 = <b>{(n * (n - 3)) / 2}</b> (de cada vértice saem {n - 3})
        {ladrilha ? <> · Ladrilha o plano: {360 / interior} polígonos por vértice.</> : null}
      </Out>
    </Widget>
  );
}

/* ===================== M03 — Teorema de Varignon ===================== */
function Varignon() {
  const { pts, svgProps, onDown } = useDrag([[90, 250], [300, 290], [440, 110], [170, 60]]);
  const [A, B, C, D] = pts;
  const M = [mid(A, B), mid(B, C), mid(C, D), mid(D, A)];
  const u = 40;
  const sAC = dist(A, C) / u, sBD = dist(B, D) / u;
  const per = (dist(M[0], M[1]) + dist(M[1], M[2]) + dist(M[2], M[3]) + dist(M[3], M[0])) / u;
  const aQ = areaPoly(pts) / (u * u), aV = areaPoly(M) / (u * u);
  return (
    <Widget title="Teorema de Varignon" hint="Arraste os vértices do quadrilátero. Os pontos médios dos lados sempre formam um paralelogramo, porque cada lado dele é base média de um triângulo determinado por uma diagonal.">
      <svg {...svgProps}>
        <Bg />
        <polygon points={ptsStr(pts)} fill="none" stroke="currentColor" strokeWidth="2" />
        <Seg a={A} b={C} color="var(--accent-2)" dash w={1.5} /><Seg a={B} b={D} color="var(--warn)" dash w={1.5} />
        <polygon points={ptsStr(M)} fill={soft('var(--accent)', 20)} stroke="var(--accent)" strokeWidth="2.5" />
        {M.map((p, i) => <g key={i}><circle cx={p[0]} cy={p[1]} r="4" fill="var(--accent)" /><Lbl p={p} dy={-9} size={12} color="var(--accent)">{'M' + (i + 1)}</Lbl></g>)}
        {['A', 'B', 'C', 'D'].map((l, i) => <Handle key={l} p={pts[i]} onDown={onDown(i)} label={l} />)}
      </svg>
      <Out tone="ok">
        M₁M₂ = {fmt(dist(M[0], M[1]) / u, 2)} = M₄M₃ = {fmt(dist(M[3], M[2]) / u, 2)} = AC/2 = {fmt(sAC / 2, 2)} · M₂M₃ = {fmt(dist(M[1], M[2]) / u, 2)} = M₁M₄ = {fmt(dist(M[0], M[3]) / u, 2)} = BD/2 = {fmt(sBD / 2, 2)}<br />
        Perímetro do paralelogramo = {fmt(per, 2)} = AC + BD = {fmt(sAC + sBD, 2)} · Área: {fmt(aV, 2)} = metade de {fmt(aQ, 2)} (quando ABCD é convexo)
      </Out>
    </Widget>
  );
}

/* ===================== M04 — Teorema de Tales ===================== */
function TalesExplorador() {
  const W = 520, H = 340, Y1 = 50, Y3 = 290;
  const { pts, svgProps, onDown } = useDrag([[110, Y1], [60, Y3], [300, Y1], [470, Y3]], (i, p) => [p[0], i % 2 ? Y3 : Y1], W, H);
  const [yM, setYM] = useState(140);
  const [tilt, setTilt] = useState(0);
  const dM = [Math.cos(tilt * DEG), -Math.sin(tilt * DEG)];
  const M0 = [260, yM];
  const t1 = [pts[0], pts[1]], t2 = [pts[2], pts[3]];
  const B1 = lineInter(t1[0], sub(t1[1], t1[0]), M0, dM) || t1[0];
  const B2 = lineInter(t2[0], sub(t2[1], t2[0]), M0, dM) || t2[0];
  const u = 30;
  const AB = dist(t1[0], B1) / u, BC = dist(B1, t1[1]) / u, AB2 = dist(t2[0], B2) / u, BC2 = dist(B2, t2[1]) / u;
  const r1 = AB / BC, r2 = AB2 / BC2;
  const iguais = Math.abs(r1 - r2) < 0.01;
  return (
    <Widget title="Teorema de Tales" hint="Três retas paralelas cortam duas transversais. Arraste as pontas das transversais e mova a reta do meio: as razões entre os segmentos determinados são sempre iguais. Incline a reta do meio para ver a igualdade falhar.">
      <Slider label="posição da reta do meio" value={yM} onChange={setYM} min={80} max={260} />
      <Slider label="inclinação da reta do meio (0 = paralela)" value={tilt} onChange={setTilt} min={-12} max={12} fmt={(x) => x + '°'} />
      <svg {...svgProps}>
        <Bg W={W} H={H} />
        <Seg a={[0, Y1]} b={[W, Y1]} w={2.5} /><Seg a={[0, Y3]} b={[W, Y3]} w={2.5} />
        <Seg a={sub(M0, mul(dM, 400))} b={add(M0, mul(dM, 400))} w={2.5} color={tilt ? PEN : 'currentColor'} />
        <Seg a={t1[0]} b={B1} color="var(--accent)" w={4} /><Seg a={B1} b={t1[1]} color="var(--accent-2)" w={4} />
        <Seg a={t2[0]} b={B2} color="var(--accent)" w={4} /><Seg a={B2} b={t2[1]} color="var(--accent-2)" w={4} />
        <Lbl p={mid(t1[0], B1)} dx={-30} color="var(--accent)">{fmt(AB, 2)}</Lbl>
        <Lbl p={mid(B1, t1[1])} dx={-30} color="var(--accent-2)">{fmt(BC, 2)}</Lbl>
        <Lbl p={mid(t2[0], B2)} dx={32} color="var(--accent)">{fmt(AB2, 2)}</Lbl>
        <Lbl p={mid(B2, t2[1])} dx={32} color="var(--accent-2)">{fmt(BC2, 2)}</Lbl>
        <circle cx={B1[0]} cy={B1[1]} r="4" fill="currentColor" /><circle cx={B2[0]} cy={B2[1]} r="4" fill="currentColor" />
        <Lbl p={B1} dx={-12} dy={-6} w="700">B</Lbl><Lbl p={B2} dx={14} dy={-6} w="700">B′</Lbl>
        <Handle p={pts[0]} onDown={onDown(0)} label="A" /><Handle p={pts[1]} onDown={onDown(1)} label="C" dy={-12} />
        <Handle p={pts[2]} onDown={onDown(2)} label="A′" /><Handle p={pts[3]} onDown={onDown(3)} label="C′" dy={-12} />
      </svg>
      <Out tone={iguais ? 'ok' : 'bad'}>
        AB/BC = {fmt(AB, 2)}/{fmt(BC, 2)} = <b>{fmt(r1, 3)}</b> · A′B′/B′C′ = {fmt(AB2, 2)}/{fmt(BC2, 2)} = <b>{fmt(r2, 3)}</b>
        {iguais ? ' → razões iguais, como garante Tales.' : ' → razões diferentes: sem paralelismo, Tales não vale.'}
      </Out>
    </Widget>
  );
}

/* ===================== M04 — Semelhança e razão de semelhança ===================== */
function SemelhancaEscala() {
  const { pts, svgProps, onDown } = useDrag([[70, 290], [80, 200], [150, 290], [30, 320]]);
  const [k, setK] = useState(2);
  const T = pts.slice(0, 3), O = pts[3];
  const T2 = T.map((p) => add(O, mul(sub(p, O), k)));
  const u = 20;
  const lados = (t) => [dist(t[1], t[2]), dist(t[0], t[2]), dist(t[0], t[1])].map((x) => x / u);
  const l1 = lados(T), l2 = lados(T2);
  const p1 = l1.reduce((a, b) => a + b, 0), p2 = l2.reduce((a, b) => a + b, 0);
  const a1 = areaPoly(T) / (u * u), a2 = areaPoly(T2) / (u * u);
  return (
    <Widget title="Semelhança: comprimentos × k, áreas × k²" hint="Arraste o triângulo ABC e o centro O da homotetia, e mude a razão k. O triângulo A′B′C′ é semelhante a ABC: veja como lados, perímetros e áreas se multiplicam.">
      <Slider label="razão de semelhança k" value={k} onChange={setK} min={0.5} max={3} step={0.25} fmt={(x) => fmt(x, 2)} />
      <svg {...svgProps}>
        <Bg />
        {T.map((p, i) => <Seg key={i} a={O} b={T2[i]} color="var(--ink-2)" w={1} dash />)}
        <polygon points={ptsStr(T2)} fill={soft('var(--accent-2)', 18)} stroke="var(--accent-2)" strokeWidth="2.5" />
        <polygon points={ptsStr(T)} fill={soft('var(--accent)', 25)} stroke="var(--accent)" strokeWidth="2.5" />
        {['A′', 'B′', 'C′'].map((l, i) => <Lbl key={l} p={T2[i]} dx={12} dy={-8} color="var(--accent-2)" w="700">{l}</Lbl>)}
        {['A', 'B', 'C'].map((l, i) => <Handle key={l} p={T[i]} onDown={onDown(i)} label={l} />)}
        <Handle p={O} onDown={onDown(3)} label="O" color="var(--ink-2)" />
      </svg>
      <Out tone="info">
        Lados de ABC: {l1.map((x) => fmt(x, 2)).join(' · ')} → lados de A′B′C′: {l2.map((x) => fmt(x, 2)).join(' · ')} (todos × {fmt(k, 2)})<br />
        Perímetros: {fmt(p1, 2)} → {fmt(p2, 2)} (razão {fmt(p2 / p1, 2)} = k) · Áreas: {fmt(a1, 2)} → {fmt(a2, 2)} (razão <b>{fmt(a2 / (a1 || 1), 2)}</b> = k² = {fmt(k * k, 2)})
      </Out>
    </Widget>
  );
}

/* ===================== M05 — Prova de Pitágoras por rearranjo ===================== */
function PitagorasProva() {
  const [a, setA] = useState(3), [b, setB] = useState(4.5);
  const [t, setT] = useState(0);
  const [play, setPlay] = useState(false);
  useEffect(() => {
    if (!play) return undefined;
    let raf, start = null; const from = t >= 1 ? 1 : t, dir = t >= 1 ? -1 : 1;
    const step = (ts) => {
      if (start === null) start = ts;
      const nt = clamp(from + (dir * (ts - start)) / 2500, 0, 1);
      setT(nt);
      if ((dir > 0 && nt < 1) || (dir < 0 && nt > 0)) raf = requestAnimationFrame(step); else setPlay(false);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [play]); // eslint-disable-line react-hooks/exhaustive-deps
  const s = a + b, sc = 270 / s, X0 = 125, Y0 = 30;
  const P = (x, y) => [X0 + x * sc, Y0 + y * sc];
  const tris = [
    { v: [[0, 0], [a, 0], [0, b]], d: [0, a] },
    { v: [[s, 0], [s, a], [a, 0]], d: [0, 0] },
    { v: [[s, s], [b, s], [s, a]], d: [-b, 0] },
    { v: [[0, s], [0, b], [b, s]], d: [a, -b] },
  ];
  const e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; // suavização
  const c = Math.hypot(a, b);
  return (
    <Widget title="Pitágoras por rearranjo" hint="Os 4 triângulos retângulos (catetos a e b) estão num quadrado de lado a + b. Deslize: eles se reorganizam. O que sobra antes é c²; o que sobra depois é a² + b². Mesma área sobrando, logo c² = a² + b².">
      <Slider label="cateto a" value={a} onChange={setA} min={1} max={6} step={0.5} fmt={(x) => fmt(x)} />
      <Slider label="cateto b" value={b} onChange={setB} min={1} max={6} step={0.5} fmt={(x) => fmt(x)} />
      <Row>
        <Slider label="rearranjo" value={t} onChange={(x) => { setPlay(false); setT(x); }} min={0} max={1} step={0.01} fmt={(x) => Math.round(x * 100) + '%'} />
        <Btn kind="primary" onClick={() => setPlay(true)}>{t >= 1 ? 'voltar' : 'animar'}</Btn>
      </Row>
      <svg {...svgStatic(520, 330)}>
        <Bg W={520} H={330} />
        <polygon points={ptsStr([P(a, 0), P(s, a), P(b, s), P(0, b)])} fill={soft('var(--accent)', 40 * (1 - e))} stroke="none" />
        <polygon points={ptsStr([P(0, 0), P(a, 0), P(a, a), P(0, a)])} fill={soft('var(--accent-2)', 45 * e)} stroke="none" />
        <polygon points={ptsStr([P(a, a), P(s, a), P(s, s), P(a, s)])} fill={soft('var(--warn)', 45 * e)} stroke="none" />
        {e < 0.5 && <Lbl p={P(s / 2, s / 2)} dy={6} size={18} w="700" color="var(--accent)">c²</Lbl>}
        {e > 0.5 && <Lbl p={P(a / 2, a / 2)} dy={6} size={16} w="700" color="var(--accent-2)">a²</Lbl>}
        {e > 0.5 && <Lbl p={P(a + b / 2, a + b / 2)} dy={6} size={18} w="700" color="var(--warn)">b²</Lbl>}
        {tris.map((tr, i) => {
          const pts = tr.v.map(([x, y]) => P(x + tr.d[0] * e, y + tr.d[1] * e));
          return <polygon key={i} points={ptsStr(pts)} fill={soft('var(--ink-2)', 30)} stroke="currentColor" strokeWidth="1.5" />;
        })}
        <polygon points={ptsStr([P(0, 0), P(s, 0), P(s, s), P(0, s)])} fill="none" stroke="currentColor" strokeWidth="2.5" />
        <Lbl p={P(a / 2, 0)} dy={-6} size={12}>a</Lbl><Lbl p={P(a + b / 2, 0)} dy={-6} size={12}>b</Lbl>
      </svg>
      <Out tone="ok">
        (a + b)² = 4·(ab/2) + c² e também (a + b)² = 4·(ab/2) + a² + b². Logo c² = a² + b²:
        {' '}{fmt(a)}² + {fmt(b)}² = {fmt(a * a, 2)} + {fmt(b * b, 2)} = {fmt(a * a + b * b, 2)} = c², c ≈ {fmt(c, 3)}
      </Out>
    </Widget>
  );
}

/* ===================== M05 — Relações métricas ===================== */
function RelacoesMetricas() {
  const O = [260, 270], R = 200, u = 40;
  const { pts, svgProps, onDown } = useDrag([onCircle(O, R, 120)], (i, p) => {
    const t0 = angleOf(O, p); const t = clamp(t0 > 270 ? 0 : t0, 10, 170); return onCircle(O, R, t);
  }, 520, 330);
  const A = pts[0], B = [O[0] - R, O[1]], C = [O[0] + R, O[1]], H = [A[0], O[1]];
  const a = (2 * R) / u, m = dist(B, H) / u, n = dist(H, C) / u, h = dist(A, H) / u, c = dist(A, B) / u, b = dist(A, C) / u;
  return (
    <Widget title="Relações métricas no triângulo retângulo" hint="Arraste A sobre a semicircunferência (todo ponto dela vê BC sob ângulo reto). A altura AH divide a hipotenusa em m e n; confira as relações ao vivo.">
      <svg {...svgProps}>
        <Bg W={520} H={330} />
        <path d={circArc(O, R, 0, 180).d} fill="none" stroke="var(--ink-2)" strokeDasharray="5 5" />
        <polygon points={ptsStr([A, B, C])} fill={soft('var(--accent)', 10)} stroke="currentColor" strokeWidth="2" />
        <Seg a={A} b={H} color="var(--warn)" w={2.5} />
        <Seg a={B} b={H} color="var(--accent)" w={5} /><Seg a={H} b={C} color="var(--accent-2)" w={5} />
        <AngleMark V={A} P={B} Q={C} right color="currentColor" />
        <AngleMark V={H} P={C} Q={A} right color="var(--warn)" />
        <Lbl p={mid(B, H)} dy={22} color="var(--accent)" w="700">m = {fmt(m, 2)}</Lbl>
        <Lbl p={mid(H, C)} dy={22} color="var(--accent-2)" w="700">n = {fmt(n, 2)}</Lbl>
        <Lbl p={mid(A, H)} dx={30} color="var(--warn)">h = {fmt(h, 2)}</Lbl>
        <Lbl p={mid(A, B)} dx={-36}>c = {fmt(c, 2)}</Lbl><Lbl p={mid(A, C)} dx={38}>b = {fmt(b, 2)}</Lbl>
        <Lbl p={B} dx={-10} dy={18} w="700">B</Lbl><Lbl p={C} dx={10} dy={18} w="700">C</Lbl><Lbl p={H} dy={-6} dx={10} w="700">H</Lbl>
        <Handle p={A} onDown={onDown(0)} label="A" dy={-12} />
      </svg>
      <Out tone="ok">
        a = {fmt(a, 2)} · h² = {fmt(h * h, 2)} = m·n = {fmt(m * n, 2)} · c² = {fmt(c * c, 2)} = a·m = {fmt(a * m, 2)} · b² = {fmt(b * b, 2)} = a·n = {fmt(a * n, 2)}<br />
        a·h = {fmt(a * h, 2)} = b·c = {fmt(b * c, 2)} · b² + c² = {fmt(b * b + c * c, 2)} = a² = {fmt(a * a, 2)}
      </Out>
    </Widget>
  );
}

/* ===================== M06 — Lei dos cossenos ===================== */
function LeiCossenos() {
  const { pts, svgProps, onDown } = useDrag([[120, 260], [430, 260], [210, 80]]);
  const [A, B, C] = pts; const u = 40;
  const a = dist(B, C) / u, b = dist(A, C) / u, c = dist(A, B) / u;
  const Ad = ang(A, B, C), Bd = ang(B, A, C), Cd = ang(C, A, B);
  const H = foot(C, A, B);
  const proj = b * Math.cos(Ad * DEG);
  const rhs = b * b + c * c - 2 * b * c * Math.cos(Ad * DEG);
  const tipo = Math.abs(a * a - (b * b + c * c)) < 0.03 * a * a ? 'reto (aproximadamente)' : a * a < b * b + c * c ? 'agudo' : 'obtuso';
  const dAB = unit(sub(B, A));
  return (
    <Widget title="Lei dos cossenos" hint="Arraste os vértices. A altura por C projeta b sobre a reta AB: essa projeção mede b·cos Â (negativa se Â é obtuso) e é ela que corrige o teorema de Pitágoras.">
      <svg {...svgProps}>
        <Bg />
        <Seg a={sub(A, mul(dAB, 300))} b={add(B, mul(dAB, 300))} color="var(--ink-2)" w={1} dash />
        <polygon points={ptsStr(pts)} fill={soft('var(--accent)', 10)} stroke="currentColor" strokeWidth="2" />
        <Seg a={C} b={H} color="var(--warn)" w={1.5} dash />
        <Seg a={A} b={H} color="var(--accent-2)" w={5} />
        <AngleMark V={H} P={A} Q={C} right color="var(--warn)" />
        <AngleMark V={A} P={B} Q={C} label={'Â=' + fmt(Ad) + '°'} lr={52} />
        <Lbl p={mid(A, H)} dy={20} color="var(--accent-2)" size={12}>b·cos Â = {fmt(proj, 2)}</Lbl>
        <Lbl p={mid(B, C)} dx={16} dy={-4} w="700">a</Lbl><Lbl p={mid(A, C)} dx={-16} w="700">b</Lbl><Lbl p={mid(A, B)} dy={-8} dx={40} w="700">c</Lbl>
        {['A', 'B', 'C'].map((l, i) => <Handle key={l} p={pts[i]} onDown={onDown(i)} label={l} />)}
      </svg>
      <Out tone="info">
        a = {fmt(a, 2)}, b = {fmt(b, 2)}, c = {fmt(c, 2)} · Â = {fmt(Ad)}°, B̂ = {fmt(Bd)}°, Ĉ = {fmt(Cd)}°<br />
        a² = <b>{fmt(a * a, 2)}</b> e b² + c² − 2bc·cos Â = {fmt(b * b, 2)} + {fmt(c * c, 2)} − 2·{fmt(b, 2)}·{fmt(c, 2)}·({fmt(Math.cos(Ad * DEG), 3)}) = <b>{fmt(rhs, 2)}</b><br />
        Comparando a² com b² + c² = {fmt(b * b + c * c, 2)}: Â é <b>{tipo}</b>.
      </Out>
    </Widget>
  );
}

/* ===================== M06 — Lei dos senos ===================== */
function LeiSenos() {
  const O = [260, 170];
  const [Rr, setR] = useState(3.5); const u = 40; const R = Rr * u;
  const { ts, svgProps, onDown } = useCircleDrag(O, [210, 330, 100]);
  const [prova, setProva] = useState(false);
  const P = ts.map((t) => onCircle(O, R, t));
  const [A, B, C] = P;
  const a = dist(B, C) / u, b = dist(A, C) / u, c = dist(A, B) / u;
  const Ad = ang(A, B, C), Bd = ang(B, A, C), Cd = ang(C, A, B);
  const Bp = sub(mul(O, 2), B);
  const sin = (x) => Math.sin(x * DEG);
  return (
    <Widget title="Lei dos senos e o raio circunscrito" hint="Arraste A, B e C sobre a circunferência e mude o raio. As três razões lado/seno do ângulo oposto são sempre iguais a 2R. Na prova, BB′ é diâmetro e o triângulo BB′C é retângulo em C.">
      <Slider label="raio R" value={Rr} onChange={setR} min={2} max={3.75} step={0.25} fmt={(x) => fmt(x, 2)} />
      <Toggle on={prova} onClick={() => setProva(!prova)}>mostrar a prova (diâmetro BB′)</Toggle>
      <svg {...svgProps}>
        <Bg />
        <circle cx={O[0]} cy={O[1]} r={R} fill="none" stroke="var(--ink-2)" strokeWidth="1.5" />
        <circle cx={O[0]} cy={O[1]} r="3" fill="currentColor" /><Lbl p={O} dx={10} dy={14} size={12}>O</Lbl>
        <polygon points={ptsStr(P)} fill={soft('var(--accent)', 12)} stroke="currentColor" strokeWidth="2" />
        <AngleMark V={A} P={B} Q={C} color="var(--accent)" r={22} />
        {prova && (<g>
          <Seg a={B} b={Bp} color="var(--accent-2)" w={2} dash />
          <polygon points={ptsStr([B, Bp, C])} fill={soft('var(--accent-2)', 12)} stroke="var(--accent-2)" strokeWidth="1.5" />
          <AngleMark V={Bp} P={B} Q={C} color="var(--accent)" r={22} />
          <AngleMark V={C} P={B} Q={Bp} right color="var(--accent-2)" />
          <Lbl p={Bp} dx={12} dy={-6} w="700" color="var(--accent-2)">B′</Lbl>
        </g>)}
        {['A', 'B', 'C'].map((l, i) => (
          <g key={l} style={{ cursor: 'grab' }} onPointerDown={onDown(i)}>
            <circle cx={P[i][0]} cy={P[i][1]} r="14" fill="transparent" />
            <circle cx={P[i][0]} cy={P[i][1]} r="7" fill="var(--accent)" stroke="var(--card)" strokeWidth="2" />
            <Lbl p={add(P[i], mul(unit(sub(P[i], O)), 20))} dy={5} w="700">{l}</Lbl>
          </g>
        ))}
      </svg>
      <Out tone="ok">
        a/sen Â = {fmt(a, 2)}/{fmt(sin(Ad), 3)} = <b>{fmt(a / sin(Ad), 2)}</b> · b/sen B̂ = {fmt(b, 2)}/{fmt(sin(Bd), 3)} = <b>{fmt(b / sin(Bd), 2)}</b> · c/sen Ĉ = {fmt(c, 2)}/{fmt(sin(Cd), 3)} = <b>{fmt(c / sin(Cd), 2)}</b> · 2R = <b>{fmt(2 * Rr, 2)}</b>
        {prova && <><br />No triângulo BB′C (reto em C): sen B̂′ = BC/BB′ = a/2R, e B̂′ = Â ou B̂′ = 180° − Â (mesmo arco BC). Em ambos os casos, sen Â = a/2R.</>}
      </Out>
    </Widget>
  );
}

/* ===================== M07 — Ângulo inscrito ===================== */
function AnguloInscrito() {
  const O = [260, 170], r = 130;
  const { ts, svgProps, onDown } = useCircleDrag(O, [200, 330, 100, 40]);
  const [outro, setOutro] = useState(false);
  const [tB, tC, tA, tA2] = ts;
  const B = onCircle(O, r, tB), C = onCircle(O, r, tC), A = onCircle(O, r, tA), A2 = onCircle(O, r, tA2);
  const span = mod360(tC - tB);
  const AinBC = mod360(tA - tB) < span;
  const start = AinBC ? tC : tB, arc = AinBC ? 360 - span : span;
  const inscr = ang(A, B, C), inscr2 = ang(A2, B, C);
  const arcD = circArc(O, r, start, arc);
  const cen = circArc(O, 34, start, arc);
  const mesmoLado = (mod360(tA2 - tB) < span) === AinBC;
  const pts = [[B, 'B', 0], [C, 'C', 1], [A, 'A', 2]].concat(outro ? [[A2, 'A′', 3]] : []);
  return (
    <Widget title="Ângulo inscrito = metade do ângulo central" hint="Arraste A sobre a circunferência: o ângulo BAC não muda enquanto A fica do mesmo lado. Arraste B ou C para mudar o arco. O arco destacado é o que fica dentro do ângulo.">
      <Toggle on={outro} onClick={() => setOutro(!outro)}>mostrar outro ponto A′</Toggle>
      <svg {...svgProps}>
        <Bg />
        <circle cx={O[0]} cy={O[1]} r={r} fill="none" stroke="var(--ink-2)" strokeWidth="1.5" />
        <path d={`M${O[0]},${O[1]} L${cen.s[0]},${cen.s[1]} A34,34 0 ${arc > 180 ? 1 : 0} 0 ${cen.e[0]},${cen.e[1]} Z`} fill={soft('var(--accent-2)', 35)} stroke="var(--accent-2)" />
        <path d={arcD.d} fill="none" stroke="var(--accent-2)" strokeWidth="6" />
        <Seg a={O} b={B} color="var(--accent-2)" /><Seg a={O} b={C} color="var(--accent-2)" />
        <Seg a={A} b={B} /><Seg a={A} b={C} />
        <AngleMark V={A} P={B} Q={C} color="var(--accent)" r={26} />
        {outro && (<g><Seg a={A2} b={B} color="var(--warn)" /><Seg a={A2} b={C} color="var(--warn)" />
          <AngleMark V={A2} P={B} Q={C} color="var(--warn)" r={22} /></g>)}
        <circle cx={O[0]} cy={O[1]} r="3.5" fill="currentColor" /><Lbl p={O} dy={-8} size={12}>O</Lbl>
        {pts.map(([p, l, i]) => (
          <g key={l} style={{ cursor: 'grab' }} onPointerDown={onDown(i)}>
            <circle cx={p[0]} cy={p[1]} r="14" fill="transparent" />
            <circle cx={p[0]} cy={p[1]} r="7" fill={l === 'A′' ? 'var(--warn)' : 'var(--accent)'} stroke="var(--card)" strokeWidth="2" />
            <Lbl p={add(p, mul(unit(sub(p, O)), 20))} dy={5} w="700">{l}</Lbl>
          </g>
        ))}
      </svg>
      <Out tone="ok">
        Arco BC (que não contém A) = ângulo central = <b>{fmt(arc)}°</b> · ∠BAC = <b>{fmt(inscr)}°</b> = {fmt(arc)}°/2
        {Math.abs(arc - 180) < 1 && ' · BC é diâmetro: ângulo reto.'}
        {outro && <><br />∠BA′C = {fmt(inscr2)}° {mesmoLado ? '— mesmo arco, mesmo ângulo.' : '— A′ está do outro lado: ∠BA′C = 180° − ∠BAC (quadrilátero inscrito ABA′C).'}</>}
      </Out>
    </Widget>
  );
}

/* ===================== M07 — Potência de ponto ===================== */
function PotenciaPonto() {
  const O = [260, 170], R = 100, u = 20;
  const { pts, svgProps, onDown } = useDrag([[440, 110]], null, 520, 340);
  const [f1, setF1] = useState(165), [f2, setF2] = useState(200);
  const P = pts[0]; const w = sub(P, O); const d2 = dot(w, w), pot = d2 - R * R;
  const secante = (phi) => {
    const v = [Math.cos(phi * DEG), -Math.sin(phi * DEG)]; const bb = dot(v, w); const disc = bb * bb - pot;
    if (disc < 0) return null;
    const t1 = -bb - Math.sqrt(disc), t2 = -bb + Math.sqrt(disc);
    return { X: add(P, mul(v, t1)), Y: add(P, mul(v, t2)), t1, t2, v };
  };
  const s1 = secante(f1), s2 = secante(f2);
  const fora = pot > 0, dd = Math.sqrt(d2);
  let tg = [];
  if (fora) { const beta = Math.acos(R / dd), base = Math.atan2(w[1], w[0]); tg = [base + beta, base - beta].map((t) => [O[0] + R * Math.cos(t), O[1] + R * Math.sin(t)]); }
  const show = (s, nm, col) => s && (<g>
    <Seg a={add(P, mul(s.v, -420))} b={add(P, mul(s.v, 420))} color="var(--ink-2)" w={1} />
    <Seg a={P} b={s.X} color={col} w={4} /><Seg a={P} b={s.Y} color={col} w={2} dash />
    <circle cx={s.X[0]} cy={s.X[1]} r="4" fill={col} /><circle cx={s.Y[0]} cy={s.Y[1]} r="4" fill={col} />
    <Lbl p={s.X} dx={-12} dy={-8} color={col} w="700">{nm[0]}</Lbl><Lbl p={s.Y} dx={-12} dy={-8} color={col} w="700">{nm[1]}</Lbl>
  </g>);
  const prod = (s) => (s ? Math.abs(s.t1 * s.t2) / (u * u) : null);
  const txt = (s, nome) => (s ? fmt(Math.abs(s.t1) / u, 2) + '·' + fmt(Math.abs(s.t2) / u, 2) + ' = ' + fmt(prod(s), 2) : nome + ' não corta a circunferência');
  return (
    <Widget title="Potência de um ponto" hint="Arraste P (dentro ou fora da circunferência) e gire as duas retas. Os produtos PA·PB e PC·PD são sempre iguais a |d² − R²|; fora, também valem PT² (segmento tangente).">
      <Slider label="direção da reta 1" value={f1} onChange={setF1} min={0} max={359} fmt={(x) => x + '°'} />
      <Slider label="direção da reta 2" value={f2} onChange={setF2} min={0} max={359} fmt={(x) => x + '°'} />
      <svg {...svgProps}>
        <Bg />
        <circle cx={O[0]} cy={O[1]} r={R} fill={soft('var(--accent)', 6)} stroke="currentColor" strokeWidth="2" />
        <circle cx={O[0]} cy={O[1]} r="3" fill="currentColor" /><Lbl p={O} dy={16} size={12}>O</Lbl>
        {show(s1, ['A', 'B'], 'var(--accent)')}{show(s2, ['C', 'D'], 'var(--accent-2)')}
        {tg.map((T, i) => <g key={i}><Seg a={P} b={T} color="var(--warn)" w={2} /><circle cx={T[0]} cy={T[1]} r="4" fill="var(--warn)" /><Lbl p={T} dx={10} dy={-6} color="var(--warn)" w="700">T</Lbl></g>)}
        <Handle p={P} onDown={onDown(0)} label="P" />
      </svg>
      <Out tone="ok">
        R = {fmt(R / u, 1)}, d = OP = {fmt(dd / u, 2)} → pot(P) = d² − R² = <b>{fmt(pot / (u * u), 2)}</b> ({fora ? 'P exterior' : Math.abs(pot) < 100 ? 'P praticamente sobre a circunferência' : 'P interior'})<br />
        PA·PB = {txt(s1, 'a reta 1')} · PC·PD = {txt(s2, 'a reta 2')}
        {fora && <> · PT² = {fmt(pot / (u * u), 2)} (PT = {fmt(Math.sqrt(pot) / u, 2)})</>}
      </Out>
    </Widget>
  );
}

/* ===================== M08 — Pontos notáveis ===================== */
function PontosNotaveis() {
  const { pts, svgProps, onDown } = useDrag([[100, 280], [430, 270], [200, 70]]);
  const [on, setOn] = useState({ G: true, I: false, O: false, H: false, E: false });
  const tg = (k) => setOn((o) => ({ ...o, [k]: !o[k] }));
  const [A, B, C] = pts;
  const a = dist(B, C), b = dist(A, C), c = dist(A, B);
  const G = mul(add(add(A, B), C), 1 / 3);
  const I = mul(add(add(mul(A, a), mul(B, b)), mul(C, c)), 1 / (a + b + c));
  const S = areaPoly(pts), r = (2 * S) / (a + b + c);
  const O = circum(A, B, C) || G; const R = dist(O, A);
  const H = sub(add(add(A, B), C), mul(O, 2));
  const Ad = ang(A, B, C), Bd = ang(B, A, C), Cd = ang(C, A, B), mx = Math.max(Ad, Bd, Cd);
  const tipo = Math.abs(mx - 90) < 1 ? 'retângulo' : mx > 90 ? 'obtusângulo' : 'acutângulo';
  const V = [A, B, C];
  const euler = dist(O, H) > 2;
  return (
    <Widget title="Os pontos notáveis do triângulo" hint="Ligue cada ponto e arraste os vértices. Observe quando O e H saem do triângulo (obtusângulo) e como O, G e H ficam sempre alinhados, com OG : GH = 1 : 2 (reta de Euler).">
      <Row>
        <Toggle on={on.G} onClick={() => tg('G')}>G baricentro (medianas)</Toggle>
        <Toggle on={on.I} onClick={() => tg('I')}>I incentro (bissetrizes)</Toggle>
        <Toggle on={on.O} onClick={() => tg('O')}>O circuncentro (mediatrizes)</Toggle>
        <Toggle on={on.H} onClick={() => tg('H')}>H ortocentro (alturas)</Toggle>
        <Toggle on={on.E} onClick={() => tg('E')}>reta de Euler</Toggle>
      </Row>
      <svg {...svgProps}>
        <Bg />
        {on.O && <circle cx={O[0]} cy={O[1]} r={R} fill="none" stroke="var(--accent-2)" strokeWidth="1.2" strokeDasharray="4 4" />}
        {on.I && <circle cx={I[0]} cy={I[1]} r={r} fill={soft('var(--ok)', 10)} stroke="var(--ok)" strokeWidth="1.5" />}
        <polygon points={ptsStr(pts)} fill={soft('var(--accent)', 8)} stroke="currentColor" strokeWidth="2.5" />
        {on.G && V.map((X, i) => <Seg key={'g' + i} a={X} b={mid(V[(i + 1) % 3], V[(i + 2) % 3])} color="var(--accent)" w={1.3} />)}
        {on.I && V.map((X, i) => {
          const Y = V[(i + 1) % 3], Z = V[(i + 2) % 3]; const y = dist(X, Z), z = dist(X, Y);
          const D = mul(add(mul(Y, y), mul(Z, z)), 1 / (y + z));
          return <Seg key={'i' + i} a={X} b={D} color="var(--ok)" w={1.3} />;
        })}
        {on.O && V.map((X, i) => { const Mm = mid(X, V[(i + 1) % 3]); return <g key={'o' + i}><Seg a={Mm} b={O} color="var(--accent-2)" w={1.3} />{dist(Mm, O) > 14 && <AngleMark V={Mm} P={X} Q={O} right color="var(--accent-2)" />}</g>; })}
        {on.H && V.map((X, i) => {
          const Y = V[(i + 1) % 3], Z = V[(i + 2) % 3]; const F = foot(X, Y, Z);
          return (<g key={'h' + i}><Seg a={X} b={F} color="var(--warn)" w={1.3} /><Seg a={F} b={H} color="var(--warn)" w={1} dash />
            <Seg a={Y} b={F} color="var(--ink-2)" w={1} dash /></g>);
        })}
        {on.E && euler && <Seg a={add(O, mul(unit(sub(O, H)), 400))} b={add(H, mul(unit(sub(H, O)), 400))} color={PEN} w={1.5} />}
        {[[on.G || on.E, G, 'G', 'var(--accent)'], [on.I, I, 'I', 'var(--ok)'], [on.O || on.E, O, 'O', 'var(--accent-2)'], [on.H || on.E, H, 'H', 'var(--warn)']].map(([vis, p, l, col]) => vis && (
          <g key={l}><circle cx={p[0]} cy={p[1]} r="5" fill={col} stroke="var(--card)" strokeWidth="1.5" /><Lbl p={p} dx={10} dy={-8} color={col} w="700">{l}</Lbl></g>
        ))}
        {['A', 'B', 'C'].map((l, i) => <Handle key={l} p={pts[i]} onDown={onDown(i)} label={l} color="var(--ink-2)" />)}
      </svg>
      <Out tone="info">
        Triângulo {tipo} (Â = {fmt(Ad)}°, B̂ = {fmt(Bd)}°, Ĉ = {fmt(Cd)}°). r = {fmt(r / 40, 2)}, R = {fmt(R / 40, 2)} (unidade = 40 px).
        {on.G && <> G divide cada mediana na razão 2 : 1 a partir do vértice.</>}
        {on.E && (euler ? <> OG = {fmt(dist(O, G) / 40, 2)}, GH = {fmt(dist(G, H) / 40, 2)}, GH/OG = {fmt(dist(G, H) / dist(O, G), 3)}.</> : <> Triângulo (quase) equilátero: O, G, H e I coincidem e a reta de Euler não está definida.</>)}
      </Out>
    </Widget>
  );
}

/* ===================== M08 — Teorema da bissetriz interna ===================== */
function BissetrizInterna() {
  const { pts, svgProps, onDown } = useDrag([[180, 70], [70, 270], [400, 270]]);
  const [ext, setExt] = useState(false);
  const [A, B, C] = pts; const u = 40;
  const b = dist(A, C), c = dist(A, B);
  const D = mul(add(mul(B, b), mul(C, c)), 1 / (b + c));
  const temE = Math.abs(b - c) > 4;
  const E = temE ? mul(sub(mul(B, b), mul(C, c)), 1 / (b - c)) : null;
  const dBC = unit(sub(C, B));
  return (
    <Widget title="Teorema da bissetriz interna" hint="Arraste os vértices. A bissetriz de Â corta BC em D, dividindo-o na mesma razão dos lados adjacentes: BD/DC = AB/AC. Ligue a bissetriz externa para ver o ponto E com EB/EC = AB/AC.">
      <Toggle on={ext} onClick={() => setExt(!ext)}>bissetriz externa</Toggle>
      <svg {...svgProps}>
        <Bg />
        {ext && <Seg a={sub(B, mul(dBC, 600))} b={add(C, mul(dBC, 600))} color="var(--ink-2)" w={1} dash />}
        <polygon points={ptsStr(pts)} fill={soft('var(--accent)', 8)} stroke="currentColor" strokeWidth="2" />
        <Seg a={B} b={D} color="var(--accent)" w={5} /><Seg a={D} b={C} color="var(--accent-2)" w={5} />
        <Seg a={A} b={D} color="var(--warn)" w={2} />
        <AngleMark V={A} P={B} Q={D} r={30} color="var(--warn)" /><AngleMark V={A} P={D} Q={C} r={36} color="var(--warn)" />
        {ext && E && (<g>
          <Seg a={A} b={E} color={PEN} w={1.5} />
          <circle cx={E[0]} cy={E[1]} r="5" fill={PEN} /><Lbl p={E} dy={-10} color={PEN} w="700">E</Lbl>
        </g>)}
        <circle cx={D[0]} cy={D[1]} r="5" fill="var(--warn)" /><Lbl p={D} dy={20} w="700">D</Lbl>
        <Lbl p={mid(A, B)} dx={-30} color="var(--accent)">c = {fmt(c / u, 2)}</Lbl>
        <Lbl p={mid(A, C)} dx={36} color="var(--accent-2)">b = {fmt(b / u, 2)}</Lbl>
        {['A', 'B', 'C'].map((l, i) => <Handle key={l} p={pts[i]} onDown={onDown(i)} label={l} color="var(--ink-2)" />)}
      </svg>
      <Out tone="ok">
        BD/DC = {fmt(dist(B, D) / u, 2)}/{fmt(dist(D, C) / u, 2)} = <b>{fmt(dist(B, D) / dist(D, C), 3)}</b> · AB/AC = {fmt(c / u, 2)}/{fmt(b / u, 2)} = <b>{fmt(c / b, 3)}</b>
        {ext && (E ? <> · EB/EC = {fmt(dist(E, B) / dist(E, C), 3)} (mesma razão, divisão externa)</> : <> · AB = AC: a bissetriz externa é paralela a BC (não há E).</>)}
      </Out>
    </Widget>
  );
}

/* ===================== M09 — Fórmula de Heron ===================== */
function HeronArea() {
  const [a, setA] = useState(14), [b, setB] = useState(15), [c, setC] = useState(13);
  const p = (a + b + c) / 2; const prod = p * (p - a) * (p - b) * (p - c);
  const ok = a < b + c && b < a + c && c < a + b;
  const S = ok ? Math.sqrt(prod) : NaN;
  const W = 520, H = 280;
  let tri = null, hgt = 0;
  if (ok) {
    const x = (a * a + c * c - b * b) / (2 * a); const y = Math.sqrt(Math.max(0, c * c - x * x)); hgt = y;
    const xs = [0, a, x], sc = Math.min((W - 80) / (Math.max(...xs) - Math.min(...xs)), (H - 60) / (y || 1));
    const x0 = 40 - Math.min(...xs) * sc;
    tri = [[x0, H - 30], [x0 + a * sc, H - 30], [x0 + x * sc, H - 30 - y * sc]];
  }
  const preset = (x, y, z) => () => { setA(x); setB(y); setC(z); };
  return (
    <Widget title="Fórmula de Heron passo a passo" hint="Escolha os três lados (ou um exemplo clássico). A área sai só dos lados: S = √(p(p − a)(p − b)(p − c)), com p o semiperímetro. Compare com base × altura / 2.">
      <Slider label="a = BC" value={a} onChange={setA} min={1} max={30} />
      <Slider label="b = CA" value={b} onChange={setB} min={1} max={30} />
      <Slider label="c = AB" value={c} onChange={setC} min={1} max={30} />
      <Row>
        <Btn onClick={preset(5, 4, 3)}>3-4-5</Btn><Btn onClick={preset(14, 15, 13)}>13-14-15</Btn>
        <Btn onClick={preset(6, 5, 5)}>5-5-6</Btn><Btn onClick={preset(9, 8, 7)}>7-8-9</Btn><Btn onClick={preset(8, 8, 8)}>equilátero de lado 8</Btn>
      </Row>
      <svg {...svgStatic(W, H)}>
        <Bg W={W} H={H} />
        {tri ? (<g>
          <polygon points={ptsStr(tri)} fill={soft('var(--accent)', 20)} stroke="var(--accent)" strokeWidth="2.5" />
          <Seg a={tri[2]} b={[tri[2][0], tri[0][1]]} color="var(--warn)" w={1.5} dash />
          <Lbl p={mid(tri[0], tri[1])} dy={20}>a = {a}</Lbl>
          <Lbl p={mid(tri[1], tri[2])} dx={22}>b = {b}</Lbl>
          <Lbl p={mid(tri[0], tri[2])} dx={-22}>c = {c}</Lbl>
          <Lbl p={[tri[2][0], (tri[2][1] + tri[0][1]) / 2]} dx={8} anchor="start" color="var(--warn)" size={12}>h = {fmt(hgt, 2)}</Lbl>
        </g>) : <Lbl p={[W / 2, H / 2]} color={PEN} size={15}>Esses lados não formam triângulo (desigualdade triangular).</Lbl>}
      </svg>
      <Out tone={ok ? 'ok' : 'bad'}>
        p = ({a} + {b} + {c})/2 = <b>{fmt(p, 1)}</b> · p − a = {fmt(p - a, 1)} · p − b = {fmt(p - b, 1)} · p − c = {fmt(p - c, 1)}<br />
        p(p − a)(p − b)(p − c) = {fmt(prod, 2)} → S = {ok ? <b>{fmt(S, 3)}</b> : '—'}
        {ok && <> · conferindo: a·h/2 = {a}·{fmt(hgt, 3)}/2 = {fmt((a * hgt) / 2, 3)} · r = S/p = {fmt(S / p, 3)} · R = abc/4S = {fmt((a * b * c) / (4 * S), 3)}</>}
      </Out>
    </Widget>
  );
}

/* ===================== M09 — Setor e segmento circular ===================== */
function SetorCircular() {
  const [r, setR] = useState(6), [al, setAl] = useState(120);
  const O = [200, 165], sc = 13, R = r * sc;
  const arc = circArc(O, R, 0, al);
  const setor = (al / 360) * Math.PI * r * r, comp = (al / 360) * 2 * Math.PI * r;
  const tri = 0.5 * r * r * Math.sin(al * DEG), seg = setor - tri;
  const g = (x, y) => { while (y) [x, y] = [y, x % y]; return x; };
  const num = al * r * r, gg = g(num, 360), fn = num / gg, fd = 360 / gg;
  const coefStr = fd === 1 ? String(fn) : `(${fn}/${fd})`;
  const large = al > 180 ? 1 : 0;
  return (
    <Widget title="Setor, arco e segmento circular" hint="O setor é uma fatia do disco: a fração α/360° do círculo. O segmento circular é o setor menos o triângulo OAB (área ½r²·sen α).">
      <Slider label="raio r" value={r} onChange={setR} min={1} max={10} />
      <Slider label="ângulo central α" value={al} onChange={setAl} min={5} max={355} step={5} fmt={(x) => x + '°'} />
      <svg {...svgStatic(520, 330)}>
        <Bg W={520} H={330} />
        <circle cx={O[0]} cy={O[1]} r={R} fill="none" stroke="var(--ink-2)" strokeDasharray="4 4" />
        <path d={`M${O[0]},${O[1]} L${arc.s[0]},${arc.s[1]} A${R},${R} 0 ${large} 0 ${arc.e[0]},${arc.e[1]} Z`} fill={soft('var(--accent)', 22)} stroke="var(--accent)" strokeWidth="2" />
        <path d={`M${arc.s[0]},${arc.s[1]} A${R},${R} 0 ${large} 0 ${arc.e[0]},${arc.e[1]} Z`} fill={soft('var(--accent-2)', 40)} stroke="none" />
        <Seg a={arc.s} b={arc.e} color="var(--accent-2)" w={1.5} />
        <path d={arc.d} fill="none" stroke="var(--warn)" strokeWidth="4" />
        <path d={circArc(O, 22, 0, al).d} fill="none" stroke="currentColor" />
        <Lbl p={O} dx={-6} dy={18} size={12}>O</Lbl>
        <Lbl p={onCircle(O, 38, al / 2)} dy={4} size={12}>α</Lbl>
        <g transform="translate(380,60)">
          <rect x="0" y="0" width="14" height="14" fill={soft('var(--accent)', 40)} /><text x="20" y="12" fontSize="12" fill="currentColor">setor</text>
          <rect x="0" y="24" width="14" height="14" fill={soft('var(--accent-2)', 60)} /><text x="20" y="36" fontSize="12" fill="currentColor">segmento</text>
          <rect x="0" y="50" width="14" height="4" fill="var(--warn)" /><text x="20" y="56" fontSize="12" fill="currentColor">arco</text>
        </g>
      </svg>
      <Out tone="info">
        Área do setor = (α/360°)·πr² = ({al}/360)·π·{r}² = <b>{coefStr}π ≈ {fmt(setor, 3)}</b> · Arco = (α/360°)·2πr ≈ <b>{fmt(comp, 3)}</b><br />
        Triângulo OAB = ½r²·sen α ≈ {fmt(tri, 3)} {al > 180 ? '(sen α < 0: na prática o triângulo é somado)' : ''} → segmento ≈ <b>{fmt(seg, 3)}</b>
      </Out>
    </Widget>
  );
}

/* ===================== M10 — Poliedros e relação de Euler ===================== */
const PHI = (1 + Math.sqrt(5)) / 2;
function perms3(v) { const [a, b, c] = v; return [[a, b, c], [b, c, a], [c, a, b]]; }
function signs(v) { const out = []; for (let m = 0; m < 8; m++) out.push(v.map((x, i) => ((m >> i) & 1 ? -x : x))); return out; }
const uniq = (pts) => { const s = new Map(); pts.forEach((p) => s.set(p.map((x) => (x + 0).toFixed(4)).join(','), p)); return [...s.values()]; };
function ngon(n, R, z) { return Array.from({ length: n }, (_, k) => [R * Math.cos((2 * Math.PI * k) / n), R * Math.sin((2 * Math.PI * k) / n), z]); }
const RP = 1 / (2 * Math.sin(Math.PI / 5));
const SOLIDOS = {
  'Tetraedro': { F: 4, faces: '4 triângulos', v: () => [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]] },
  'Cubo (hexaedro)': { F: 6, faces: '6 quadrados', v: () => signs([1, 1, 1]) },
  'Octaedro': { F: 8, faces: '8 triângulos', v: () => uniq([].concat(...perms3([1, 0, 0]).map(signs))) },
  'Dodecaedro': { F: 12, faces: '12 pentágonos', v: () => uniq(signs([1, 1, 1]).concat(...perms3([0, 1 / PHI, PHI]).map(signs))) },
  'Icosaedro': { F: 20, faces: '20 triângulos', v: () => uniq([].concat(...perms3([0, 1, PHI]).map(signs))) },
  'Prisma triangular': { F: 5, faces: '2 triângulos + 3 quadrados', v: () => ngon(3, 1 / Math.sqrt(3), 0.5).concat(ngon(3, 1 / Math.sqrt(3), -0.5)) },
  'Prisma pentagonal': { F: 7, faces: '2 pentágonos + 5 quadrados', v: () => ngon(5, RP, 0.5).concat(ngon(5, RP, -0.5)) },
  'Pirâmide quadrangular': { F: 5, faces: '1 quadrado + 4 triângulos', v: () => ngon(4, Math.SQRT1_2, -0.3).concat([[0, 0, Math.SQRT1_2 - 0.3]]) },
  'Pirâmide pentagonal': { F: 6, faces: '1 pentágono + 5 triângulos', v: () => ngon(5, RP, -0.25).concat([[0, 0, Math.sqrt(1 - RP * RP) - 0.25]]) },
  'Tetraedro truncado': { F: 8, faces: '4 triângulos + 4 hexágonos', v: () => uniq([].concat(...perms3([3, 1, 1]).map(signs)).filter((p) => p.filter((x) => x < 0).length % 2 === 0)) },
  'Cuboctaedro': { F: 14, faces: '8 triângulos + 6 quadrados', v: () => uniq([].concat(...perms3([1, 1, 0]).map(signs))) },
};
function edgesOf(V) {
  let m = Infinity; const d3 = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]);
  for (let i = 0; i < V.length; i++) for (let j = i + 1; j < V.length; j++) m = Math.min(m, d3(V[i], V[j]));
  const E = []; for (let i = 0; i < V.length; i++) for (let j = i + 1; j < V.length; j++) if (d3(V[i], V[j]) < m * 1.001) E.push([i, j]);
  return E;
}
function PoliedrosEuler() {
  const [nome, setNome] = useState('Cubo (hexaedro)');
  const [rot, setRot] = useState(30);
  const [auto, setAuto] = useState(true);
  const [destaque, setDestaque] = useState('A');
  useEffect(() => {
    if (!auto) return undefined;
    let raf; let last = null;
    const step = (ts) => { if (last !== null) setRot((r) => (r + (ts - last) * 0.02) % 360); last = ts; raf = requestAnimationFrame(step); };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [auto]);
  const sol = SOLIDOS[nome];
  const V = useMemo(() => { const v = sol.v(); const s = Math.max(...v.map((p) => Math.hypot(...p))); return v.map((p) => p.map((x) => x / s)); }, [nome]); // eslint-disable-line react-hooks/exhaustive-deps
  const E = useMemo(() => edgesOf(V), [V]);
  const ry = rot * DEG, rx = 22 * DEG;
  const P = V.map(([x, y, z]) => {
    const x1 = x * Math.cos(ry) + y * Math.sin(ry), y1 = -x * Math.sin(ry) + y * Math.cos(ry);
    const yy = z * Math.cos(rx) - y1 * Math.sin(rx), depth = z * Math.sin(rx) + y1 * Math.cos(rx);
    const k = 3 / (3.6 - depth);
    return [260 + 115 * k * x1, 165 - 115 * k * yy, depth];
  });
  const nV = V.length, nA = E.length, nF = sol.F;
  return (
    <Widget title="Poliedros convexos e a relação de Euler" hint="Escolha um poliedro e conte vértices, arestas e faces. Arestas de trás aparecem tracejadas. Para todo poliedro convexo, V − A + F = 2.">
      <Row>{Object.keys(SOLIDOS).map((k) => <Chip key={k} on={k === nome} onClick={() => setNome(k)}>{k}</Chip>)}</Row>
      <Row>
        <Toggle on={auto} onClick={() => setAuto(!auto)}>girar automaticamente</Toggle>
        {!auto && <Slider label="rotação" value={Math.round(rot)} onChange={setRot} min={0} max={359} fmt={(x) => x + '°'} />}
        <Chip on={destaque === 'V'} onClick={() => setDestaque('V')}>destacar vértices</Chip>
        <Chip on={destaque === 'A'} onClick={() => setDestaque('A')}>destacar arestas</Chip>
      </Row>
      <svg {...svgStatic(520, 330)}>
        <Bg W={520} H={330} />
        {E.map(([i, j], k) => {
          const back = (P[i][2] + P[j][2]) / 2 < -0.05;
          return <line key={k} x1={P[i][0]} y1={P[i][1]} x2={P[j][0]} y2={P[j][1]} stroke={destaque === 'A' && !back ? 'var(--accent)' : 'currentColor'}
            strokeWidth={back ? 1 : 2.2} strokeDasharray={back ? '4 4' : undefined} opacity={back ? 0.5 : 1} />;
        })}
        {P.map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r={destaque === 'V' ? 5 : 2.5} fill={destaque === 'V' ? 'var(--accent-2)' : 'currentColor'} opacity={p[2] < -0.05 ? 0.5 : 1} />)}
      </svg>
      <Out tone="ok">
        {nome}: faces = {sol.faces}. V = <b>{nV}</b>, A = <b>{nA}</b>, F = <b>{nF}</b> → V − A + F = {nV} − {nA} + {nF} = <b>{nV - nA + nF}</b>
      </Out>
    </Widget>
  );
}

/* ===================== M10 — Por que só 5 poliedros de Platão ===================== */
const PLATAO = { '3,3': 'tetraedro', '4,3': 'cubo', '3,4': 'octaedro', '5,3': 'dodecaedro', '3,5': 'icosaedro' };
const NOMEPOL = { 3: 'triângulos', 4: 'quadrados', 5: 'pentágonos', 6: 'hexágonos', 7: 'heptágonos', 8: 'octógonos' };
function PlatonicosCondicao() {
  const [p, setP] = useState(3), [q, setQ] = useState(4);
  const intA = ((p - 2) * 180) / p; const tot = q * intA;
  const den = 2 * p + 2 * q - p * q;
  const A = den > 0 ? (2 * p * q) / den : null;
  const ok = den > 0;
  const O = [260, 175], L = Math.min(80, 300 / p);
  const polys = [];
  for (let k = 0; k < q; k++) {
    const pts = [O]; let cur = O; let dir = (-90 + k * intA) * DEG;
    const ext = Math.PI - intA * DEG;
    for (let s = 0; s < p - 1; s++) { const nx = add(cur, [L * Math.cos(dir), L * Math.sin(dir)]); pts.push(nx); cur = nx; dir += ext; }
    polys.push(pts);
  }
  const cor = tot < 360 - 1e-9 ? 'var(--accent)' : tot > 360 + 1e-9 ? PEN : 'var(--warn)';
  return (
    <Widget title="Por que só existem 5 poliedros regulares?" hint="Escolha o polígono das faces (p lados) e quantas faces se encontram em cada vértice (q). Em torno de um vértice, a soma dos ângulos precisa ser menor que 360° para o vértice 'fechar' no espaço.">
      <Row>{[3, 4, 5, 6, 7, 8].map((k) => <Chip key={k} on={p === k} onClick={() => setP(k)}>p = {k}</Chip>)}</Row>
      <Row>{[3, 4, 5, 6, 7, 8].map((k) => <Chip key={k} on={q === k} onClick={() => setQ(k)}>q = {k}</Chip>)}</Row>
      <svg {...svgStatic(520, 340)}>
        <Bg />
        {polys.map((pts, k) => (
          <polygon key={k} points={ptsStr(pts)} fill={soft(cor, k % 2 ? 16 : 30)} stroke={k * intA >= 360 - 1e-9 ? PEN : 'currentColor'} strokeWidth="1.5" />
        ))}
        <circle cx={O[0]} cy={O[1]} r="4" fill="currentColor" />
      </svg>
      <Out tone={ok ? 'ok' : 'bad'}>
        {q} {NOMEPOL[p]} por vértice: {q} × {fmt(intA, 1)}° = <b>{fmt(tot, 1)}°</b> {tot < 360 - 1e-9 ? '< 360°: sobra uma folga e as faces dobram formando um vértice de poliedro.' : Math.abs(tot - 360) < 1e-9 ? '= 360°: fica plano (ladrilhamento), não fecha um poliedro.' : '> 360°: os polígonos se sobrepõem, impossível.'}<br />
        Condição equivalente: 1/p + 1/q = {fmt(1 / p + 1 / q, 3)} {ok ? '>' : '≤'} 1/2.
        {ok && <> Com pF = 2A, qV = 2A e V − A + F = 2: A = 2pq/(2p + 2q − pq) = <b>{A}</b>, V = 2A/q = <b>{(2 * A) / q}</b>, F = 2A/p = <b>{(2 * A) / p}</b>, ou seja, o <b>{PLATAO[p + ',' + q]}</b>.</>}
      </Out>
    </Widget>
  );
}

/* ===================== M11 — Princípio de Cavalieri (esfera) ===================== */
function Cavalieri() {
  const R = 5; const [h, setH] = useState(2.5);
  const sc = 22, base = 250;
  const r1 = Math.sqrt(Math.max(0, R * R - h * h));
  const L = [140, base], Rc = [380, base];
  const y = base - h * sc;
  const area = Math.PI * (R * R - h * h);
  const hemi = `M${L[0] - R * sc},${base} A${R * sc},${R * sc} 0 0 1 ${L[0] + R * sc},${base} Z`;
  return (
    <Widget title="Princípio de Cavalieri: o volume da esfera" hint="À esquerda, meia esfera de raio R. À direita, um cilindro de raio R e altura R do qual se retirou um cone (vértice embaixo). Mova o plano: as duas seções têm sempre a mesma área π(R² − h²). Logo os volumes são iguais.">
      <Slider label="altura do plano h" value={h} onChange={setH} min={0} max={R} step={0.1} fmt={(x) => fmt(x, 1)} />
      <svg {...svgStatic(520, 340)}>
        <Bg />
        <path d={hemi} fill={soft('var(--accent)', 12)} stroke="currentColor" strokeWidth="2" />
        <rect x={Rc[0] - R * sc} y={base - R * sc} width={2 * R * sc} height={R * sc} fill={soft('var(--accent-2)', 12)} stroke="currentColor" strokeWidth="2" />
        <polygon points={ptsStr([[Rc[0], base], [Rc[0] - R * sc, base - R * sc], [Rc[0] + R * sc, base - R * sc]])} fill="var(--card)" stroke="currentColor" strokeWidth="1.5" strokeDasharray="5 4" />
        <Seg a={[20, y]} b={[500, y]} color="var(--warn)" w={1.5} dash />
        <Seg a={[L[0] - r1 * sc, y]} b={[L[0] + r1 * sc, y]} color="var(--accent)" w={5} />
        <Seg a={[Rc[0] - R * sc, y]} b={[Rc[0] - h * sc, y]} color="var(--accent-2)" w={5} />
        <Seg a={[Rc[0] + h * sc, y]} b={[Rc[0] + R * sc, y]} color="var(--accent-2)" w={5} />
        <Seg a={L} b={[L[0], y]} color="var(--ink-2)" w={1} /><Lbl p={[L[0], (base + y) / 2]} dx={-6} anchor="end" size={12}>h</Lbl>
        <Lbl p={[L[0], base]} dy={18} size={12}>meia esfera (R = 5)</Lbl>
        <Lbl p={[Rc[0], base]} dy={18} size={12}>cilindro menos cone</Lbl>
        <g transform={`translate(${L[0] + 120},300)`}><circle r={Math.max(0.1, r1 * 3)} fill={soft('var(--accent)', 45)} stroke="var(--accent)" /></g>
        <g transform={`translate(${Rc[0] + 120},300)`}>
          <circle r={R * 3} fill={soft('var(--accent-2)', 45)} stroke="var(--accent-2)" /><circle r={Math.max(0.1, h * 3)} fill="var(--card)" stroke="var(--accent-2)" />
        </g>
      </svg>
      <Out tone="ok">
        Seção da esfera: disco de raio √(R² − h²) = {fmt(r1, 2)}, área π({R * R} − {fmt(h * h, 2)}) ≈ <b>{fmt(area, 2)}</b><br />
        Seção do sólido da direita: coroa entre os raios h = {fmt(h, 1)} e R = {R}, área π(R² − h²) ≈ <b>{fmt(area, 2)}</b><br />
        Volume da meia esfera = πR³ − πR³/3 = (2/3)πR³, logo a esfera tem <b>V = (4/3)πR³</b>.
      </Out>
    </Widget>
  );
}

/* ===================== M11 — Tronco de cone ===================== */
function TroncoCone() {
  const [R, setR] = useState(5), [r, setr] = useState(2), [h, setH] = useState(4);
  const sc = 24, cx = 260, base = 290, ell = 0.28;
  const yT = base - h * sc;
  const isCil = Math.abs(R - r) < 1e-9;
  const big = Math.max(R, r), small = Math.min(R, r);
  const Hc = isCil ? Infinity : (h * big) / (big - small); // altura do cone completo (a partir da base maior)
  const ySmall = R >= r ? yT : base;
  const yApex = isCil ? null : (R >= r ? base - Hc * sc : yT + Hc * sc);
  const V = (Math.PI * h * (R * R + R * r + r * r)) / 3;
  const g = Math.hypot(h, R - r);
  const lat = Math.PI * (R + r) * g;
  const Vdif = isCil ? Math.PI * R * R * h : (Math.PI * big * big * Hc) / 3 - (Math.PI * small * small * (Hc - h)) / 3;
  return (
    <Widget title="Tronco de cone" hint="O tronco é um cone grande menos um cone pequeno semelhante (tracejado). Ajuste os raios e a altura e compare a fórmula direta com a diferença dos dois cones.">
      <Slider label="raio da base inferior R" value={R} onChange={setR} min={1} max={8} step={0.5} fmt={(x) => fmt(x)} />
      <Slider label="raio da base superior r" value={r} onChange={setr} min={0} max={8} step={0.5} fmt={(x) => fmt(x)} />
      <Slider label="altura h" value={h} onChange={setH} min={1} max={9} step={0.5} fmt={(x) => fmt(x)} />
      <svg {...svgStatic(520, 330)}>
        <Bg W={520} H={330} />
        {!isCil && yApex !== null && (
          <polygon points={ptsStr([[cx - small * sc, ySmall], [cx, yApex], [cx + small * sc, ySmall]])} fill="none" stroke="var(--ink-2)" strokeDasharray="5 5" />
        )}
        <polygon points={ptsStr([[cx - R * sc, base], [cx - r * sc, yT], [cx + r * sc, yT], [cx + R * sc, base]])} fill={soft('var(--accent)', 18)} stroke="none" />
        <Seg a={[cx - R * sc, base]} b={[cx - r * sc, yT]} w={2.2} /><Seg a={[cx + R * sc, base]} b={[cx + r * sc, yT]} w={2.2} />
        <ellipse cx={cx} cy={base} rx={R * sc} ry={R * sc * ell} fill="none" stroke="currentColor" strokeWidth="2" />
        <ellipse cx={cx} cy={yT} rx={Math.max(0.1, r * sc)} ry={Math.max(0.1, r * sc * ell)} fill={soft('var(--accent-2)', 25)} stroke="currentColor" strokeWidth="2" />
        <Seg a={[cx, base]} b={[cx + R * sc, base]} color="var(--accent)" w={2} /><Lbl p={[cx + (R * sc) / 2, base]} dy={-6} color="var(--accent)" w="700">R</Lbl>
        <Seg a={[cx, yT]} b={[cx + r * sc, yT]} color="var(--accent-2)" w={2} /><Lbl p={[cx + (r * sc) / 2, yT]} dy={-6} color="var(--accent-2)" w="700">r</Lbl>
        <Seg a={[cx - big * sc - 20, base]} b={[cx - big * sc - 20, yT]} color="var(--warn)" w={1.5} />
        <Lbl p={[cx - big * sc - 26, (base + yT) / 2]} anchor="end" color="var(--warn)" w="700">h</Lbl>
      </svg>
      <Out tone="ok">
        V = πh(R² + Rr + r²)/3 = π·{fmt(h)}·({fmt(R * R, 2)} + {fmt(R * r, 2)} + {fmt(r * r, 2)})/3 ≈ <b>{fmt(V, 3)}</b>
        {' '}· cone grande − cone pequeno ≈ <b>{fmt(Vdif, 3)}</b>{isCil ? ' (R = r: é um cilindro)' : ` (altura do cone completo H = h·${fmt(big)}/(${fmt(big)} − ${fmt(small)}) = ${fmt(Hc, 2)})`}<br />
        geratriz g = √(h² + (R − r)²) ≈ {fmt(g, 3)} · área lateral = π(R + r)g ≈ {fmt(lat, 3)} · área total ≈ {fmt(lat + Math.PI * (R * R + r * r), 3)}
      </Out>
    </Widget>
  );
}

export default { ParalelasTransversal, SomaAngulosTriangulo, CasosCongruencia, DesigualdadeTriangular, PoligonoRegular, Varignon, TalesExplorador, SemelhancaEscala, PitagorasProva, RelacoesMetricas, LeiCossenos, LeiSenos, AnguloInscrito, PotenciaPonto, PontosNotaveis, BissetrizInterna, HeronArea, SetorCircular, PoliedrosEuler, PlatonicosCondicao, Cavalieri, TroncoCone };
