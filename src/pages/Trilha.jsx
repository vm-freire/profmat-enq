import React from 'react';
import { Md } from '../components/Md.jsx';
import { byId } from '../content/index.js';
import { useStore, modProgress, zerarModulos } from '../lib/store.js';
import { qidDosModulos } from '../lib/bank.js';
import { discProgress } from '../lib/store.js';
import { href } from '../lib/router.js';

export function zerar(d, mods, nome) {
  if (!confirm(`Zerar o progresso de ${nome}? A porcentagem volta a 0% (leitura, exercícios e questões). Seus grifos, notas e o caderno de erros continuam.`)) return;
  const chaves = mods.map((m) => `${d.id}/${m.id}`);
  zerarModulos(chaves, qidDosModulos(chaves));
}

const NIVEIS = { 1: 'Fundamentos', 2: 'Construindo a base', 3: 'Técnicas centrais', 4: 'Aprofundamento', 5: 'Nível ENQ' };

export default function Trilha({ discId }) {
  useStore();
  const d = byId[discId];
  if (!d) return <div className="empty">Disciplina não encontrada.</div>;
  const groups = {};
  d.modulos.forEach((m, i) => { (groups[m.nivel] ||= []).push({ m, i }); });
  const p = discProgress(d);

  return (
    <div className="page fade-in disc-scope" style={{ '--accent': d.cor, '--accent-2': d.cor2 }}>
      <section className="sheet-head">
        <div className="eyebrow" style={{ fontFamily: 'var(--f-mono)' }}>{d.codigo}</div>
        <h1><span className="hl">{d.nome}</span></h1>
        <p>{d.descricao} Todos os módulos estão abertos: comece por onde precisar.</p>
        <div className="row">
          <div style={{ flex: '0 1 280px' }}><div className="progress"><i style={{ width: p * 100 + '%' }} /></div></div>
          <span className="small"><b>{Math.round(p * 100)}%</b> concluído</span>
          <span className="spacer" />
          <a className="btn" href={href('cola/' + d.id)}>Cola Legal da disciplina</a>
          <a className="btn" href={href('listas?d=' + d.id)}>Gerar lista</a>
          {p > 0 && <button className="btn btn-ghost" onClick={() => zerar(d, d.modulos, 'toda a trilha de ' + d.nome)}>Zerar trilha</button>}
        </div>
      </section>

      {!d.modulos.length && <div className="empty">Esta disciplina ainda não tem módulos.</div>}
      <div className="trail">
        {Object.keys(groups).sort().map((lv) => (
          <div key={lv}>
            <div className="trail-level"><span>{NIVEIS[lv]}</span><span className="tag">nível {lv}</span></div>
            {groups[lv].map(({ m, i }) => {
              const mp = modProgress(d.id, m);
              const cls = mp >= 0.95 ? 'done' : mp > 0 ? 'half' : '';
              return (
                <div key={m.id} className="node">
                  <a className={'node-orb ' + cls} style={{ '--p': mp * 100 + '%' }} href={href(`modulo/${d.id}/${m.id}`)}>
                    {cls === 'done' ? '✓' : i + 1}
                  </a>
                  <div className="card node-card">
                    <div className="row between">
                      <h3>{m.titulo}</h3>
                      {m.duracao ? <span className="tiny muted">{m.duracao} min de leitura</span> : null}
                    </div>
                    <div className="small muted"><Md inline>{m.resumo}</Md></div>
                    <div className="row mt" style={{ gap: 8 }}>
                      <a className="btn btn-sm btn-primary" href={href(`modulo/${d.id}/${m.id}`)}>{mp > 0 ? 'Continuar' : 'Começar'}</a>
                      <a className="btn btn-sm" href={href(`modulo/${d.id}/${m.id}/questoes`)}>Praticar</a>
                      <a className="btn btn-sm" href={href(`modulo/${d.id}/${m.id}/ficha`)}>Resumo pronto</a>
                      <span className="spacer" />{mp > 0 && <button className="btn btn-sm btn-ghost" onClick={() => zerar(d, [m], 'o módulo “' + m.titulo + '”')} title="Zerar o progresso deste módulo">Zerar</button>}<span className="tiny muted">{Math.round(mp * 100)}%</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
