// Kit de componentes para os widgets interativos.
// Use SEMPRE estes blocos para manter o visual consistente.
import React, { useMemo } from 'react';
import { Tex } from '../components/Md.jsx';

// Moldura padrão de um widget
export function Widget({ title, hint, children, wide }) {
  return (
    <div className={'wg' + (wide ? ' wg-wide' : '')}>
      <div className="wg-head">
        <span className="wg-badge">interativo</span>
        <span className="wg-title">{title}</span>
      </div>
      {hint && <div className="wg-hint">{hint}</div>}
      <div className="wg-body">{children}</div>
    </div>
  );
}

// Controle deslizante com rótulo e valor
export function Slider({ label, value, onChange, min = 0, max = 10, step = 1, fmt }) {
  return (
    <label className="wg-slider">
      <span className="wg-slider-label">{label}</span>
      <input type="range" min={min} max={max} step={step} value={value}
        onChange={(e) => onChange(Number(e.target.value))} />
      <span className="wg-slider-val">{fmt ? fmt(value) : value}</span>
    </label>
  );
}

// Campo numérico
export function NumIn({ label, value, onChange, min, max, step = 1, width = 90 }) {
  return (
    <label className="wg-num">
      {label && <span>{label}</span>}
      <input type="number" value={value} min={min} max={max} step={step} style={{ width }}
        onChange={(e) => { const v = e.target.value === '' ? '' : Number(e.target.value); onChange(v); }} />
    </label>
  );
}

export function Btn({ children, onClick, kind = 'ghost', disabled }) {
  return <button className={'wg-btn wg-btn-' + kind} onClick={onClick} disabled={disabled}>{children}</button>;
}

export function Row({ children, gap = 12, wrap = true, align = 'center' }) {
  return <div className="wg-row" style={{ gap, flexWrap: wrap ? 'wrap' : 'nowrap', alignItems: align }}>{children}</div>;
}

// Caixa de saída/resultado destacada
export function Out({ children, tone = 'info' }) {
  return <div className={'wg-out wg-out-' + tone}>{children}</div>;
}

// Pílula/ficha (para listas de números, divisores etc.)
export function Chip({ children, on, tone, onClick, title }) {
  return (
    <span className={'wg-chip' + (on ? ' on' : '') + (tone ? ' t-' + tone : '') + (onClick ? ' click' : '')}
      onClick={onClick} title={title}>{children}</span>
  );
}

// Plano cartesiano em SVG.
// <Plot xmin xmax ymin ymax fns={[{f: x=>x*x, color:'var(--c2)'}]} points={[{x,y,label,color}]}
//       segments={[{x1,y1,x2,y2,color,dash}]} polys={[{pts:[[x,y],...], fill, stroke}]} />
export function Plot({ xmin = -5, xmax = 5, ymin = -5, ymax = 5, width = 520, height = 360,
  fns = [], points = [], segments = [], polys = [], circles = [], grid = true, children, onClickPoint }) {
  const sx = (x) => ((x - xmin) / (xmax - xmin)) * width;
  const sy = (y) => height - ((y - ymin) / (ymax - ymin)) * height;
  const ticks = useMemo(() => {
    const span = Math.max(xmax - xmin, ymax - ymin);
    const step = span > 40 ? 10 : span > 16 ? 2 : span > 4 ? 1 : 0.5;
    const xs = [], ys = [];
    for (let x = Math.ceil(xmin / step) * step; x <= xmax; x += step) xs.push(+x.toFixed(4));
    for (let y = Math.ceil(ymin / step) * step; y <= ymax; y += step) ys.push(+y.toFixed(4));
    return { xs, ys };
  }, [xmin, xmax, ymin, ymax]);
  const paths = fns.map((fn, i) => {
    let d = '', pen = false; const N = 400;
    for (let k = 0; k <= N; k++) {
      const x = xmin + ((xmax - xmin) * k) / N; let y;
      try { y = fn.f(x); } catch { y = NaN; }
      if (!isFinite(y) || y > ymax + (ymax - ymin) * 2 || y < ymin - (ymax - ymin) * 2) { pen = false; continue; }
      d += (pen ? 'L' : 'M') + sx(x).toFixed(2) + ' ' + sy(y).toFixed(2) + ' '; pen = true;
    }
    return <path key={i} d={d} fill="none" stroke={fn.color || 'var(--accent)'} strokeWidth={fn.width || 2.5}
      strokeDasharray={fn.dash ? '6 5' : undefined} />;
  });
  return (
    <svg className="wg-plot" viewBox={`0 0 ${width} ${height}`} style={{ maxWidth: width, width: '100%' }}>
      <rect x="0" y="0" width={width} height={height} className="plot-bg" />
      {grid && ticks.xs.map((x) => <line key={'gx' + x} x1={sx(x)} x2={sx(x)} y1={0} y2={height} className="plot-grid" />)}
      {grid && ticks.ys.map((y) => <line key={'gy' + y} y1={sy(y)} y2={sy(y)} x1={0} x2={width} className="plot-grid" />)}
      {ymin <= 0 && ymax >= 0 && <line x1={0} x2={width} y1={sy(0)} y2={sy(0)} className="plot-axis" />}
      {xmin <= 0 && xmax >= 0 && <line y1={0} y2={height} x1={sx(0)} x2={sx(0)} className="plot-axis" />}
      {grid && ticks.xs.filter((x) => x !== 0).map((x) => (
        <text key={'tx' + x} x={sx(x)} y={Math.min(height - 4, Math.max(12, sy(0) + 14))} className="plot-tick" textAnchor="middle">{x}</text>))}
      {grid && ticks.ys.filter((y) => y !== 0).map((y) => (
        <text key={'ty' + y} x={Math.min(width - 4, Math.max(4, sx(0) - 6))} y={sy(y) + 4} className="plot-tick" textAnchor="end">{y}</text>))}
      {polys.map((p, i) => (
        <polygon key={'p' + i} points={p.pts.map(([x, y]) => sx(x) + ',' + sy(y)).join(' ')}
          fill={p.fill || 'color-mix(in srgb, var(--accent) 18%, transparent)'} stroke={p.stroke || 'var(--accent)'} strokeWidth={p.width || 2} />))}
      {circles.map((c, i) => (
        <ellipse key={'c' + i} cx={sx(c.x)} cy={sy(c.y)} rx={Math.abs(sx(c.r) - sx(0))} ry={Math.abs(sy(c.r) - sy(0))}
          fill={c.fill || 'none'} stroke={c.color || 'var(--accent)'} strokeWidth={2} strokeDasharray={c.dash ? '6 5' : undefined} />))}
      {paths}
      {segments.map((s, i) => (
        <line key={'s' + i} x1={sx(s.x1)} y1={sy(s.y1)} x2={sx(s.x2)} y2={sy(s.y2)} stroke={s.color || 'var(--ink-2)'}
          strokeWidth={s.width || 2} strokeDasharray={s.dash ? '5 5' : undefined} />))}
      {points.map((p, i) => (
        <g key={'pt' + i} onClick={onClickPoint ? () => onClickPoint(p, i) : undefined} style={{ cursor: onClickPoint ? 'pointer' : 'default' }}>
          <circle cx={sx(p.x)} cy={sy(p.y)} r={p.r || 5} fill={p.color || 'var(--accent)'} stroke="var(--card)" strokeWidth="2" />
          {p.label && <text x={sx(p.x) + 8} y={sy(p.y) - 8} className="plot-label">{p.label}</text>}
        </g>))}
      {children && children({ sx, sy })}
    </svg>
  );
}

export { Tex };
