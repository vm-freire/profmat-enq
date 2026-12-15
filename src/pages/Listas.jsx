import React, { useMemo, useState } from 'react';
import { DISCIPLINAS, byId } from '../content/index.js';
import { buildSet, CATS, TIPOS, DIFS } from '../lib/bank.js';
import { randomSeed } from '../lib/rng.js';
import { query } from '../lib/router.js';
import Question from '../components/Question.jsx';
import PrintSheet from '../components/PrintSheet.jsx';

function Toggle({ on, onClick, children, color }) {
  return <label className={'check' + (on ? ' on' : '')} style={color && on ? { '--accent': color } : null}><input type="checkbox" checked={on} onChange={onClick} />{children}</label>;
}
const toggleIn = (arr, v) => (arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

export default function Listas() {
  const q0 = query();
  useMemo(() => { try { if (q0.cron) sessionStorage.setItem('cron-tarefa', JSON.stringify({ id: q0.cron, n: +q0.n || 10 })); } catch {} }, [q0.cron]);
  const [discs, setDiscs] = useState(q0.d ? q0.d.split(',') : DISCIPLINAS.map((d) => d.id));
  const [mods, setMods] = useState(q0.m ? q0.m.split(',') : []); // vazio = todos
  const [cats, setCats] = useState(Object.keys(CATS));
  const [tipos, setTipos] = useState(Object.keys(TIPOS));
  const [difs, setDifs] = useState([1, 2, 3]);
  const [fontes, setFontes] = useState(['modulo', 'gerada', 'enq']);
  const [n, setN] = useState(+q0.n || 10);
  const [seed, setSeed] = useState(randomSeed());
  const [titulo, setTitulo] = useState(q0.t || '');
  const [lista, setLista] = useState(null);
  const [modo, setModo] = useState('online');
  const [gab, setGab] = useState(true);
  const [esp, setEsp] = useState(true);
  const [open, setOpen] = useState(null);

  const gerar = (s = seed) => {
    const qs = buildSet({ discs, mods: mods.length ? mods : null, cats, tipos, difs: difs.map(Number), n, seed: s, fontes });
    setLista({ qs, seed: s });
    setTimeout(() => document.getElementById('lista-out')?.scrollIntoView({ behavior: 'smooth' }), 50);
  };
  const autoTitle = titulo || (discs.length === 1 ? byId[discs[0]]?.nome : 'Lista mista') + (mods.length === 1 ? ' · ' + (DISCIPLINAS.flatMap((d) => d.modulos.map((m) => [`${d.id}/${m.id}`, m.titulo])).find(([k]) => k === mods[0])?.[1] || '') : '');

  return (
    <div className="page fade-in">
      <div className="no-print">
        {q0.cron && <div className="card pad mb cron-aviso"><b>Atividade do cronograma:</b> {q0.t || 'lista de exercícios'}. Os filtros já estão prontos; é só clicar em <b>Gerar lista</b>. Resolva pelo menos {q0.n || 10} questões hoje.</div>}
        <div className="sheet-head"><h1><span className="hl">Gerador de listas</span></h1>
        <p className="muted" style={{ maxWidth: 680 }}>Escolha disciplinas, tópicos e tipos de questão. As questões vêm do banco dos módulos, do banco estilo ENQ e de geradores que criam variações novas, então cada lista é diferente. O <b>código da lista</b> gera exatamente a mesma lista em qualquer computador: é só mandar para os colegas.</p></div>

        <div className="card pad grid" style={{ gap: 20 }}>
          <div>
            <div className="field">Disciplinas e tópicos</div>
            <div className="grid g2 mt" style={{ gap: 10 }}>
              {DISCIPLINAS.map((d) => {
                const dm = d.modulos.map((m) => `${d.id}/${m.id}`);
                const sel = mods.filter((k) => dm.includes(k)).length;
                return (
                  <div key={d.id} className="box" style={{ padding: 12 }}>
                    <div className="row between">
                      <Toggle on={discs.includes(d.id)} color={d.cor} onClick={() => { setDiscs(toggleIn(discs, d.id)); setMods(mods.filter((k) => !dm.includes(k))); }}><b style={{ color: d.cor, fontFamily: 'var(--f-display)' }}>{d.icone}</b> {d.nome}</Toggle>
                      <button className="btn btn-sm" onClick={() => setOpen(open === d.id ? null : d.id)} disabled={!discs.includes(d.id)}>
                        {sel ? `${sel} tópico(s)` : 'todos os tópicos'}
                      </button>
                    </div>
                    {open === d.id && discs.includes(d.id) && (
                      <div className="row mt" style={{ gap: 6 }}>
                        {d.modulos.map((m) => <Toggle key={m.id} color={d.cor} on={mods.includes(`${d.id}/${m.id}`)} onClick={() => setMods(toggleIn(mods, `${d.id}/${m.id}`))}><span className="small">{m.titulo}</span></Toggle>)}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
          <div className="grid g3" style={{ gap: 16 }}>
            <div><div className="field">Categoria</div><div className="row mt" style={{ gap: 6 }}>{Object.entries(CATS).map(([k, v]) => <Toggle key={k} on={cats.includes(k)} onClick={() => setCats(toggleIn(cats, k))}>{v}</Toggle>)}</div></div>
            <div><div className="field">Tipo</div><div className="row mt" style={{ gap: 6 }}>{Object.entries(TIPOS).map(([k, v]) => <Toggle key={k} on={tipos.includes(k)} onClick={() => setTipos(toggleIn(tipos, k))}>{v}</Toggle>)}</div></div>
            <div><div className="field">Dificuldade</div><div className="row mt" style={{ gap: 6 }}>{Object.entries(DIFS).map(([k, v]) => <Toggle key={k} on={difs.includes(+k)} onClick={() => setDifs(toggleIn(difs, +k))}>{v}</Toggle>)}</div></div>
          </div>
          <div className="row" style={{ gap: 16, alignItems: 'flex-end' }}>
            <div className="field">Fontes
              <div className="row" style={{ gap: 6 }}>
                <Toggle on={fontes.includes('modulo')} onClick={() => setFontes(toggleIn(fontes, 'modulo'))}>Banco dos módulos</Toggle>
                <Toggle on={fontes.includes('enq')} onClick={() => setFontes(toggleIn(fontes, 'enq'))}>Estilo ENQ</Toggle>
                <Toggle on={fontes.includes('gerada')} onClick={() => setFontes(toggleIn(fontes, 'gerada'))}>Geradas na hora</Toggle>
              </div>
            </div>
            <label className="field">Quantidade<input className="input" type="number" min={1} max={60} value={n} onChange={(e) => setN(Math.max(1, Math.min(60, +e.target.value || 1)))} style={{ width: 100 }} /></label>
            <label className="field">Código da lista<div className="row" style={{ gap: 6 }}><input className="input" value={seed} onChange={(e) => setSeed(e.target.value.toUpperCase())} style={{ width: 120, fontFamily: 'var(--f-mono)' }} /><button className="btn btn-sm" onClick={() => setSeed(randomSeed())} title="Sortear outro código">sortear</button></div></label>
            <label className="field" style={{ flex: 1, minWidth: 200 }}>Título (opcional)<input className="input" value={titulo} placeholder={autoTitle} onChange={(e) => setTitulo(e.target.value)} /></label>
            <button className="btn btn-primary btn-lg" onClick={() => gerar()} disabled={!discs.length || !cats.length || !tipos.length || !difs.length || !fontes.length}>Gerar lista</button>
          </div>
        </div>
      </div>

      {lista && (
        <div id="lista-out" className="mt2">
          <div className="sticky-bar no-print">
            <div className="seg">
              <button className={modo === 'online' ? 'on' : ''} onClick={() => setModo('online')}>Resolver online</button>
              <button className={modo === 'print' ? 'on' : ''} onClick={() => setModo('print')}>Folha para imprimir</button>
              <button className={modo === 'gab' ? 'on' : ''} onClick={() => setModo('gab')}>Com respostas</button>
            </div>
            <span className="small muted">{lista.qs.length} questões · código <b style={{ fontFamily: 'var(--f-mono)' }}>{lista.seed}</b></span>
            <span className="spacer" />
            {modo === 'print' && <><Toggle on={gab} onClick={() => setGab(!gab)}>Gabarito no final</Toggle><Toggle on={esp} onClick={() => setEsp(!esp)}>Espaço p/ resolver</Toggle></>}
            {modo !== 'online' && <button className="btn btn-dark" onClick={() => print()}>Imprimir ou salvar PDF</button>}
            <button className="btn btn-sm" onClick={() => { const s = randomSeed(); setSeed(s); gerar(s); }}>Outra lista</button>
          </div>
          {!lista.qs.length && <div className="empty">Nenhuma questão com esses filtros. Tente ampliar a seleção.</div>}
          {modo === 'online' && <div className="grid page-narrow">{lista.qs.map((q, i) => <Question key={q.id + lista.seed} q={q} index={i} />)}</div>}
          {modo === 'print' && <PrintSheet title={autoTitle} questions={lista.qs} gabarito={gab} espaco={esp} codigo={lista.seed} />}
          {modo === 'gab' && <PrintSheet title={autoTitle + ' — com respostas'} questions={lista.qs} espaco={false} showAnswersInline codigo={lista.seed} />}
        </div>
      )}
    </div>
  );
}
