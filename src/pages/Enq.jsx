import React, { useEffect, useMemo, useState } from 'react';
import { DISCIPLINAS, byId } from '../content/index.js';
import { enqQuestions, staticQuestions, DIFS, TIPOS } from '../lib/bank.js';
import { makeRng, randomSeed } from '../lib/rng.js';
import { href } from '../lib/router.js';
import { Md } from '../components/Md.jsx';
import Question from '../components/Question.jsx';
import PrintSheet from '../components/PrintSheet.jsx';
import { CLAUDE } from '../lib/features.js';

const toggleIn = (arr, v) => (arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

// Monta uma prova no estilo do ENQ para imprimir: folha de questões (sem respostas) + aba de correções.
function MontarProva() {
  const [cfg, setCfg] = useState({ discs: DISCIPLINAS.map((d) => d.id), obj: 10, disc: 4, seed: randomSeed(), titulo: '' });
  const [prova, setProva] = useState(null);
  const [aba, setAba] = useState('questoes');
  const [espaco, setEspaco] = useState(true);

  const pool = enqQuestions().filter((q) => cfg.discs.includes(q.disciplina));
  const nObjPool = pool.filter((q) => q.tipo !== 'aberta').length, nDiscPool = pool.filter((q) => q.tipo === 'aberta').length;

  const gerar = (seed = cfg.seed) => {
    const rng = makeRng('sim|' + seed);
    // sorteio equilibrado entre as disciplinas escolhidas
    const pick = (list, k) => {
      const byD = {}; rng.shuffle(list).forEach((q) => (byD[q.disciplina] ||= []).push(q));
      const out = []; const ds = rng.shuffle(Object.keys(byD));
      while (out.length < k && ds.some((d) => byD[d].length)) for (const d of ds) { if (out.length < k && byD[d].length) out.push(byD[d].shift()); }
      return out;
    };
    const obj = pick(pool.filter((q) => q.tipo !== 'aberta'), cfg.obj);
    const dis = pick(pool.filter((q) => q.tipo === 'aberta'), cfg.disc);
    setProva({ questoes: [...obj, ...dis], seed, nObj: obj.length, nDis: dis.length });
    setAba('questoes');
  };
  const novaProva = () => { const s = randomSeed(); setCfg({ ...cfg, seed: s }); gerar(s); };

  const nomes = cfg.discs.length === DISCIPLINAS.length ? 'todas as disciplinas' : cfg.discs.map((id) => byId[id].nome).join(', ');
  const titulo = cfg.titulo.trim() || 'Prova no estilo do ENQ';

  return (
    <div>
      <div className="card pad no-print">
        <h2>Montar prova para imprimir</h2>
        <p className="muted small">Escolha uma disciplina para treinar focado ou várias para misturar. As questões são sorteadas do banco e a folha sai <b>sem respostas</b>. As correções ficam numa aba separada, para você abrir só depois de resolver{CLAUDE ? ' (ou mandar a foto da sua resolução para o Claude corrigir)' : ''}.</p>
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
          <label className="field" style={{ flex: 1, minWidth: 200 }}>Título da folha<input className="input" value={cfg.titulo} placeholder="Prova no estilo do ENQ" onChange={(e) => setCfg({ ...cfg, titulo: e.target.value })} /></label>
          <label className="field">Código<div className="row" style={{ gap: 6 }}><input className="input" value={cfg.seed} onChange={(e) => setCfg({ ...cfg, seed: e.target.value.toUpperCase() })} style={{ width: 110, fontFamily: 'var(--f-mono)' }} /><button className="btn btn-sm" onClick={() => setCfg({ ...cfg, seed: randomSeed() })}>sortear</button></div></label>
          <button className="btn btn-primary btn-lg" disabled={!cfg.discs.length || (!cfg.obj && !cfg.disc)} onClick={() => gerar()}>Gerar prova</button>
        </div>
        <div className="tiny muted mt">Disponível no banco com essa seleção: {nObjPool} objetivas e {nDiscPool} discursivas. O mesmo código gera a mesma prova, então dá para a turma toda imprimir igual.</div>
      </div>

      {prova && (
        <div className="mt">
          <div className="row no-print mb" style={{ gap: 10 }}>
            <div className="seg">
              <button className={aba === 'questoes' ? 'on' : ''} onClick={() => setAba('questoes')}>Questões</button>
              <button className={aba === 'correcoes' ? 'on' : ''} onClick={() => setAba('correcoes')}>Correções</button>
            </div>
            {aba === 'questoes' && <label className="check small"><input type="checkbox" checked={espaco} onChange={(e) => setEspaco(e.target.checked)} /> espaço para resolver</label>}
            <span className="spacer" />
            <button className="btn btn-sm" onClick={novaProva}>Sortear outra prova</button>
            <button className="btn btn-primary" onClick={() => window.print()}>{aba === 'questoes' ? 'Imprimir questões' : 'Imprimir correções'}</button>
          </div>
          {aba === 'questoes'
            ? <PrintSheet eyebrow="PROFMAT · ENQ · prova" title={titulo} subtitle={`${prova.nObj} objetivas e ${prova.nDis} discursivas · ${nomes}`} questions={prova.questoes} gabarito={false} espaco={espaco} codigo={prova.seed} />
            : <PrintSheet eyebrow="PROFMAT · ENQ · correções" title={'Correções · ' + titulo} subtitle="Gabarito das objetivas, resoluções comentadas e critérios de correção das discursivas." questions={prova.questoes} gabarito={false} espaco={false} showAnswersInline codigo={prova.seed} semCabecalhoAluno />}
        </div>
      )}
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
        <p>Provas para imprimir e banco com questões <b>inéditas no estilo do ENQ</b> (mesmo formato, temas e nível), organizadas por disciplina e tópico. Para resolver online, use o Gerador de listas.</p></div>
        <div className="seg mb">
          <a href={href('enq/simulado')}><button className={tab !== 'banco' ? 'on' : ''}>Prova para imprimir</button></a>
          <a href={href('enq/banco')}><button className={tab === 'banco' ? 'on' : ''}>Banco de questões</button></a>
        </div>
      </div>
      {tab === 'banco' ? <Banco /> : <MontarProva />}
    </div>
  );
}
