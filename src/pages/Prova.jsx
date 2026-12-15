// Prova cronometrada: uma prova oficial (PDF da SBM) ou inédita (8 discursivas do banco) com o tempo correndo,
// terminando na correção. O relógio continua contando mesmo se você sair da página (fica salvo no navegador).
import React, { useEffect, useMemo, useState } from 'react';
import { DISCIPLINAS } from '../content/index.js';
import { enqQuestions, questaoPorId } from '../lib/bank.js';
import { makeRng, randomSeed } from '../lib/rng.js';
import { query } from '../lib/router.js';
import { auth } from '../lib/firebase.js';
import { useStore, addHistory, toggleEnqFeito, getState, registrarOficial } from '../lib/store.js';
import { ENQ_OFICIAIS } from '../content/enq-oficiais.js';
import PrintSheet from '../components/PrintSheet.jsx';
import Question from '../components/Question.jsx';
import { CLAUDE } from '../lib/features.js';

const fmt = (x) => String(Math.round(x * 100) / 100).replace('.', ',');
const chave = () => 'pm-prova:' + (auth.currentUser?.uid || 'anon');
const ler = () => { try { return JSON.parse(localStorage.getItem(chave()) || 'null'); } catch { return null; } };
const gravar = (p) => { try { p ? localStorage.setItem(chave(), JSON.stringify(p)) : localStorage.removeItem(chave()); } catch {} };
const hms = (ms) => {
  const s = Math.max(0, Math.round(Math.abs(ms) / 1000));
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60;
  return `${h}:${String(m).padStart(2, '0')}:${String(x).padStart(2, '0')}`;
};
const usado = (p, agora = Date.now()) => (p.pausadoEm || p.fimEm || agora) - p.inicio - (p.pausaTotal || 0);

// 8 discursivas equilibradas entre as disciplinas
export function sortearInedita(seed, discs = DISCIPLINAS.map((d) => d.id), n = 8) {
  const rng = makeRng('prova|' + seed);
  const pool = enqQuestions().filter((q) => q.tipo === 'aberta' && discs.includes(q.disciplina));
  const byD = {}; rng.shuffle(pool).forEach((q) => (byD[q.disciplina] ||= []).push(q));
  const out = []; const ds = rng.shuffle(Object.keys(byD));
  while (out.length < n && ds.some((d) => byD[d].length)) for (const d of ds) if (out.length < n && byD[d].length) out.push(byD[d].shift());
  return out;
}

function Relogio({ p, set }) {
  const [agora, setAgora] = useState(Date.now());
  useEffect(() => { const t = setInterval(() => setAgora(Date.now()), 1000); return () => clearInterval(t); }, []);
  const resta = p.duracao - usado(p, agora);
  useEffect(() => {
    const antes = document.title;
    document.title = (resta < 0 ? '+' : '') + hms(resta) + ' · Prova';
    return () => { document.title = antes; };
  });
  const cls = resta < 0 ? 'esgotado' : resta < 5 * 60e3 ? 'fim' : resta < 30 * 60e3 ? 'quase' : '';
  const pausar = () => set({ ...p, pausadoEm: Date.now() });
  const continuar = () => set({ ...p, pausaTotal: (p.pausaTotal || 0) + (Date.now() - p.pausadoEm), pausadoEm: null });
  const entregar = () => { if (confirm('Entregar a prova e ir para a correção?')) set({ ...(p.pausadoEm ? { ...p, pausaTotal: (p.pausaTotal || 0) + (Date.now() - p.pausadoEm), pausadoEm: null } : p), fimEm: Date.now(), fase: 'correcao' }); };
  return (
    <div className={'prova-relogio no-print ' + cls}>
      <div>
        <div className="tiny">{resta < 0 ? 'tempo esgotado · passou' : p.pausadoEm ? 'pausado' : 'tempo restante'}</div>
        <div className="prova-tempo">{resta < 0 ? '+' : ''}{hms(resta)}</div>
      </div>
      <div className="prova-barra"><i style={{ width: Math.min(100, (100 * usado(p, agora)) / p.duracao) + '%' }} /></div>
      <div className="row" style={{ gap: 8 }}>
        {p.pausadoEm ? <button className="btn btn-sm" onClick={continuar}>Continuar</button> : <button className="btn btn-sm" onClick={pausar}>Pausar</button>}
        <button className="btn btn-sm btn-primary" onClick={entregar}>Entregar prova</button>
      </div>
    </div>
  );
}

function Config({ set }) {
  const st = useStore();
  const q0 = query();
  const feitos = st.enqFeitos || {};
  const [tipo, setTipo] = useState(q0.ed ? 'oficial' : 'inedita');
  const [ed, setEd] = useState(q0.ed || ENQ_OFICIAIS.find((p) => !feitos[p.ed])?.ed || ENQ_OFICIAIS[0].ed);
  const [min, setMin] = useState(180);
  const provas = (st.historico || []).filter((h) => h.tipo === 'prova').slice(-8).reverse();
  const comecar = () => {
    const base = { tipo, duracao: Math.max(10, +min) * 60e3, inicio: Date.now(), pausaTotal: 0, pausadoEm: null, fase: 'fazendo', pontos: {}, cron: !!q0.cron };
    if (tipo === 'oficial') set({ ...base, ed, titulo: 'ENQ ' + ed, linhas: Array.from({ length: 8 }, () => ({ pontos: '', max: '1,25' })) });
    else { const seed = randomSeed(); const qs = sortearInedita(seed); set({ ...base, seed, ids: qs.map((q) => q.id), titulo: 'Prova inédita ' + seed }); }
  };
  const p = ENQ_OFICIAIS.find((x) => x.ed === ed);
  return (
    <div>
      <div className="card pad">
        <h2 style={{ marginTop: 0 }}>Prova cronometrada</h2>
        <p className="small muted">Simule o dia do ENQ: o relógio corre e, ao entregar, você vai direto para a correção. As questões em que perder ponto entram sozinhas no caderno de erros.</p>
        <div className="seg mt">
          <button className={tipo === 'inedita' ? 'on' : ''} onClick={() => setTipo('inedita')}>Prova inédita (8 questões)</button>
          <button className={tipo === 'oficial' ? 'on' : ''} onClick={() => setTipo('oficial')}>Prova oficial do ENQ</button>
        </div>
        {tipo === 'inedita'
          ? <p className="small mt">Oito questões discursivas sorteadas do banco, equilibradas entre as quatro disciplinas, no formato do ENQ atual. Você resolve no papel (pode imprimir a folha) e corrige no fim com as soluções{' '}e critérios.</p>
          : (
            <div className="mt">
              <label className="field" style={{ maxWidth: 260 }}>Edição
                <select className="input" value={ed} onChange={(e) => setEd(e.target.value)}>
                  {ENQ_OFICIAIS.map((x) => <option key={x.ed} value={x.ed}>ENQ {x.ed}{feitos[x.ed] ? ' (já fez)' : ''}</option>)}
                </select>
              </label>
              <p className="small mt">A prova abre em PDF no site da SBM. {p && !p.prova && <b>Nesta edição as soluções vêm logo depois das questões, no mesmo PDF: pare na última questão.</b>}</p>
            </div>
          )}
        <div className="row mt" style={{ gap: 12, alignItems: 'flex-end' }}>
          <label className="field">Duração (minutos)<input className="input" type="number" min={10} step={10} value={min} onChange={(e) => setMin(e.target.value)} style={{ width: 120 }} /></label>
          <button className="btn btn-primary btn-lg" onClick={comecar}>Começar a prova</button>
        </div>
        <p className="tiny muted mt">O padrão é 3 horas; ajuste se quiser treinar com outro tempo. Pode fechar a página: o relógio continua de onde parou e a prova fica aqui até você entregar.</p>
      </div>
      {provas.length > 0 && (
        <div className="card pad mt">
          <h3 style={{ marginTop: 0 }}>Suas últimas provas</h3>
          {provas.map((h, i) => (
            <div key={i} className="row between small prova-hist">
              <span>{h.titulo}</span>
              <span>{h.total !== undefined ? <><b>{h.acertos}</b> de {h.total} certas</> : <><b>{h.max ? fmt((10 * h.nota) / h.max) : '—'}</b>{h.max ? ' / 10' : ''}</>} · {h.minutos} min</span>
              <span className="muted">{new Date(h.data).toLocaleDateString('pt-BR')}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function Fazendo({ p, set }) {
  const qs = useMemo(() => (p.ids || []).map(questaoPorId).filter(Boolean), [p.ids]);
  const of = p.ed && ENQ_OFICIAIS.find((x) => x.ed === p.ed);
  return (
    <div>
      <Relogio p={p} set={set} />
      {p.tipo === 'oficial' ? (
        <div className="card pad mt">
          <h2 style={{ marginTop: 0 }}>{p.titulo}</h2>
          <p className="small">Abra a prova, resolva tudo no papel e entregue quando terminar. Não olhe as soluções antes de entregar.</p>
          {of && <a className="btn btn-primary btn-lg" href={of.prova || of.correcao} target="_blank" rel="noopener noreferrer">Abrir a prova (PDF)</a>}
          {of && !of.prova && <p className="small mt" style={{ color: 'var(--pen)' }}>Neste PDF as soluções vêm logo depois das questões: pare na última questão.</p>}
        </div>
      ) : (
        <div className="mt">
          <div className="row no-print mb"><span className="small muted">Resolva no papel. As soluções aparecem só depois de entregar.</span><span className="spacer" /><button className="btn btn-sm" onClick={() => window.print()}>Imprimir a folha</button></div>
          <PrintSheet eyebrow="PROFMAT · prova cronometrada" title={p.titulo} subtitle={`${qs.length} questões discursivas · ${Math.round(p.duracao / 60e3)} minutos`} questions={qs} gabarito={false} espaco={false} codigo={p.seed} />
        </div>
      )}
    </div>
  );
}

function Correcao({ p, set }) {
  const qs = useMemo(() => (p.ids || []).map(questaoPorId).filter(Boolean), [p.ids]);
  const of = p.ed && ENQ_OFICIAIS.find((x) => x.ed === p.ed);
  const min = Math.round(usado(p) / 60e3), passou = usado(p) - p.duracao;
  const num = (v) => +String(v ?? '').replace(',', '.');
  let nota = 0, max = 0, falta = 0;
  if (p.tipo === 'oficial') p.linhas.forEach((l) => { const a = num(l.pontos), m = num(l.max) || 0; max += m; if (String(l.pontos).trim() === '') falta++; else nota += a || 0; });
  else qs.forEach((q, i) => { max += q.valor || 1; if (p.pontos[i] === undefined) falta++; else nota += p.pontos[i]; });
  // versão sem o Euclides: só certo/errado (sem nota)
  const errei = p.errei || {};
  const total = p.tipo === 'oficial' ? p.linhas.length : qs.length;
  const acertos = p.tipo === 'oficial' ? total - Object.values(errei).filter(Boolean).length : qs.filter((q, i) => p.pontos[i] !== undefined && p.pontos[i] >= 0.6 * (q.valor || 1) - 1e-9).length;
  const marcadas = p.tipo === 'oficial' ? total : Object.keys(p.pontos).length;
  const setLinha = (i, k, v) => set({ ...p, linhas: p.linhas.map((l, j) => (j === i ? { ...l, [k]: v } : l)) });
  const concluir = () => {
    if (p.tipo === 'oficial') {
      if (CLAUDE) p.linhas.forEach((l, i) => { const a = num(l.pontos), m = num(l.max); if (String(l.pontos).trim() !== '' && m && a < 0.6 * m - 1e-9) registrarOficial({ ed: p.ed, numero: i + 1, pontos: a, max: m }); });
      else p.linhas.forEach((l, i) => { if (errei[i]) registrarOficial({ ed: p.ed, numero: i + 1 }); });
      if (!getState().enqFeitos?.[p.ed]) toggleEnqFeito(p.ed);
    }
    if (CLAUDE) { addHistory({ tipo: 'prova', titulo: p.titulo, ed: p.ed || null, nota: Math.round(nota * 100) / 100, max, minutos: min }); set({ ...p, fase: 'fim', nota, max }); }
    else { addHistory({ tipo: 'prova', titulo: p.titulo, ed: p.ed || null, acertos, total, minutos: min }); set({ ...p, fase: 'fim', acertos, total }); }
  };
  return (
    <div>
      <div className="card pad">
        <h2 style={{ marginTop: 0 }}>Correção · {p.titulo}</h2>
        <p className="small">Você levou <b>{min} minutos</b>{passou > 0 ? <> (passou <b>{Math.round(passou / 60e3)} min</b> do tempo)</> : <> de {Math.round(p.duracao / 60e3)}</>}. {CLAUDE ? (p.tipo === 'oficial' ? 'Abra a correção oficial e dê a nota de cada questão como a banca daria.' : 'Abra a solução de cada questão e dê a sua nota com honestidade, seguindo os critérios.') : (p.tipo === 'oficial' ? 'Abra a correção oficial, compare com a sua resolução e marque as questões que você errou.' : 'Abra a solução de cada questão, compare com a sua resolução e marque se acertou ou errou.')}</p>
        {CLAUDE ? <div className="prova-nota">{fmt(nota)} <span>/ {fmt(max)}</span>{falta ? <small> · faltam {falta} {falta === 1 ? 'questão' : 'questões'}</small> : null}</div>
          : <div className="prova-nota">{acertos} <span>de {total} certas</span>{marcadas < total ? <small> · faltam {total - marcadas} para conferir</small> : null}</div>}
      </div>
      {p.tipo === 'oficial' ? (
        <div className="card pad mt">
          {of && <a className="btn btn-primary" href={of.correcao} target="_blank" rel="noopener noreferrer">Abrir a correção oficial (PDF)</a>}
          {CLAUDE ? <>
          <div className="prova-linhas mt">
            <div className="tiny muted">Questão</div><div className="tiny muted">Tirei</div><div className="tiny muted">Valia</div>
            {p.linhas.map((l, i) => (
              <React.Fragment key={i}>
                <b>{i + 1}</b>
                <input className="input" inputMode="decimal" value={l.pontos} placeholder="0" onChange={(e) => setLinha(i, 'pontos', e.target.value)} aria-label={`Pontos da questão ${i + 1}`} />
                <input className="input" inputMode="decimal" value={l.max} onChange={(e) => setLinha(i, 'max', e.target.value)} aria-label={`Valor da questão ${i + 1}`} />
              </React.Fragment>
            ))}
          </div>
          <div className="row mt" style={{ gap: 8 }}>
            <button className="btn btn-sm" onClick={() => set({ ...p, linhas: [...p.linhas, { pontos: '', max: '1,25' }] })}>+ questão</button>
            {p.linhas.length > 1 && <button className="btn btn-sm btn-ghost" onClick={() => set({ ...p, linhas: p.linhas.slice(0, -1) })}>− questão</button>}
          </div>
          <p className="tiny muted">As questões com menos de 60% da nota entram no caderno de erros.</p>
          </> : <>
            <div className="small mt" style={{ fontWeight: 800 }}>Quais questões você errou?</div>
            <div className="row mt cron-chips">
              {p.linhas.map((_, i) => <button key={i} className={'chip' + (errei[i] ? ' on' : '')} aria-pressed={!!errei[i]} onClick={() => set({ ...p, errei: { ...errei, [i]: !errei[i] } })}>Questão {i + 1}</button>)}
            </div>
            <div className="row mt" style={{ gap: 8 }}>
              <button className="btn btn-sm" onClick={() => set({ ...p, linhas: [...p.linhas, { pontos: '', max: '1,25' }] })}>+ questão</button>
              {p.linhas.length > 1 && <button className="btn btn-sm btn-ghost" onClick={() => set({ ...p, linhas: p.linhas.slice(0, -1) })}>− questão</button>}
            </div>
            <p className="tiny muted">As questões marcadas entram no caderno de erros, para você refazer depois.</p>
          </>}
        </div>
      ) : (
        <div className="mt">
          {qs.map((q, i) => (
            <div key={q.id} className="mb">
              {p.pontos[i] !== undefined && <div className="small mb" style={{ fontWeight: 700 }}>{CLAUDE ? `Sua nota na questão ${i + 1}: ${fmt(p.pontos[i])} de ${fmt(q.valor || 1)}` : `Questão ${i + 1}: você marcou que ${p.pontos[i] >= 0.6 * (q.valor || 1) - 1e-9 ? 'acertou' : 'errou'}`}</div>}
              <Question q={q} index={i} onResult={(r) => set({ ...ler(), pontos: { ...ler().pontos, [i]: r.pontos } })} />
            </div>
          ))}
        </div>
      )}
      <div className="row mt" style={{ gap: 10 }}>
        <button className="btn btn-primary btn-lg" onClick={concluir}>{(CLAUDE ? falta : marcadas < total) ? 'Concluir assim mesmo' : 'Concluir correção'}</button>
        <button className="btn btn-ghost" onClick={() => confirm('Descartar esta prova sem salvar?') && set(null)}>Descartar</button>
      </div>
    </div>
  );
}

export default function Prova() {
  const [p, setP] = useState(ler);
  const set = (np) => { gravar(np); setP(np); };
  if (!p) return <Config set={set} />;
  if (p.fase === 'fazendo') return <Fazendo p={p} set={set} />;
  if (p.fase === 'correcao') return <Correcao p={p} set={set} />;
  return (
    <div className="card pad" style={{ textAlign: 'center' }}>
      <div className="eyebrow">prova concluída</div>
      <h2 style={{ margin: '6px 0' }}>{p.titulo}</h2>
      {p.total !== undefined
        ? <div className="prova-nota" style={{ justifyContent: 'center' }}>{p.acertos} <span>de {p.total} certas</span></div>
        : <div className="prova-nota" style={{ justifyContent: 'center' }}>{fmt(p.max ? (10 * p.nota) / p.max : 0)} <span>/ 10</span></div>}
      <p className="small muted">Salva no seu histórico. As questões que você errou já estão no caderno de erros.</p>
      <div className="row" style={{ gap: 10, justifyContent: 'center' }}>
        <a className="btn" href="#/erros">Ver caderno de erros</a>
        <button className="btn btn-primary" onClick={() => set(null)}>Nova prova</button>
      </div>
    </div>
  );
}
