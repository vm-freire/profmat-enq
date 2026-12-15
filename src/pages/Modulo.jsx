import React, { useEffect, useMemo, useState } from 'react';
import { Md } from '../components/Md.jsx';
import { byId } from '../content/index.js';
import { Section } from '../components/Reading.jsx';
import { Anotavel, NotasDaSecao } from '../components/Anotacoes.jsx';
import Ficha from '../components/Ficha.jsx';
import Question from '../components/Question.jsx';
import { useStore, getMod, updateMod, addHistory } from '../lib/store.js';
import { zerar } from './Trilha.jsx';
import { buildSet } from '../lib/bank.js';
import { randomSeed } from '../lib/rng.js';
import { href, go } from '../lib/router.js';
import { CLAUDE } from '../lib/features.js';

function useReadProgress(onProgress) {
  const [p, setP] = useState(0);
  useEffect(() => {
    const f = () => {
      const h = document.documentElement.scrollHeight - innerHeight;
      const v = h > 0 ? Math.min(1, scrollY / h) : 1; setP(v); onProgress(v);
    };
    addEventListener('scroll', f, { passive: true }); f();
    return () => removeEventListener('scroll', f);
  }, []);
  return p;
}

// Tipos de seção em que dá para grifar e prender notas
const GRIFAVEL = new Set(['texto', 'definicao', 'teorema', 'exemplo', 'dica', 'atencao']);

function Leitura({ d, m, next }) {
  const st = getMod(d.id, m.id);
  const p = useReadProgress((v) => { if (v > (getMod(d.id, m.id).leitura || 0) + 0.05 || v === 1) updateMod(d.id, m.id, (c) => ({ leitura: Math.max(c.leitura || 0, v) })); });
  const quizzes = m.secoes.map((s, i) => [s, i]).filter(([s]) => s.tipo === 'quiz');
  const acertos = quizzes.filter(([, i]) => st.quiz?.[i]?.ok).length;
  return (
    <div className="page-narrow">
      <div className="read-progress"><i style={{ width: p * 100 + '%' }} /></div>
      {m.objetivos?.length > 0 && (
        <div className="box mb">
          <div className="box-label">Neste módulo você vai</div>
          <ul style={{ margin: 0 }}>{m.objetivos.map((o, i) => <li key={i}><Md inline>{o}</Md></li>)}</ul>
        </div>
      )}
      <Anotavel k={`${d.id}/${m.id}`}>
        <article className="reading">
          {m.secoes.map((s, i) => (
            <div key={i} data-sec={i} className={GRIFAVEL.has(s.tipo) ? 'grifavel' : undefined}>
              <Section s={s} disc={d.id} quizState={st.quiz?.[i]}
                onQuiz={(r) => updateMod(d.id, m.id, (c) => ({ quiz: { ...(c.quiz || {}), [i]: r } }))} />
              <NotasDaSecao sec={i} />
            </div>
          ))}
        </article>
      </Anotavel>
      <div className="mt2">
        <h2 className="sec-title" style={{ fontFamily: 'var(--f-display)' }}>Resumo pronto</h2>
        <Ficha mod={m} disc={d} />
      </div>
      <div className="card pad mt2 row between">
        <div>
          <h3 style={{ margin: 0 }}>Fim da leitura</h3>
          <div className="small muted">Checagens rápidas: {acertos}/{quizzes.length} certas.</div>
        </div>
        <div className="row">
          {CLAUDE && <button className="btn" onClick={() => next('resumo')}>Escrever meu resumo</button>}
          <button className="btn btn-primary btn-lg" onClick={() => { updateMod(d.id, m.id, { leitura: 1 }); next('questoes'); }}>Ir para as questões</button>
        </div>
      </div>
    </div>
  );
}

function Questoes({ d, m }) {
  const [seed, setSeed] = useState(randomSeed());
  const [n, setN] = useState(8);
  const qs = useMemo(() => buildSet({ discs: [d.id], mods: [`${d.id}/${m.id}`], n, seed, fontes: ['modulo', 'gerada', 'enq'] }), [seed, n]);
  const [res, setRes] = useState({});
  useEffect(() => setRes({}), [seed, n]);
  const answered = Object.keys(res).length;
  const pontos = Object.values(res).reduce((a, r) => a + r.pontos, 0);
  const max = Object.values(res).reduce((a, r) => a + r.max, 0);
  const acertos = Object.values(res).filter((r) => r.ok).length;
  const finished = answered === qs.length && qs.length > 0;
  useEffect(() => {
    if (!finished) return;
    updateMod(d.id, m.id, (c) => ({ rodadas: [...(c.rodadas || []).slice(-30), { acertos, total: qs.length, data: Date.now() }] }));
    addHistory({ tipo: 'rodada', disciplina: d.id, modulo: m.id, acertos, total: qs.length });
  }, [finished]);
  return (
    <div className="page-narrow">
      <div className="sticky-bar">
        <b style={{ fontFamily: 'var(--f-mono)' }}>Rodada {seed}</b>
        <span className="small muted">{answered}/{qs.length} respondidas · {acertos} acertos</span>
        <span className="spacer" />
        <select className="input" style={{ padding: '6px 10px' }} value={n} onChange={(e) => setN(+e.target.value)}>
          {[5, 8, 12, 20].map((k) => <option key={k} value={k}>{k} questões</option>)}
        </select>
        <button className="btn btn-sm btn-primary" onClick={() => setSeed(randomSeed())}>Nova rodada</button>
      </div>
      <p className="small muted">Cada rodada mistura questões do banco do módulo, questões estilo ENQ e questões geradas na hora, então refazer traz perguntas diferentes.</p>
      {!qs.length && <div className="empty">Ainda não há questões para este módulo.</div>}
      <div className="grid">
        {qs.map((q, i) => <Question key={q.id + seed} q={q} index={i} showDisc={false} onResult={(r) => setRes((s) => ({ ...s, [q.id]: r }))} />)}
      </div>
      {finished && (
        <div className="card pad mt2 fade-in" style={{ textAlign: 'center' }}>
          <h2>{acertos} de {qs.length} ({Math.round((100 * pontos) / Math.max(max, 1e-9))}% dos pontos)</h2>
          <p className="muted">{acertos / qs.length >= 0.7 ? 'Tópico dominado. Vale passar para o próximo.' : acertos / qs.length >= 0.4 ? 'Revise as resoluções das que errou e faça outra rodada.' : 'Releia a teoria e o resumo pronto antes da próxima rodada.'}</p>
          <div className="row" style={{ justifyContent: 'center' }}>
            <button className="btn btn-primary" onClick={() => { setSeed(randomSeed()); scrollTo(0, 0); }}>Nova rodada</button>
            <a className="btn" href={href(`trilha/${d.id}`)}>Voltar à trilha</a>
          </div>
        </div>
      )}
    </div>
  );
}

export default function Modulo({ discId, modId, tab = 'leitura' }) {
  useStore();
  const d = byId[discId];
  const m = d?.modulos.find((x) => x.id === modId);
  if (!m) return <div className="empty">Módulo não encontrado.</div>;
  const idx = d.modulos.indexOf(m);
  const st = getMod(d.id, m.id);
  const steps = [
    { id: 'leitura', label: 'Leitura', done: (st.leitura || 0) >= 0.95 },
    ...(CLAUDE ? [{ id: 'resumo', label: 'Meu resumo', done: !!st.resumoFeito }] : []),
    { id: 'questoes', label: 'Questões', done: (st.rodadas || []).length > 0 },
    { id: 'ficha', label: 'Resumo pronto', done: false },
  ];
  const nav = (t) => go(`modulo/${d.id}/${m.id}/${t}`);
  const prev = d.modulos[idx - 1], next = d.modulos[idx + 1];

  return (
    <div className="page fade-in disc-scope" style={{ '--accent': d.cor, '--accent-2': d.cor2 }}>
      <div className="page-narrow mod-head">
        <div className="row between" style={{ alignItems: 'center' }}>
          <a className="back" href={href('trilha/' + d.id)}>← {d.nome}</a>
          {(st.leitura || Object.keys(st.quiz || {}).length || (st.rodadas || []).length) ? <button className="btn btn-sm btn-ghost" onClick={() => zerar(d, [m], 'este módulo')}>Zerar este módulo</button> : null}
        </div>
        <div className="sheet-head mt" style={{ marginBottom: 0, paddingBottom: 8 }}>
          <div className="eyebrow" style={{ fontFamily: 'var(--f-mono)' }}>{d.codigo} · módulo {idx + 1} · nível {m.nivel}</div>
          <h1><span className="hl">{m.titulo}</span></h1>
          <p><Md inline>{m.resumo}</Md></p>
        </div>
        <div className="stepper">
          {steps.map((s, i) => (
            <button key={s.id} className={'step' + (tab === s.id ? ' on' : '') + (s.done ? ' done' : '')} onClick={() => nav(s.id)}>
              <i>{s.done ? '✓' : i + 1}</i>{s.label}{s.id === 'resumo' && <span className="tiny muted">opcional</span>}
            </button>
          ))}
        </div>
      </div>
      {tab === 'leitura' && <Leitura d={d} m={m} next={nav} />}
      {tab === 'resumo' && CLAUDE && <div className="page-narrow"><CLAUDE.ResumoPanel disc={d} mod={m} onDone={() => { updateMod(d.id, m.id, { resumoFeito: true }); nav('questoes'); }} onSkip={() => nav('questoes')} /></div>}
      {tab === 'questoes' && <Questoes d={d} m={m} />}
      {tab === 'ficha' && (
        <div className="page-narrow">
          <div className="row no-print mb"><span className="spacer" /><button className="btn" onClick={() => print()}>Imprimir ou salvar PDF</button></div>
          <Ficha mod={m} disc={d} numero={idx + 1} />
        </div>
      )}
      <div className="page-narrow row between mt2 no-print">
        {prev ? <a className="btn" href={href(`modulo/${d.id}/${prev.id}`)}>← {prev.titulo}</a> : <span />}
        {next ? <a className="btn" href={href(`modulo/${d.id}/${next.id}`)}>{next.titulo} →</a> : <span />}
      </div>
    </div>
  );
}
