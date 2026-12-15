import React, { useEffect, useMemo, useState } from 'react';
import { DISCIPLINAS, byId } from '../content/index.js';
import { enqQuestions } from '../lib/bank.js';
import { makeRng, randomSeed } from '../lib/rng.js';
import { href } from '../lib/router.js';
import { Md } from '../components/Md.jsx';
import PrintSheet from '../components/PrintSheet.jsx';
import { CLAUDE } from '../lib/features.js';
import { ENQ_OFICIAIS, PAGINA_OFICIAL } from '../content/enq-oficiais.js';
import { useStore, toggleEnqFeito } from '../lib/store.js';
import Prova from './Prova.jsx';

const toggleIn = (arr, v) => (arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

// Monta uma prova no estilo do ENQ para imprimir: folha de questões (sem respostas) + aba de correções.
function MontarProva() {
  const [cfg, setCfg] = useState({ discs: DISCIPLINAS.map((d) => d.id), obj: 0, disc: 8, seed: randomSeed(), titulo: '' });
  const [prova, setProva] = useState(null);
  const [aba, setAba] = useState('questoes');
  const [espaco, setEspaco] = useState(true);

  const pool = enqQuestions().filter((q) => cfg.discs.includes(q.disciplina) && q.tipo === 'aberta');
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
  const titulo = cfg.titulo.trim() || 'Treino no estilo do ENQ';

  return (
    <div>
      <div className="card pad no-print">
        <h2>Treino no estilo do ENQ</h2>
        <p className="muted small">Depois de fazer as provas oficiais, use este treino: questões <b>inéditas</b>, só discursivas, no formato do ENQ atual (8 questões). A folha sai <b>sem respostas</b> e as correções ficam numa aba separada, para abrir só depois de resolver{CLAUDE ? ' (ou mandar a foto da sua resolução para o Euclides corrigir)' : ''}.</p>
        <div className="row mt" style={{ gap: 8 }}>
          {DISCIPLINAS.map((d) => (
            <label key={d.id} className={'check' + (cfg.discs.includes(d.id) ? ' on' : '')}>
              <input type="checkbox" checked={cfg.discs.includes(d.id)} onChange={() => setCfg({ ...cfg, discs: toggleIn(cfg.discs, d.id) })} /><b style={{ color: d.cor, fontFamily: 'var(--f-display)' }}>{d.icone}</b> {d.nome}
            </label>
          ))}
        </div>
        <div className="row mt" style={{ gap: 16, alignItems: 'flex-end' }}>
          <label className="field">Discursivas<input className="input" type="number" min={0} max={nDiscPool} value={cfg.disc} onChange={(e) => setCfg({ ...cfg, disc: Math.max(0, +e.target.value) })} style={{ width: 100 }} /></label>
          <label className="field" style={{ flex: 1, minWidth: 200 }}>Título da folha<input className="input" value={cfg.titulo} placeholder="Treino no estilo do ENQ" onChange={(e) => setCfg({ ...cfg, titulo: e.target.value })} /></label>
          <label className="field">Código<div className="row" style={{ gap: 6 }}><input className="input" value={cfg.seed} onChange={(e) => setCfg({ ...cfg, seed: e.target.value.toUpperCase() })} style={{ width: 110, fontFamily: 'var(--f-mono)' }} /><button className="btn btn-sm" onClick={() => setCfg({ ...cfg, seed: randomSeed() })}>sortear</button></div></label>
          <button className="btn btn-primary btn-lg" disabled={!cfg.discs.length || (!cfg.obj && !cfg.disc)} onClick={() => gerar()}>Gerar prova</button>
        </div>
        <div className="tiny muted mt">Disponível no banco com essa seleção: {nDiscPool} questões discursivas. O mesmo código gera a mesma prova, então dá para a turma toda imprimir igual.</div>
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
            ? <PrintSheet eyebrow="PROFMAT · treino estilo ENQ" title={titulo} subtitle={`${prova.nDis} questões discursivas · ${nomes}`} questions={prova.questoes} gabarito={false} espaco={espaco} codigo={prova.seed} />
            : <PrintSheet eyebrow="PROFMAT · treino estilo ENQ · correções" title={'Correções · ' + titulo} subtitle="Resoluções comentadas e critérios de correção." questions={prova.questoes} gabarito={false} espaco={false} showAnswersInline codigo={prova.seed} semCabecalhoAluno />}
        </div>
      )}
    </div>
  );
}

function Oficiais() {
  const st = useStore();
  const feitos = st.enqFeitos || {};
  const n = Object.keys(feitos).length;
  const anos = [...new Set(ENQ_OFICIAIS.map((p) => p.ed.slice(0, 4)))];
  return (
    <div>
      <div className="card pad">
        <h2 style={{ marginTop: 0 }}>Provas oficiais do ENQ</h2>
        <p className="small" style={{ marginBottom: 6 }}>Todas as edições publicadas pela SBM, de 2012 até a mais recente. Cada PDF oficial traz <b>as questões da prova seguidas da solução e da pauta de correção</b> (como os pontos são distribuídos), do jeito que a banca corrige.</p>
        <p className="small muted" style={{ margin: 0 }}>Como estudar: abra a prova, resolva cada questão no papel sem olhar a solução logo abaixo e só depois confira com a pauta. Marque as edições que você já fez; isso fica salvo na sua conta. As provas recentes são só discursivas; as mais antigas também tinham questões objetivas.</p>
        <div className="row mt small"><b>{n} de {ENQ_OFICIAIS.length} edições feitas</b><span className="spacer" /><a href={PAGINA_OFICIAL} target="_blank" rel="noopener noreferrer">Página oficial do ENQ na SBM ↗</a></div>
      </div>
      {anos.map((ano) => (
        <div key={ano} className="mt">
          <div className="eyebrow mb">{ano}</div>
          <div className="enq-ofi">
            {ENQ_OFICIAIS.filter((p) => p.ed.startsWith(ano)).map((p) => (
              <div key={p.ed} className={'card enq-ed' + (feitos[p.ed] ? ' feito' : '')}>
                <div className="row between" style={{ alignItems: 'center' }}>
                  <h3 style={{ margin: 0 }}>ENQ {p.ed}</h3>
                  <label className="check small"><input type="checkbox" checked={!!feitos[p.ed]} onChange={() => toggleEnqFeito(p.ed)} /> já fiz</label>
                </div>
                <div className="row mt" style={{ gap: 8 }}>
                  {p.prova && <a className="btn btn-sm" href={p.prova} target="_blank" rel="noopener noreferrer">Só a prova (PDF)</a>}
                  <a className="btn btn-sm btn-primary" href={p.correcao} target="_blank" rel="noopener noreferrer">{p.prova ? 'Correções oficiais (PDF)' : 'Prova e correções oficiais (PDF)'}</a>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
      <p className="tiny muted mt2">As provas, soluções e pautas pertencem à SBM/PROFMAT e abrem direto no site oficial. Este caderno só organiza os links.</p>
    </div>
  );
}

export default function Enq({ tab = 'oficiais' }) {
  const treino = tab === 'treino' || tab === 'simulado';
  const prova = tab === 'prova';
  return (
    <div className="page fade-in">
      <div className="no-print">
        <div className="sheet-head"><h1><span className="hl">ENQs anteriores</span></h1>
        <p>As provas oficiais de todas as edições do ENQ, com as correções da banca, para abrir e imprimir.</p></div>
        <div className="seg mb">
          <a href={href('enq')}><button className={!treino && !prova ? 'on' : ''}>Provas oficiais</button></a>
          <a href={href('enq/prova')}><button className={prova ? 'on' : ''}>Prova cronometrada</button></a>
          <a href={href('enq/treino')}><button className={treino ? 'on' : ''}>Treino para imprimir</button></a>
        </div>
      </div>
      {prova ? <Prova /> : treino ? <MontarProva /> : <Oficiais />}
    </div>
  );
}
