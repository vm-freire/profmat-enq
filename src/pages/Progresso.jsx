import React, { useRef } from 'react';
import { DISCIPLINAS } from '../content/index.js';
import { useStore, modProgress, getMod, resetAll, exportJson, importJson, streak } from '../lib/store.js';
import { discProgress } from '../lib/store.js';
import { href } from '../lib/router.js';

export default function Progresso() {
  const st = useStore();
  const file = useRef();
  const hist = [...st.historico].reverse().slice(0, 20);
  const baixar = () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([exportJson()], { type: 'application/json' }));
    a.download = 'profmat-enq-progresso.json'; a.click();
  };
  return (
    <div className="page fade-in">
      <div className="sheet-head" style={{ paddingBottom: 12 }}><h1><span className="hl">Meu progresso</span></h1></div>
      <p className="muted">Sequência atual: <b>{streak()} dia(s)</b>. O progresso fica salvo neste navegador; use exportar/importar para levar para outro computador.</p>
      <div className="grid g2 mt">
        {DISCIPLINAS.map((d) => (
          <div key={d.id} className="card pad disc-scope" style={{ '--accent': d.cor, '--accent-2': d.cor2 }}>
            <div className="row between"><h3 style={{ margin: 0 }}>{d.nome}</h3><b>{Math.round(discProgress(d) * 100)}%</b></div>
            <div className="grid mt" style={{ gap: 8 }}>
              {d.modulos.map((m) => {
                const p = modProgress(d.id, m); const r = getMod(d.id, m.id).rodadas || [];
                const last = r[r.length - 1];
                return (
                  <a key={m.id} href={href(`modulo/${d.id}/${m.id}`)} style={{ textDecoration: 'none' }}>
                    <div className="row between small"><span>{m.titulo}</span><span className="muted">{last ? `última rodada ${last.acertos}/${last.total}` : '—'}</span></div>
                    <div className="progress" style={{ height: 6 }}><i style={{ width: p * 100 + '%' }} /></div>
                  </a>
                );
              })}
            </div>
          </div>
        ))}
      </div>
      <h2 className="mt2">Histórico recente</h2>
      <div className="card pad">
        {!hist.length && <div className="muted">Nada ainda. O histórico aparece depois da primeira rodada de questões ou simulado.</div>}
        {hist.map((h, i) => (
          <div key={i} className="row between small" style={{ padding: '6px 0', borderBottom: '1px solid var(--line)' }}>
            <span>{h.tipo === 'prova' ? 'Prova cronometrada · ' + h.titulo : h.tipo === 'simulado' ? 'Simulado' : 'Rodada'} {h.disciplina ? '· ' + (DISCIPLINAS.find((d) => d.id === h.disciplina)?.nome || '') : ''}</span>
            <span>{h.tipo === 'prova' ? (h.total !== undefined ? `${h.acertos} de ${h.total} certas · ${h.minutos} min` : h.max ? `nota ${(10 * h.nota / h.max).toFixed(1).replace('.', ',')} · ${h.minutos} min` : `${h.minutos} min`) : `${h.acertos}/${h.total}`}{h.tipo !== 'prova' && h.nota?.max ? ` · nota ${(10 * h.nota.total / h.nota.max).toFixed(1).replace('.', ',')}` : ''}</span>
            <span className="muted">{new Date(h.data).toLocaleString('pt-BR')}</span>
          </div>
        ))}
      </div>
      <div className="row mt2">
        <button className="btn" onClick={baixar}>Exportar progresso</button>
        <button className="btn" onClick={() => file.current.click()}>Importar</button>
        <input ref={file} type="file" accept=".json" hidden onChange={async (e) => { const f = e.target.files[0]; if (f) { try { importJson(await f.text()); alert('Progresso importado!'); } catch { alert('Arquivo inválido.'); } } }} />
        <span className="spacer" />
        <button className="btn" style={{ color: 'var(--bad)' }} onClick={() => confirm('Apagar todo o progresso deste navegador?') && resetAll()}>Zerar progresso</button>
      </div>
    </div>
  );
}
