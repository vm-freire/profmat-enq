import React, { useEffect, useMemo, useState } from 'react';
import { DISCIPLINAS, byId } from '../content/index.js';
import { enqQuestions, staticQuestions, LETRAS, CATS, DIFS, TIPOS } from '../lib/bank.js';
import { makeRng, randomSeed } from '../lib/rng.js';
import { href } from '../lib/router.js';
import { addHistory, markSeen } from '../lib/store.js';
import { Md } from '../components/Md.jsx';
import Question, { QTags, Solution } from '../components/Question.jsx';
import PrintSheet from '../components/PrintSheet.jsx';
import { CLAUDE } from '../lib/features.js';

const fmt = (x) => String(Math.round(x * 100) / 100).replace('.', ',');
const toggleIn = (arr, v) => (arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

function Timer({ start, limit }) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, []);
  const el = Math.floor((now - start) / 1000);
  const left = limit ? limit * 60 - el : null;
  const s = Math.abs(left ?? el);
  const txt = `${String(Math.floor(s / 3600)).padStart(1, '0')}:${String(Math.floor((s % 3600) / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  return <span className="timer" style={{ color: left !== null && left < 300 ? 'var(--bad)' : undefined }}>{left !== null && left < 0 ? '+' : ''}{txt}</span>;
}

function Simulado() {
  const [cfg, setCfg] = useState({ discs: DISCIPLINAS.map((d) => d.id), obj: 10, disc: 4, tempo: 120, seed: randomSeed() });
  const [prova, setProva] = useState(null);
  const [resp, setResp] = useState({});
  const [entregue, setEntregue] = useState(false);
  const [notasDisc, setNotasDisc] = useState({});
  const [abertas, setAbertas] = useState({});

  const pool = enqQuestions().filter((q) => cfg.discs.includes(q.disciplina));
  const nObjPool = pool.filter((q) => q.tipo !== 'aberta').length, nDiscPool = pool.filter((q) => q.tipo === 'aberta').length;

  const iniciar = () => {
    const rng = makeRng('sim|' + cfg.seed);
    // distribui equilibrando disciplinas
    const pick = (list, k) => {
      const byD = {}; rng.shuffle(list).forEach((q) => (byD[q.disciplina] ||= []).push(q));
      const out = []; const ds = rng.shuffle(Object.keys(byD));
      while (out.length < k && ds.some((d) => byD[d].length)) for (const d of ds) { if (out.length < k && byD[d].length) out.push(byD[d].shift()); }
      return out;
    };
    const obj = pick(pool.filter((q) => q.tipo !== 'aberta'), cfg.obj);
    const dis = pick(pool.filter((q) => q.tipo === 'aberta'), cfg.disc);
    setProva({ obj, dis, start: Date.now() }); setResp({}); setEntregue(false); setNotasDisc({}); setAbertas({});
    scrollTo(0, 0);
  };
  const entregar = () => {
    if (!confirm('Entregar o simulado? As objetivas serão corrigidas na hora.')) return;
    setEntregue(true);
    prova.obj.forEach((q) => markSeen(q.id, resp[q.id] === q.correta));
    scrollTo(0, 0);
  };
  useEffect(() => {
    if (!entregue || !prova) return;
    const dis = prova.dis.every((q) => notasDisc[q.id] !== undefined);
    if (dis) {
      const a = prova.obj.filter((q) => resp[q.id] === q.correta).length;
      addHistory({ tipo: 'simulado', acertos: a, total: prova.obj.length, nota: nota() });
    }
  }, [entregue, notasDisc]);

  function nota() {
    if (!prova) return 0;
    const ptsObj = prova.obj.reduce((s, q) => s + (resp[q.id] === q.correta ? q.valor || 1 : 0), 0);
    const maxObj = prova.obj.reduce((s, q) => s + (q.valor || 1), 0);
    const ptsDis = prova.dis.reduce((s, q) => s + (notasDisc[q.id] || 0), 0);
    const maxDis = prova.dis.reduce((s, q) => s + (q.valor || 1), 0);
    return { ptsObj, maxObj, ptsDis, maxDis, total: ptsObj + ptsDis, max: maxObj + maxDis };
  }

  if (!prova) return (
    <div className="card pad">
      <h2>Montar simulado</h2>
      <p className="muted small">Questões inéditas no estilo do ENQ. Escolha uma disciplina para treinar focado ou várias para misturar (sorteio aleatório e equilibrado). As objetivas são corrigidas na entrega. As discursivas você resolve no papel e depois compara com a resolução e os critérios{CLAUDE ? ', ou manda a foto para o Claude corrigir' : ''}.</p>
      <div className="row mt" style={{ gap: 8 }}>
        {DISCIPLINAS.map((d) => (
          <label key={d.id} className={'check' + (cfg.discs.includes(d.id) ? ' on' : '')}>
            <input type="checkbox" checked={cfg.discs.includes(d.id)} onChange={() => setCfg({ ...cfg, discs: toggleIn(cfg.discs, d.id) })} /><b style={{ color: d.cor, fontFamily: 'var(--f-display)' }}>{d.icone}</b> {d.nome}
          </label>
        ))}
      </div>
      <div className="row mt" style={{ gap: 16, alignItems: 'flex-end' }}>
        <label className="field">Objetivas<input className="input" type="number" min={0} max={nObjPool} value={cfg.obj} onChange={(e) => setCfg({ ...cfg, obj: Math.max(0, +e.target.value) })} style={{ width: 100 }} /></label>
        <label className="field">Discursivas<input className="input" type="number" min={0} max={nDiscPool} value={cfg.disc} onChange={(e) => setCfg({ ...cfg, disc: Math.max(0, +e.target.value) })} style={{ width: 100 }} /></label>
        <label className="field">Tempo (min, 0 = livre)<input className="input" type="number" min={0} value={cfg.tempo} onChange={(e) => setCfg({ ...cfg, tempo: Math.max(0, +e.target.value) })} style={{ width: 140 }} /></label>
        <label className="field">Código<div className="row" style={{ gap: 6 }}><input className="input" value={cfg.seed} onChange={(e) => setCfg({ ...cfg, seed: e.target.value.toUpperCase() })} style={{ width: 110, fontFamily: 'var(--f-mono)' }} /><button className="btn btn-sm" onClick={() => setCfg({ ...cfg, seed: randomSeed() })}>sortear</button></div></label>
        <button className="btn btn-primary btn-lg" disabled={!cfg.discs.length || (!cfg.obj && !cfg.disc)} onClick={iniciar}>Começar simulado</button>
      </div>
      <div className="tiny muted mt">Disponível no banco com essa seleção: {nObjPool} objetivas e {nDiscPool} discursivas.</div>
    </div>
  );

  const n = entregue ? nota() : null;
  return (
    <div>
      <div className="sticky-bar">
        <b>Simulado {cfg.seed}</b>
        {!entregue && <Timer start={prova.start} limit={cfg.tempo || null} />}
        <span className="small muted">{Object.keys(resp).length}/{prova.obj.length} objetivas marcadas</span>
        <span className="spacer" />
        {!entregue ? <button className="btn btn-primary" onClick={entregar}>Entregar</button>
          : <button className="btn" onClick={() => setProva(null)}>Novo simulado</button>}
        {!entregue && <button className="btn btn-sm" onClick={() => print()}>Imprimir</button>}
      </div>

      {entregue && (
        <div className="card pad mb fade-in row" style={{ gap: 24 }}>
          <div className="grade">{fmt((10 * n.total) / Math.max(n.max, 1e-9))}</div>
          <div style={{ flex: 1, minWidth: 240 }}>
            <h2 style={{ margin: 0 }}>Resultado (nota de 0 a 10)</h2>
            <div className="muted">Objetivas: <b>{fmt(n.ptsObj)}</b> / {fmt(n.maxObj)} · Discursivas: <b>{fmt(n.ptsDis)}</b> / {fmt(n.maxDis)} {prova.dis.some((q) => notasDisc[q.id] === undefined) && <span className="tag tag-warn">autoavalie as discursivas abaixo</span>}</div>
            <div className="row mt small" style={{ gap: 8 }}>
              {DISCIPLINAS.filter((d) => prova.obj.some((q) => q.disciplina === d.id)).map((d) => {
                const qs = prova.obj.filter((q) => q.disciplina === d.id); const a = qs.filter((q) => resp[q.id] === q.correta).length;
                return <span key={d.id} className="tag" style={{ borderColor: d.cor, color: d.cor }}>{d.nome}: {a}/{qs.length}</span>;
              })}
            </div>
          </div>
        </div>
      )}

      {prova.obj.length > 0 && <h2>Questões objetivas</h2>}
      <div className="grid">
        {prova.obj.map((q, i) => {
          const sel = resp[q.id];
          return (
            <div key={q.id} className="card q">
              <div className="q-head"><span className="q-num">{i + 1}.</span><QTags q={{ ...q, origem: null }} />
                {entregue && <span className={'tag ' + (sel === q.correta ? 'tag-ok' : 'tag-bad')}>{sel === q.correta ? 'acertou' : sel === undefined ? 'em branco' : 'errou'}</span>}</div>
              <Md>{q.enunciado}</Md>
              {q.figura && <div className="q-fig" dangerouslySetInnerHTML={{ __html: q.figura }} />}
              <div className="opts">
                {q.opcoes.map((o, k) => {
                  let cls = 'opt';
                  if (entregue) { if (k === q.correta) cls += ' right'; else if (k === sel) cls += ' wrong'; }
                  else if (k === sel) cls += ' sel';
                  return <button key={k} className={cls} disabled={entregue} onClick={() => setResp({ ...resp, [q.id]: k })}><span className="letter">{LETRAS[k]}</span><Md inline>{o}</Md></button>;
                })}
              </div>
              {entregue && <details className="mt"><summary className="reveal-btn">Ver resolução comentada</summary><Solution q={q} /></details>}
            </div>
          );
        })}
      </div>

      {prova.dis.length > 0 && <h2 className="mt2">Questões discursivas</h2>}
      <div className="grid">
        {prova.dis.map((q, i) => {
          const steps = []; for (let p = 0; p <= (q.valor || 1) + 1e-9; p += 0.25) steps.push(Math.round(p * 100) / 100);
          return (
            <div key={q.id} className="card q">
              <div className="q-head"><span className="q-num">{prova.obj.length + i + 1}.</span><QTags q={{ ...q, origem: null }} /></div>
              <Md>{q.enunciado}</Md>
              {q.figura && <div className="q-fig" dangerouslySetInnerHTML={{ __html: q.figura }} />}
              {q.itens && <div className="itens">{q.itens.map((it, k) => <div key={k} className="item"><Md>{it.enunciado}</Md><span className="tiny muted">({fmt(it.valor)} pt)</span></div>)}</div>}
              {!entregue && <div className="small muted mt">Resolva no papel. Depois de entregar você confere a resolução e os critérios.</div>}
              {entregue && (
                <div className="mt">
                  <div className="row">
                    <button className="btn btn-soft btn-sm" onClick={() => setAbertas({ ...abertas, [q.id]: !abertas[q.id] })}>{abertas[q.id] ? 'Ocultar' : 'Ver'} resolução e critérios</button>
                    {CLAUDE && <CLAUDE.CorrigirButton questao={q} />}
                  </div>
                  {abertas[q.id] && <Solution q={q} />}
                  <div className="small mt" style={{ fontWeight: 800 }}>Sua nota nesta questão (de {fmt(q.valor || 1)}):</div>
                  <div className="scorebar mt">{steps.map((p) => <button key={p} className={'btn btn-sm ' + (notasDisc[q.id] === p ? 'btn-primary' : '')} onClick={() => setNotasDisc({ ...notasDisc, [q.id]: p })}>{fmt(p)}</button>)}</div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Banco() {
  const all = staticQuestions();
  const [f, setF] = useState({ disc: 'todas', mod: 'todos', tipo: 'todos', dif: 'todas', origem: 'enq', busca: '' });
  const [resp, setResp] = useState(false);
  const [print, setPrint] = useState(false);
  const d = f.disc !== 'todas' ? byId[f.disc] : null;
  const list = useMemo(() => all.filter((q) =>
    (f.origem === 'todas' || q.origem === f.origem) && (f.disc === 'todas' || q.disciplina === f.disc) && (f.mod === 'todos' || q.modulo === f.mod)
    && (f.tipo === 'todos' || q.tipo === f.tipo) && (f.dif === 'todas' || q.dificuldade === +f.dif)
    && (!f.busca || (q.enunciado + ' ' + (q.moduloTitulo || '')).toLowerCase().includes(f.busca.toLowerCase()))), [f]);
  const [lim, setLim] = useState(30);
  useEffect(() => setLim(30), [f]);
  return (
    <div>
      <div className="card pad no-print">
        <div className="row" style={{ gap: 12, alignItems: 'flex-end' }}>
          <label className="field">Origem<select className="input" value={f.origem} onChange={(e) => setF({ ...f, origem: e.target.value })}>
            <option value="enq">Estilo ENQ</option><option value="modulo">Banco dos módulos</option><option value="todas">Todas</option></select></label>
          <label className="field">Disciplina<select className="input" value={f.disc} onChange={(e) => setF({ ...f, disc: e.target.value, mod: 'todos' })}>
            <option value="todas">Todas</option>{DISCIPLINAS.map((x) => <option key={x.id} value={x.id}>{x.nome}</option>)}</select></label>
          <label className="field">Tópico<select className="input" value={f.mod} disabled={!d} onChange={(e) => setF({ ...f, mod: e.target.value })}>
            <option value="todos">Todos</option>{d && d.modulos.map((m) => <option key={m.id} value={m.id}>{m.titulo}</option>)}</select></label>
          <label className="field">Tipo<select className="input" value={f.tipo} onChange={(e) => setF({ ...f, tipo: e.target.value })}>
            <option value="todos">Todos</option>{Object.entries(TIPOS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></label>
          <label className="field">Dificuldade<select className="input" value={f.dif} onChange={(e) => setF({ ...f, dif: e.target.value })}>
            <option value="todas">Todas</option>{Object.entries(DIFS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></label>
          <label className="field" style={{ flex: 1, minWidth: 180 }}>Buscar<input className="input" value={f.busca} placeholder="ex.: congruência, Pitágoras…" onChange={(e) => setF({ ...f, busca: e.target.value })} /></label>
        </div>
        <div className="row mt">
          <b>{list.length} questões</b>
          <span className="spacer" />
          <div className="seg">
            <button className={!resp ? 'on' : ''} onClick={() => setResp(false)}>Sem respostas</button>
            <button className={resp ? 'on' : ''} onClick={() => setResp(true)}>Com respostas</button>
          </div>
          <button className={'btn ' + (print ? 'btn-dark' : '')} onClick={() => setPrint(!print)}>{print ? 'Fechar folha' : 'Versão para imprimir'}</button>
          {print && <button className="btn btn-primary" onClick={() => window.print()}>Imprimir ou salvar PDF</button>}
        </div>
      </div>
      <div className="mt">
        {print ? <PrintSheet title={'Banco de questões' + (d ? ' · ' + d.nome : '')} questions={list} showAnswersInline={resp} gabarito={false} espaco={!resp} />
          : <div className="grid">
            {list.slice(0, lim).map((q, i) => <Question key={q.id + resp} q={q} index={i} mode={resp ? 'review' : 'online'} />)}
            {list.length > lim && <button className="btn" onClick={() => setLim(lim + 30)}>Mostrar mais ({list.length - lim} restantes)</button>}
            {!list.length && <div className="empty">Nenhuma questão com esses filtros.</div>}
          </div>}
      </div>
    </div>
  );
}

export default function Enq({ tab = 'simulado' }) {
  return (
    <div className="page fade-in">
      <div className="no-print">
        <div className="sheet-head"><h1><span className="hl">ENQs anteriores</span></h1>
        <p>Simulados e banco com questões <b>inéditas no estilo do ENQ</b> (mesmo formato, temas e nível), organizadas por disciplina e tópico.</p></div>
        <div className="seg mb">
          <a href={href('enq/simulado')}><button className={tab === 'simulado' ? 'on' : ''}>Simulados</button></a>
          <a href={href('enq/banco')}><button className={tab === 'banco' ? 'on' : ''}>Banco de questões</button></a>
        </div>
      </div>
      {tab === 'banco' ? <Banco /> : <Simulado />}
    </div>
  );
}
