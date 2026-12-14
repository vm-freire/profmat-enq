import React, { useState } from 'react';
import { DISCIPLINAS, byId } from '../content/index.js';
import Ficha from '../components/Ficha.jsx';
import { href } from '../lib/router.js';

export default function Cola({ discId }) {
  const sel = discId && byId[discId] ? [byId[discId]] : DISCIPLINAS;
  const [compact, setCompact] = useState(true);
  const [only, setOnly] = useState('tudo'); // tudo | definicoes | resultados
  const KEEP = { tudo: ['definicoes', 'resultados', 'dicas', 'erros'], definicoes: ['definicoes'], resultados: ['resultados'], macetes: ['dicas', 'erros'] };
  const filtered = (m) => {
    if (!m.ficha) return m;
    const f = {};
    for (const k of ['definicoes', 'resultados', 'dicas', 'erros']) f[k] = KEEP[only].includes(k) ? m.ficha[k] || [] : [];
    return { ...m, ficha: f };
  };

  return (
    <div className="page fade-in">
      <div className="no-print">
        <div className="sheet-head"><h1><span className="hl">Cola Legal</span></h1>
        <p>Tudo o que vale a pena ter na ponta da língua para o ENQ: definições, teoremas, proposições, propriedades, fórmulas, macetes e pegadinhas, módulo a módulo. Imprima ou salve em PDF e leve para a revisão.</p></div>
        <div className="sticky-bar">
          <div className="seg">
            <a href={href('cola')}><button className={!discId ? 'on' : ''}>Todas</button></a>
            {DISCIPLINAS.map((d) => <a key={d.id} href={href('cola/' + d.id)}><button className={discId === d.id ? 'on' : ''}>{d.nome}</button></a>)}
          </div>
          <span className="spacer" />
          <select className="input" style={{ padding: '6px 10px' }} value={only} onChange={(e) => setOnly(e.target.value)}>
            <option value="tudo">Tudo</option><option value="definicoes">Só definições</option><option value="resultados">Só resultados</option><option value="macetes">Só macetes e pegadinhas</option>
          </select>
          <label className={'check' + (compact ? ' on' : '')}><input type="checkbox" checked={compact} onChange={() => setCompact(!compact)} />2 colunas</label>
          <button className="btn btn-dark" onClick={() => print()}>Imprimir ou salvar PDF</button>
        </div>
      </div>

      <div className="print-only cola-cover">
        <div className="eyebrow" style={{ color: '#c62828' }}>PROFMAT · Exame Nacional de Qualificação</div>
        <h1>Cola Legal</h1>
        <p>{sel.map((d) => d.nome).join(' · ')}</p>
        <ol style={{ textAlign: 'left', maxWidth: 520, margin: '24px auto' }}>
          {sel.map((d) => <li key={d.id}><b>{d.nome}</b> ({d.codigo}): {d.modulos.map((m) => m.titulo).join('; ')}</li>)}
        </ol>
      </div>

      {sel.map((d, di) => (
        <section key={d.id} className={'disc-scope ' + (di > 0 ? 'page-break' : '')} style={{ '--accent': d.cor, '--accent-2': d.cor2 }}>
          <div className="row mt2 mb" style={{ alignItems: 'baseline' }}>
            <span style={{ fontFamily: 'var(--f-display)', fontSize: '2.4rem', color: d.cor, fontWeight: 800 }}>{d.icone}</span>
            <h2 style={{ margin: 0 }}><span className="hl">{d.nome}</span></h2><span className="tiny muted" style={{ fontFamily: 'var(--f-mono)' }}>{d.codigo}</span>
          </div>
          {!d.modulos.length && <div className="empty">Esta disciplina ainda não tem módulos.</div>}
          <div className="grid" style={{ gap: 16 }}>
            {d.modulos.map((m, i) => <Ficha key={m.id} mod={filtered(m)} disc={d} numero={i + 1} compact={compact} />)}
          </div>
        </section>
      ))}
    </div>
  );
}
